import { stringify } from 'smol-toml';
import { UMBRIEL_SPEC } from '../core/umbriel-profile';
import {
  completeCompositor,
  compositorColor,
  compositorOptions,
  decorationValue,
  finishCompositor,
  rgbaHex,
} from '../core/compositor-profile';
import { fail, type InputFile, type Value } from '../core/types';
import { localThemeFiles } from './compositor-input';
import { isTable, readToml } from './wezterm';

export function parseUmbriel(file: InputFile, files: InputFile[] = [file], replaceParent = false) {
  const local = localThemeFiles(files, replaceParent);
  const colors: Record<string, Value> = Object.create(null),
    extras: string[] = [];
  let inherits: string | undefined,
    hasPalette = false;
  function read(input: InputFile) {
    local.read(input, () => {
      const doc = readToml(input);
      function includes(value: unknown, optional = false) {
        if (value === undefined) return;
        if (
          !isTable(value) ||
          Object.keys(value).some((key) => key !== 'files' && !(key === 'optional' && !optional))
        )
          fail('UMBRIEL_INCLUDE', 'Use [include] or [include.optional] with a files array.', {
            file: input.name,
          });
        if (value.files !== undefined) {
          if (
            !Array.isArray(value.files) ||
            !value.files.every((path) => typeof path === 'string' && path.trim())
          )
            fail('UMBRIEL_INCLUDE', 'Include files must be an array of filenames.', {
              file: input.name,
            });
          for (const path of value.files as string[]) {
            local.count();
            inherits ??= path;
            const parent = local.include(path, optional);
            if (parent) read(parent);
          }
        }
        if (!optional) includes(value.optional, true);
      }
      // Includes merge first; this file's colors always win, regardless of table order.
      includes(doc.include);
      function visit(value: unknown, key: string) {
        local.count();
        if (Object.hasOwn(UMBRIEL_SPEC, key)) {
          if (typeof value !== 'string')
            fail('UMBRIEL_COLOR', 'Umbriel colors must be hexadecimal strings.', {
              file: input.name,
              nativePath: key,
            });
          colors[key] = decorationValue(compositorColor(value, 'umbriel'), `${input.id}:${key}`);
        } else if (isTable(value)) {
          for (const [child, item] of Object.entries(value)) visit(item, `${key}.${child}`);
        } else if (Array.isArray(value)) {
          value.forEach((item, index) => visit(item, `${key}.${index}`));
        } else extras.push(key);
      }
      for (const [key, value] of Object.entries(doc)) {
        if (key === 'include') continue;
        if (key === 'colors') {
          if (!isTable(value))
            fail('UMBRIEL_COLORS', 'Expected a [colors] table.', { file: input.name });
          for (const group of ['border', 'overview'])
            if (value[group] !== undefined && !isTable(value[group]))
              fail('UMBRIEL_COLORS', `Expected a [colors.${group}] table.`, { file: input.name });
          hasPalette = true;
        }
        visit(value, key);
      }
    });
  }
  read(file);
  return {
    ...finishCompositor(
      'umbriel',
      file,
      hasPalette && !Object.keys(colors).length ? completeCompositor('umbriel', colors) : colors,
      compositorOptions(),
      extras,
    ),
    inherits,
  };
}

export function serializeUmbriel(name: string, values: Record<string, Value>): string {
  const colors: Record<string, unknown> = { border: {}, overview: {} };
  for (const key of Object.keys(UMBRIEL_SPEC)) {
    const parts = key.split('.').slice(1),
      color = rgbaHex(values[key].color);
    if (parts.length === 1) colors[parts[0]] = color;
    else (colors[parts[0]] as Record<string, unknown>)[parts[1]] = color;
  }
  return `# ${name.replace(/[\r\n]+/g, ' ')} — Umbriel colors\n${stringify({ colors })}\n`;
}
