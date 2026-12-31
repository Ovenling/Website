import { readIni } from '../core/ini';
import {
  FUZZEL_KEYS,
  completeFuzzel,
  fuzzelColor,
  fuzzelColorText,
  fuzzelVariant,
  type FuzzelKey,
} from '../core/fuzzel-profile';
import { fail, type Diagnostic, type InputFile, type NativeTheme, type Value } from '../core/types';

export function parseFuzzel(file: InputFile): NativeTheme {
  const mapped: Record<string, Value> = Object.create(null);
  const diagnostics: Diagnostic[] = [],
    extras: string[] = [];
  for (const { section, key, value, line } of readIni(file, { lowercase: true })) {
    if (section !== 'colors' || !FUZZEL_KEYS.includes(key as FuzzelKey)) {
      extras.push(`${section || 'main'}.${key}`);
      continue;
    }
    if (mapped[key])
      diagnostics.push({
        code: 'DUPLICATE_KEY',
        severity: 'warning',
        message: 'Repeated key: the last value is used.',
        file: file.name,
        nativePath: `colors.${key}`,
        line,
      });
    try {
      mapped[key] = {
        color: fuzzelColor(value),
        origin: 'explicit',
        sourcePaths: [`${file.id}:colors.${key}`],
        rule: 'fuzzel.explicit',
      };
    } catch (error) {
      fail('FUZZEL_COLOR', (error as Error).message, {
        file: file.name,
        line,
        nativePath: `colors.${key}`,
      });
    }
  }
  if (!Object.keys(mapped).length)
    fail('SOURCE_MISMATCH', 'A Fuzzel theme needs supported colors in a [colors] section.', {
      file: file.name,
    });
  const colors = completeFuzzel(mapped);
  return {
    format: 'fuzzel',
    name: file.name.replace(/\.(?:ini|conf)$/i, ''),
    description: '',
    variant: fuzzelVariant(colors),
    colors,
    diagnostics,
    extras,
  };
}

export function serializeFuzzel(name: string, values: Record<string, Value>): string {
  return [
    `# ${name.replace(/[\r\n\u2028\u2029]/g, ' ')}`,
    '[colors]',
    ...FUZZEL_KEYS.map((key) => `${key}=${fuzzelColorText(values[key].color)}`),
    '',
  ].join('\n');
}
