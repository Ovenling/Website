import { decode } from './input';
import { LIMITS, fail, type InputFile } from './types';

export interface IniEntry {
  section: string;
  key: string;
  value: string;
  line: number;
}
/** Data-only INI reader. Includes and other directives are handled by each adapter. */
export function readIni(file: InputFile, { quoted = false, lowercase = false } = {}): IniEntry[] {
  const entries: IniEntry[] = [];
  let section = '';
  for (const [index, raw] of decode(file).split('\n').entries()) {
    const line = raw.trim();
    if (!line || /^[#;]/.test(line)) continue;
    const group = /^\[([^\]\n]+)\]\s*(?:[#;].*)?$/.exec(line);
    if (group) {
      section = group[1].trim();
      if (lowercase) section = section.toLowerCase();
      continue;
    }
    if (entries.length >= LIMITS.declarations)
      fail('DECLARATION_LIMIT', 'This theme has more than 10,000 declarations.');
    const assignment = /^([^=]+?)\s*=\s*(.*)$/.exec(line);
    if (!assignment)
      fail('INI_SYNTAX', 'Expected a section or key=value assignment.', {
        file: file.name,
        line: index + 1,
      });
    let key = assignment[1].trim(),
      value = assignment[2].trim();
    if (lowercase) key = key.toLowerCase();
    if (quoted && /^["']/.test(value)) {
      const end = value.indexOf(value[0], 1);
      if (end < 0 || !/^\s*(?:[#;].*)?$/.test(value.slice(end + 1)))
        fail('INI_SYNTAX', 'Close the quoted value before its comment.', {
          file: file.name,
          line: index + 1,
        });
      value = value.slice(1, end);
    } else value = value.replace(/\s+[#;].*$/, '').trim();
    entries.push({ section, key, value, line: index + 1 });
  }
  return entries;
}
