import { decode } from '../core/input';
import { LIMITS, fail, type InputFile } from '../core/types';

/** Includes can use only explicitly supplied local files; paths never cause I/O. */
export function localThemeFiles(files: InputFile[], replaceParent = false) {
  const active = new Set<string>();
  let declarations = 0,
    expandedFiles = 0;
  return {
    count() {
      if (++declarations > LIMITS.declarations)
        fail('DECLARATION_LIMIT', 'This theme has more than 10,000 declarations.');
    },
    read(file: InputFile, visit: (text: string) => void) {
      if (++expandedFiles > 128)
        fail('INCLUDE_LIMIT', 'This theme expands more than 128 file includes.');
      if (active.has(file.id))
        fail('INHERITANCE_CYCLE', 'Theme files include each other in a cycle.', {
          file: file.name,
        });
      if (active.size >= LIMITS.inheritance)
        fail('INHERITANCE_DEPTH', 'Theme includes exceed eight levels.');
      active.add(file.id);
      try {
        visit(decode(file));
      } finally {
        active.delete(file.id);
      }
    },
    include(path: string, optional = false): InputFile | undefined {
      if (/[*?\[\]$]/.test(path))
        fail(
          'EXTERNAL_THEME',
          'Open the color file directly. Yellow π can’t use filename patterns or environment variables to find it.',
        );
      const name = path.replaceAll('\\', '/').split('/').at(-1)!;
      const matches = files.filter((file) => file.name === name);
      if (matches.length > 1)
        fail('AMBIGUOUS_PARENT', `More than one supplied file is named “${name}”.`);
      if (!matches.length && !replaceParent && !optional)
        fail(
          'MISSING_PARENT',
          `Add the referenced theme file “${name}”, or open that file directly.`,
          { file: name },
        );
      return matches[0];
    },
  };
}
