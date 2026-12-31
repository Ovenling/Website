import { decode } from '../core/input';
import { luminance } from '../core/color';
import { readThemeXml, type XmlElement } from '../core/xml-reader';
import {
  BLENDER_SCHEMA,
  blenderColor,
  blenderColorText,
  blenderDefaultOptions,
  blenderDefaults,
} from '../core/blender-profile';
import {
  fail,
  type BlenderOptions,
  type InputFile,
  type NativeTheme,
  type Value,
} from '../core/types';

export function parseBlender(file: InputFile): NativeTheme {
  const root = readThemeXml(decode(file), file.name);
  if (root.name !== 'bpy' || root.children.filter((child) => child.name === 'Theme').length !== 1)
    fail('BLENDER_THEME', 'Choose a Blender XML theme containing one Theme inside bpy.', {
      file: file.name,
    });
  const colors = blenderDefaults(),
    options = blenderDefaultOptions(),
    extras: string[] = [];
  const walk = (node: XmlElement, path: string) => {
    const definition = BLENDER_SCHEMA.nodes[path];
    const error = (message: string, nativePath = path): never =>
      fail('BLENDER_THEME', message, { file: file.name, line: node.line, nativePath });
    if (node.name !== definition.type)
      error(`Expected ${definition.type} in ${path || 'the theme'}.`);
    for (const [attribute, input] of node.attributes) {
      const key = path ? `${path}.${attribute}` : attribute;
      if (Object.hasOwn(BLENDER_SCHEMA.fields, key)) {
        try {
          colors[key] = {
            color: blenderColor(key, input),
            origin: 'explicit',
            sourcePaths: [`${file.id}:${key}`],
            rule: 'blender.explicit',
          };
        } catch {
          error(`Invalid Blender color for ${key}.`, key);
        }
      } else if (Object.hasOwn(BLENDER_SCHEMA.settings, key)) {
        const setting = BLENDER_SCHEMA.settings[key];
        let value: boolean | number | string;
        if (setting.type === 'BOOLEAN') {
          if (!['TRUE', 'FALSE'].includes(input)) error(`Use TRUE or FALSE for ${key}.`, key);
          value = input === 'TRUE';
        } else if (setting.type === 'ENUM') {
          if (!setting.items?.includes(input)) error(`Unsupported Blender setting ${key}.`, key);
          value = input;
        } else {
          value = Number(input);
          if (
            !(
              setting.type === 'INT' ? /^[+-]?\d+$/ : /^[+-]?(?:\d+\.?\d*|\.\d+)(?:e[+-]?\d+)?$/i
            ).test(input.trim()) ||
            !input.trim() ||
            !Number.isFinite(value) ||
            value < setting.min! ||
            value > setting.max! ||
            (setting.type === 'INT' && !Number.isInteger(value))
          )
            error(`Invalid Blender setting ${key}.`, key);
        }
        options.settings[key] = value;
      } else extras.push(key);
    }
    const seen = new Set<string>();
    for (const wrapper of node.children) {
      const key = path ? `${path}.${wrapper.name}` : wrapper.name;
      if (seen.has(key)) error(`Duplicate Blender theme section ${key}.`, key);
      seen.add(key);
      const collection = definition.collections[wrapper.name];
      if (collection !== undefined && Object.hasOwn(definition.collections, wrapper.name)) {
        if (wrapper.children.length !== collection)
          error(
            `Include all ${collection} entries in ${key}. Blender ignores incomplete color collections.`,
            key,
          );
        wrapper.children.forEach((child, index) => walk(child, `${key}.${index}`));
      } else if (Object.hasOwn(BLENDER_SCHEMA.nodes, key)) {
        if (wrapper.children.length !== 1) error(`Expected one color section in ${key}.`, key);
        walk(wrapper.children[0], key);
      } else extras.push(key);
    }
  };
  walk(root.children.find((child) => child.name === 'Theme')!, '');
  // Typography is deliberately excluded; exports retain the required empty ThemeStyle node.
  for (const child of root.children) if (child.name !== 'Theme') extras.push(child.name);
  return {
    format: 'blender',
    name: file.name.replace(/\.xml$/i, ''),
    description: '',
    variant: luminance(colors['properties.space.back'].color) > 0.4 ? 'light' : 'dark',
    colors,
    diagnostics: [],
    extras,
    blenderOptions: options,
  };
}

export function serializeBlender(
  name: string,
  colors: Record<string, Value>,
  options: BlenderOptions,
): string {
  const escape = (value: string) =>
    value
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  const lines = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    `<!-- ${escape(name).replace(/--/g, '—').replace(/-$/, '—')} -->`,
    '<bpy>',
  ];
  const walk = (path: string, indent: string) => {
    const definition = BLENDER_SCHEMA.nodes[path];
    const direct = (key: string) =>
      (key.includes('.') ? key.slice(0, key.lastIndexOf('.')) : '') === path;
    const attributes = Object.keys(BLENDER_SCHEMA.fields)
      .filter(direct)
      .map((key) => `${key.split('.').at(-1)}="${blenderColorText(key, colors[key].color)}"`);
    for (const key of Object.keys(BLENDER_SCHEMA.settings).filter(direct)) {
      const value = options.settings[key] ?? BLENDER_SCHEMA.settings[key].value;
      attributes.push(
        `${key.split('.').at(-1)}="${typeof value === 'boolean' ? (value ? 'TRUE' : 'FALSE') : escape(String(value))}"`,
      );
    }
    lines.push(
      `${indent}<${definition.type}${attributes.length ? '\n' + attributes.map((a) => `${indent}  ${a}`).join('\n') : ''}>`,
    );
    for (const child of Object.keys(BLENDER_SCHEMA.nodes).filter(
      (key) => key && direct(key) && !/^\d+$/.test(key.split('.').at(-1)!),
    )) {
      const property = child.split('.').at(-1)!;
      lines.push(`${indent}  <${property}>`);
      walk(child, indent + '    ');
      lines.push(`${indent}  </${property}>`);
    }
    for (const [property, count] of Object.entries(definition.collections)) {
      lines.push(`${indent}  <${property}>`);
      for (let i = 0; i < count; i++)
        walk(`${path ? path + '.' : ''}${property}.${i}`, indent + '    ');
      lines.push(`${indent}  </${property}>`);
    }
    lines.push(`${indent}</${definition.type}>`);
  };
  walk('', '  ');
  lines.push('  <ThemeStyle/>', '</bpy>', '');
  return lines.join('\n');
}
