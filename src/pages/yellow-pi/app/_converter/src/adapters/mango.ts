import {
  COMPOSITOR_SPECS,
  compositorColor,
  compositorOptions,
  decorationValue,
  finishCompositor,
  rgbaHex,
} from '../core/compositor-profile';
import { fail, type InputFile, type Value } from '../core/types';
import { localThemeFiles } from './compositor-input';

/** Mango comments start after whitespace, outside single/double quotes. */
function uncomment(line: string): string {
  if (line.trimStart().startsWith('#')) return '';
  let quote = '';
  for (let i = 0; i < line.length; i++) {
    const c = line[i];
    if (quote) {
      if (c === quote) quote = '';
    } else if (c === '"' || c === "'") quote = c;
    else if (c === '#' && i > 0 && /\s/.test(line[i - 1])) return line.slice(0, i).trim();
  }
  return line.trim();
}

export function parseMango(file: InputFile, files: InputFile[] = [file], replaceParent = false) {
  const colors: Record<string, Value> = Object.create(null),
    extras: string[] = [];
  const local = localThemeFiles(files, replaceParent);
  let inherits: string | undefined;
  function read(input: InputFile) {
    local.read(input, (text) => {
      for (const [i, raw] of text.split('\n').entries()) {
        const line = uncomment(raw);
        if (!line) continue;
        local.count();
        const match = /^([\w-]+)\s*=\s*(.*?)\s*$/.exec(line);
        if (!match)
          fail('MANGO_SYNTAX', 'Expected a Mango key=value setting.', {
            file: input.name,
            line: i + 1,
          });
        const [, key, value] = match;
        if (key === 'source' || key === 'source-optional') {
          inherits ??= value;
          const parent = local.include(value, key === 'source-optional');
          if (parent) read(parent);
        } else if (Object.hasOwn(COMPOSITOR_SPECS.mango, key)) {
          colors[key] = decorationValue(compositorColor(value, 'mango'), `${input.id}:${key}`);
        } else extras.push(key);
      }
    });
  }
  read(file);
  return { ...finishCompositor('mango', file, colors, compositorOptions(), extras), inherits };
}
export function serializeMango(name: string, values: Record<string, Value>): string {
  return [
    `# ${name.replace(/[\r\n]+/g, ' ')} — Mango colors`,
    ...Object.entries(values).map(
      ([key, value]) => `${key}=0x${rgbaHex(value.color).slice(1).padEnd(8, 'F')}`,
    ),
    '',
  ].join('\n');
}
