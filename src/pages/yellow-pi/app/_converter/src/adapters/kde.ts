import { parseKdeColor, parseQtColor, luminance, toKde } from '../core/color';
import { decode } from '../core/input';
import { KDE_DEFAULTS, KDE_KEYS, KDE_GROUPS, KDE_ROLES } from '../core/profiles';
import {
  LIMITS,
  fail,
  ThemeError,
  type InputFile,
  type NativeTheme,
  type Color,
  type Diagnostic,
} from '../core/types';

function unescapeValue(s: string): string {
  return s.replace(
    /\\(s|n|r|t|\\|x[0-9a-fA-F]{2})/g,
    (_, c: string) =>
      ({ s: ' ', n: '\n', r: '\r', t: '\t', '\\': '\\' })[c] ??
      String.fromCharCode(parseInt(c.slice(1), 16)),
  );
}
export const escapeKde = (s: string): string =>
  s
    .replace(/\\/g, '\\\\')
    .replace(/\n/g, '\\n')
    .replace(/\r/g, '\\r')
    .replace(/\t/g, '\\t')
    .replace(/^ | $/g, '\\s');

export function parseKde(file: InputFile): NativeTheme {
  const text = decode(file),
    diagnostics: Diagnostic[] = [],
    extras: string[] = [];
  const declared = new Map<string, { value: string; line: number }>();
  let group = '',
    count = 0,
    recognized = 0;
  for (const [index, raw] of text.split('\n').entries()) {
    const line = raw.trim();
    if (!line || line.startsWith('#')) continue;
    if (line.startsWith('[')) {
      if (!/^(?:\[[^\[\]\n]+\])+$/.test(line))
        fail('KCONFIG_GROUP', 'This group syntax is not supported by this profile.', {
          file: file.name,
          line: index + 1,
        });
      const groups = line.slice(1, -1).split('][');
      if (groups.at(-1) === '$i') groups.pop();
      if (groups.some((part) => part.startsWith('$')))
        fail('UNSUPPORTED_EXPRESSION', 'Only trailing immutable flags are supported on groups.', {
          file: file.name,
          line: index + 1,
        });
      if (groups.length > LIMITS.depth)
        fail('DEPTH_LIMIT', `KDE groups may be nested at most ${LIMITS.depth} levels deep.`, {
          file: file.name,
          line: index + 1,
        });
      // Keep subgroups distinct: inactive values must never overwrite the active palette.
      group = groups.length === 1 ? groups[0] : groups.map((part) => `[${part}]`).join('');
      continue;
    }
    if (++count > LIMITS.declarations)
      fail('DECLARATION_LIMIT', 'This theme has more than 10,000 declarations.');
    const equals = line.indexOf('=');
    if (equals < 1 || !group)
      fail('KCONFIG_SYNTAX', 'Expected a key = value inside a color group.', {
        file: file.name,
        line: index + 1,
      });
    let key = line.slice(0, equals).trim(),
      value = line.slice(equals + 1).trim();
    const flags = key.match(/\[([^\]]+)\]/g) ?? [];
    if (flags.some((f) => f.startsWith('[$') && f !== '[$i]'))
      fail(
        'UNSUPPORTED_EXPRESSION',
        'Dynamic or deletion flags are not supported. Supply an explicit value.',
        { nativePath: `${group}.${key}`, line: index + 1, file: file.name },
      );
    key = key.replace(/\[\$i\]/g, '');
    const path = `${group}.${key}`;
    if (declared.has(path))
      diagnostics.push({
        code: 'DUPLICATE_KEY',
        severity: 'warning',
        message: 'Repeated key: the last value is used.',
        nativePath: path,
        line: index + 1,
      });
    declared.set(path, { value: unescapeValue(value), line: index + 1 });
  }
  const colors: NativeTheme['colors'] = Object.create(null);
  for (const key of KDE_KEYS) {
    const path = `Colors:${key}`,
      entry = declared.get(path);
    try {
      colors[key] = {
        color: entry ? parseKdeColor(entry.value) : parseQtColor(KDE_DEFAULTS[key]),
        origin: entry ? 'explicit' : 'inherited',
        sourcePaths: entry ? [`${file.id}:${path}`] : [],
        rule: entry ? 'kde.explicit' : `kde.kf6.18.default.${key}`,
      };
    } catch (error) {
      if (error instanceof ThemeError)
        Object.assign(error.diagnostic, { nativePath: path, line: entry?.line, file: file.name });
      throw error;
    }
    if (entry) recognized++;
  }
  if (!recognized)
    fail('SOURCE_MISMATCH', 'This file contains no supported KDE color declarations.', {
      file: file.name,
    });
  for (const [key, entry] of declared) {
    if (key.startsWith('Colors:') && KDE_KEYS.includes(key.slice(7) as (typeof KDE_KEYS)[number]))
      continue;
    if (['General.Name', 'General.Description'].includes(key)) continue;
    extras.push(key);
    if (/^General\.(TintFactor|AccentColor)/.test(key))
      fail(
        'UNSUPPORTED_EXPRESSION',
        'Accent tinting is not supported in this profile. Supply the final explicit colors.',
        { nativePath: key, line: entry.line },
      );
  }
  if (extras.length)
    diagnostics.push({
      code: 'KDE_EXTRAS',
      severity: 'warning',
      message: `${extras.length} KDE settings are not evaluated. Nested state colors and inactive/disabled effects are not converted or previewed.`,
    });
  const missing = KDE_KEYS.length - recognized;
  if (missing)
    diagnostics.push({
      code: 'SOURCE_DEFAULTS',
      severity: 'info',
      message: `${missing} missing KDE fields use the pinned KF 6.18 reference defaults.`,
    });
  return {
    format: 'kde',
    name: declared.get('General.Name')?.value || file.name.replace(/\.[^.]+$/, ''),
    description: declared.get('General.Description')?.value ?? '',
    variant: luminance(colors['Window.BackgroundNormal'].color) > 0.4 ? 'light' : 'dark',
    colors,
    diagnostics,
    extras,
  };
}
export function serializeKde(
  name: string,
  description: string,
  colors: Record<string, Color>,
): string {
  const lines = [
    '[General]',
    `Name=${escapeKde(name)}`,
    ...(description ? [`Description=${escapeKde(description)}`] : []),
    '',
  ];
  for (const group of KDE_GROUPS) {
    lines.push(`[Colors:${group}]`);
    for (const role of KDE_ROLES) lines.push(`${role}=${toKde(colors[`${group}.${role}`])}`);
    lines.push('');
  }
  lines.push(
    '[ColorEffects:Disabled]',
    'Enable=false',
    '',
    '[ColorEffects:Inactive]',
    'Enable=false',
    'ChangeSelectionColor=false',
    '',
  );
  return lines.join('\n');
}
