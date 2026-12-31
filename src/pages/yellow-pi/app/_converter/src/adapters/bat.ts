import { decode } from '../core/input';
import { luminance } from '../core/color';
import { readPlist } from '../core/plist';
import { codexColor } from '../core/codex-profile';
import {
  BAT_BACKGROUND,
  BAT_GLOBALS,
  batColor,
  batColorText,
  batSelectors,
} from '../core/bat-profile';
import {
  fail,
  type BatOptions,
  type BatRule,
  type InputFile,
  type NativeTheme,
  type Value,
} from '../core/types';

const table = (value: unknown): value is Record<string, unknown> =>
  value !== null && typeof value === 'object' && !Array.isArray(value);

export function parseBat(file: InputFile, format: 'bat' | 'codex' = 'bat'): NativeTheme {
  const app = format === 'codex' ? 'Codex' : 'bat';
  const error = (message: string, nativePath?: string): never =>
    fail(format === 'codex' ? 'CODEX_THEME' : 'BAT_THEME', message.replaceAll('bat', app), {
      file: file.name,
      nativePath,
    });
  const doc = readPlist(decode(file), file.name);
  if (!table(doc) || !Array.isArray(doc.settings) || !doc.settings.length)
    return error('A bat theme needs a settings array with a global settings entry.');
  const first = doc.settings[0];
  if (!table(first) || !table(first.settings))
    return error('The first theme entry must contain global settings.');
  const colors: Record<string, Value> = Object.create(null);
  const options: BatOptions = { rules: [], metadata: {}, settings: {} };
  const extras: string[] = [];
  const add = (key: string, input: unknown, nativePath: string) => {
    if (typeof input !== 'string') error('A bat color must be a hexadecimal string.', nativePath);
    try {
      colors[key] = {
        ...(format === 'codex' ? codexColor(input as string, key) : batColor(input as string)),
        origin: 'explicit',
        sourcePaths: [`${file.id}:${nativePath}`],
        rule: `${format}.explicit`,
      };
    } catch {
      error(`Invalid bat color at ${nativePath}.`, nativePath);
    }
  };
  for (const [key, input] of Object.entries(first.settings)) {
    const nativePath = `settings[0].settings.${key}`;
    if ((BAT_GLOBALS as readonly string[]).includes(key)) add(`settings.${key}`, input, nativePath);
    else if (
      [
        'popupCss',
        'phantomCss',
        'bracketContentsOptions',
        'bracketsOptions',
        'tagsOptions',
      ].includes(key) &&
      typeof input === 'string'
    )
      options.settings[key] = input;
    else extras.push(nativePath);
  }
  if (table(doc.gutterSettings)) {
    for (const [key, dest] of [
      ['foreground', 'gutterForeground'],
      ['background', 'gutter'],
    ]) {
      if (!colors[`settings.${dest}`] && doc.gutterSettings[key] !== undefined)
        add(`settings.${dest}`, doc.gutterSettings[key], `gutterSettings.${key}`);
    }
  }
  for (const [key, input] of Object.entries({
    foreground: '#000000',
    background: '#FFFFFF',
    gutterForeground: '#EE000000',
  })) {
    if (format !== 'codex' || key !== 'gutterForeground')
      colors[`settings.${key}`] ??= {
        ...batColor(input),
        origin: 'inherited',
        sourcePaths: [],
        rule: `${format}.default.${key}`,
      };
  }
  doc.settings.slice(1).forEach((entry, i) => {
    const path = `settings[${i + 1}]`;
    if (!table(entry) || typeof entry.scope !== 'string' || !table(entry.settings))
      return error('Each syntax rule needs a scope string and settings dictionary.', path);
    batSelectors(entry.scope);
    const rule: BatRule = { scope: entry.scope };
    if (typeof entry.name === 'string') rule.name = entry.name;
    for (const property of ['foreground', 'background'] as const) {
      if (entry.settings[property] !== undefined) {
        add(`rules.${i}.${property}`, entry.settings[property], `${path}.settings.${property}`);
        rule[property] = true;
      }
    }
    if (entry.settings.fontStyle !== undefined) {
      const style = entry.settings.fontStyle;
      if (typeof style !== 'string')
        error('A fontStyle must be a string.', `${path}.settings.fontStyle`);
      rule.fontStyle = style as string;
    }
    for (const key of Object.keys(entry.settings))
      if (!['foreground', 'background', 'fontStyle'].includes(key))
        extras.push(`${path}.settings.${key}`);
    options.rules.push(rule);
  });
  for (const [key, value] of Object.entries(doc)) {
    if (
      ['author', 'uuid', 'comment', 'semanticClass', 'colorSpace'].includes(key) &&
      typeof value === 'string'
    )
      options.metadata[key] = value;
    else if (!['name', 'settings', 'gutterSettings'].includes(key)) extras.push(key);
  }
  return {
    format,
    name: file.name.replace(/\.tmTheme$/i, ''),
    description: '',
    variant: luminance(colors[BAT_BACKGROUND].color) > 0.4 ? 'light' : 'dark',
    colors,
    batOptions: options,
    diagnostics: [],
    extras,
  };
}

export function serializeBat(
  name: string,
  colors: Record<string, Value>,
  options: BatOptions,
): string {
  const escape = (text: string) =>
    text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  const pair = (key: string, value: string, indent: string) =>
    `${indent}<key>${escape(key)}</key>\n${indent}<string>${escape(value)}</string>`;
  const lines = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<!DOCTYPE plist PUBLIC "-//Apple//DTD PLIST 1.0//EN" "http://www.apple.com/DTDs/PropertyList-1.0.dtd">',
    '<plist version="1.0">',
    '<dict>',
    pair('name', name, '  '),
  ];
  for (const [key, value] of Object.entries(options.metadata)) lines.push(pair(key, value, '  '));
  lines.push(
    '  <key>settings</key>',
    '  <array>',
    '    <dict>',
    '      <key>settings</key>',
    '      <dict>',
  );
  for (const key of BAT_GLOBALS)
    if (colors[`settings.${key}`])
      lines.push(pair(key, batColorText(colors[`settings.${key}`]), '        '));
  for (const [key, value] of Object.entries(options.settings))
    lines.push(pair(key, value, '        '));
  lines.push('      </dict>', '    </dict>');
  options.rules.forEach((rule, i) => {
    lines.push('    <dict>');
    if (rule.name !== undefined) lines.push(pair('name', rule.name, '      '));
    lines.push(pair('scope', rule.scope, '      '), '      <key>settings</key>', '      <dict>');
    for (const property of ['foreground', 'background'] as const)
      if (rule[property])
        lines.push(pair(property, batColorText(colors[`rules.${i}.${property}`]), '        '));
    if (rule.fontStyle !== undefined) lines.push(pair('fontStyle', rule.fontStyle, '        '));
    lines.push('      </dict>', '    </dict>');
  });
  lines.push('  </array>', '</dict>', '</plist>', '');
  return lines.join('\n');
}
