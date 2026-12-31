import { decode } from '../core/input';
import { jsonObject, readJson } from '../core/json-reader';
import {
  BRAVE_COLORS,
  BRAVE_TINTS,
  braveArray,
  braveColor,
  braveKey,
  completeBrave,
} from '../core/brave-profile';
import { luminance } from '../core/color';
import {
  fail,
  type BraveOptions,
  type InputFile,
  type NativeTheme,
  type Value,
} from '../core/types';

export function parseBrave(file: InputFile, format: 'brave' | 'brave-origin'): NativeTheme {
  const doc = readJson(decode(file), file.name);
  const error = (message: string, nativePath?: string): never =>
    fail('BRAVE_THEME', message, { file: file.name, nativePath });
  if (!jsonObject(doc) || !jsonObject(doc.theme))
    return error('Choose a Chromium theme manifest.json file.');
  if (
    ![2, 3].includes(doc.manifest_version as number) ||
    typeof doc.name !== 'string' ||
    !doc.name.trim()
  )
    error('A browser theme needs a name and manifest_version 2 or 3.');
  if (
    typeof doc.version !== 'string' ||
    !/^(?:0|[1-9]\d*)(?:\.(?:0|[1-9]\d*)){0,3}$/.test(doc.version) ||
    doc.version.split('.').some((n) => Number(n) > 65535) ||
    doc.version.split('.').every((n) => Number(n) === 0)
  )
    error('Use a browser theme version with one to four numbers from 0 to 65535.');
  const options: BraveOptions = { version: doc.version as string, tints: {}, properties: {} };
  const explicit: Record<string, Value> = {},
    extras: string[] = [];
  for (const section of ['colors', 'tints', 'properties'])
    if (doc.theme[section] !== undefined && !jsonObject(doc.theme[section]))
      error(`theme.${section} must be an object.`);
  for (const [name, input] of Object.entries((doc.theme.colors ?? {}) as Record<string, unknown>)) {
    const canonical = name.toLowerCase(),
      key = canonical === 'ntp_section' ? 'ntp_header' : canonical;
    const path = `theme.colors.${name}`;
    const color = braveColor(input);
    if (!(BRAVE_COLORS as readonly string[]).includes(key)) {
      extras.push(path);
      continue;
    }
    if (
      canonical === 'ntp_section' &&
      Object.keys(doc.theme.colors as object).some((name) => name.toLowerCase() === 'ntp_header')
    )
      continue;
    if (explicit[braveKey(key)]) error(`Duplicate browser color ${key}.`, path);
    explicit[braveKey(key)] = {
      color,
      origin: 'explicit',
      sourcePaths: [`${file.id}:${path}`],
      rule: 'brave.explicit',
    };
  }
  for (const [name, input] of Object.entries((doc.theme.tints ?? {}) as Record<string, unknown>)) {
    if (
      !Array.isArray(input) ||
      input.length !== 3 ||
      input.some(
        (v) => typeof v !== 'number' || !Number.isFinite(v) || (v !== -1 && (v < 0 || v > 1)),
      )
    )
      error('A tint needs three values from 0 to 1, or -1 for unchanged.', `theme.tints.${name}`);
    const key = name.toLowerCase();
    if (!(BRAVE_TINTS as readonly string[]).includes(key)) {
      extras.push(`theme.tints.${name}`);
      continue;
    }
    if (options.tints[key]) error(`Duplicate browser tint ${key}.`);
    options.tints[key] = input as [number, number, number];
  }
  for (const [key, input] of Object.entries(
    (doc.theme.properties ?? {}) as Record<string, unknown>,
  )) {
    if (key === 'ntp_logo_alternate' && Number.isInteger(input))
      options.properties[key] = input as number;
    else if (
      ['ntp_background_alignment', 'ntp_background_repeat'].includes(key) &&
      typeof input === 'string'
    )
      options.properties[key] = input;
    else extras.push(`theme.properties.${key}`);
  }
  for (const key of Object.keys(doc.theme))
    if (!['colors', 'tints', 'properties'].includes(key)) extras.push(`theme.${key}`);
  for (const key of Object.keys(doc))
    if (!['name', 'version', 'manifest_version', 'theme', 'description'].includes(key))
      extras.push(key);
  if (!Object.keys(explicit).length && !Object.keys(options.tints).length)
    error(
      'This theme contains no supported literal colors or tints. Image-only themes need their color palette as text.',
    );
  const colors = completeBrave(explicit, options);
  return {
    format,
    name: /__MSG_[A-Za-z0-9_@]+__/i.test(doc.name as string)
      ? 'Imported browser theme'
      : (doc.name as string),
    description: typeof doc.description === 'string' ? doc.description : '',
    variant: luminance(colors[braveKey('toolbar')].color) > 0.4 ? 'light' : 'dark',
    colors,
    braveOptions: options,
    diagnostics: [],
    extras,
  };
}

export function serializeBrave(
  name: string,
  colors: Record<string, Value>,
  options: BraveOptions,
): string {
  const theme: Record<string, unknown> = {
    colors: Object.fromEntries(
      BRAVE_COLORS.map((key) => [key, braveArray(colors[braveKey(key)].color)]),
    ),
  };
  if (Object.keys(options.tints).length) theme.tints = options.tints;
  if (Object.keys(options.properties).length) theme.properties = options.properties;
  return (
    JSON.stringify({ manifest_version: 3, name, version: options.version, theme }, null, 2) + '\n'
  );
}
