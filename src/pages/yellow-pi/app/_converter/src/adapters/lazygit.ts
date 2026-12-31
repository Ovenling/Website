import { parseDocument, stringify } from 'yaml';
import { decode } from '../core/input';
import { jsonObject } from '../core/json-reader';
import {
  tuiBuilder,
  tuiColorText,
  putPath,
  boundedDocument,
  type StyleDefinition,
} from '../core/tui-profile';
import { fail, type InputFile, type TuiOptions, type Value } from '../core/types';
export const LAZYGIT_STYLES: Record<string, StyleDefinition> = {
  'gui.theme.activeBorderColor': { fg: 'normal.blue', attrs: ['bold'] },
  'gui.theme.inactiveBorderColor': { fg: 'primary.dim_foreground' },
  'gui.theme.searchingActiveBorderColor': { fg: 'normal.cyan', attrs: ['bold'] },
  'gui.theme.optionsTextColor': { fg: 'normal.blue' },
  'gui.theme.selectedLineBgColor': { bg: 'selection.background' },
  'gui.theme.inactiveViewSelectedLineBgColor': { bg: 'selection.background' },
  'gui.theme.cherryPickedCommitFgColor': { fg: 'selection.text' },
  'gui.theme.cherryPickedCommitBgColor': { bg: 'selection.background' },
  'gui.theme.markedBaseCommitFgColor': { fg: 'selection.text' },
  'gui.theme.markedBaseCommitBgColor': { bg: 'normal.yellow' },
  'gui.theme.unstagedChangesColor': { fg: 'normal.red' },
  'gui.theme.defaultFgColor': { fg: 'primary.foreground' },
};
export function parseLazygit(file: InputFile) {
  let doc: unknown;
  try {
    const yaml = parseDocument(decode(file), { uniqueKeys: true, stringKeys: true });
    if (yaml.errors.length || yaml.warnings.length)
      throw Error(yaml.errors[0]?.message ?? yaml.warnings[0].message);
    doc = yaml.toJS({ maxAliasCount: 50 });
    boundedDocument(doc);
  } catch (e) {
    return fail(
      'LAZYGIT_YAML',
      `Invalid lazygit YAML: ${e instanceof Error ? e.message : 'invalid document'}`,
    );
  }
  if (!jsonObject(doc) || !jsonObject(doc.gui))
    fail('LAZYGIT_GUI', 'A lazygit theme needs a gui section.');
  const b = tuiBuilder('lazygit', file, doc),
    gui = doc.gui;
  if (jsonObject(gui.theme))
    for (const [key, input] of Object.entries(gui.theme)) {
      const def = LAZYGIT_STYLES[`gui.theme.${key}`];
      if (!def) continue;
      if (!Array.isArray(input) || input.some((v) => typeof v !== 'string'))
        fail('LAZYGIT_STYLE', `${key} must be a list of color attributes.`);
      let color: string | undefined;
      const attrs: string[] = [];
      for (const v of input)
        if (['bold', 'reverse', 'underline', 'strikethrough'].includes(v)) attrs.push(v);
        else {
          if (color !== undefined) fail('LAZYGIT_STYLE', `${key} must have at most one color.`);
          color = v;
        }
      b.add(
        ['gui', 'theme', key],
        color === undefined ? {} : { [def.bg ? 'bg' : 'fg']: color },
        attrs,
      );
    }
  for (const key of ['authorColors', 'branchColorPatterns'])
    if (jsonObject(gui[key]))
      for (const [name, input] of Object.entries(gui[key])) {
        if (typeof input !== 'string') fail('LAZYGIT_COLOR', `${key} values must be colors.`);
        b.add(['gui', key, name], { fg: input });
      }
  if (jsonObject(gui.customIcons))
    for (const group of ['filenames', 'extensions'])
      if (jsonObject(gui.customIcons[group]))
        for (const [name, value] of Object.entries(gui.customIcons[group]))
          if (jsonObject(value) && typeof value.color === 'string')
            b.add(['gui', 'customIcons', group, name, 'color'], { fg: value.color });
  return b.finish();
}
export function serializeLazygit(
  _name: string,
  colors: Record<string, Value>,
  options: TuiOptions,
) {
  const doc = structuredClone(options.document);
  for (const s of Object.values(options.styles)) {
    const key = s.fg ?? s.bg,
      value = key ? tuiColorText(colors[key]) : undefined;
    putPath(
      doc,
      s.path,
      s.path[1] === 'theme' ? [...(value !== undefined ? [value] : []), ...s.attrs] : value,
    );
  }
  return stringify(doc);
}
