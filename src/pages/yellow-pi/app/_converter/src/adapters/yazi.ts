import { stringify } from 'smol-toml';
import { readToml } from './wezterm';
import { jsonObject } from '../core/json-reader';
import {
  tuiBuilder,
  tuiColorText,
  putPath,
  boundedDocument,
  type StyleDefinition,
} from '../core/tui-profile';
import { fail, type InputFile, type TuiOptions, type Value } from '../core/types';
export const YAZI_STYLES: Record<string, StyleDefinition> = {
  'app.overall': { fg: 'primary.foreground', bg: 'primary.background' },
  'mgr.cwd': { fg: 'normal.cyan' },
  'mgr.border_style': { fg: 'primary.dim_foreground' },
  'mgr.find_keyword': { fg: 'normal.yellow', attrs: ['bold'] },
  'mgr.find_position': { fg: 'normal.magenta' },
  'indicator.parent': { fg: 'selection.text', bg: 'selection.background' },
  'indicator.current': { fg: 'selection.text', bg: 'selection.background' },
  'indicator.preview': { fg: 'normal.blue', attrs: ['underline'] },
  'tabs.active': { fg: 'selection.text', bg: 'selection.background', attrs: ['bold'] },
  'tabs.inactive': { fg: 'primary.dim_foreground', bg: 'primary.background' },
  'status.overall': { fg: 'footer_bar.foreground', bg: 'footer_bar.background' },
  'status.perm_type': { fg: 'normal.green' },
  'status.perm_read': { fg: 'normal.yellow' },
  'status.perm_write': { fg: 'normal.red' },
  'status.perm_exec': { fg: 'normal.cyan' },
  'status.perm_sep': { fg: 'primary.dim_foreground' },
  'status.progress_label': { fg: 'primary.foreground' },
  'status.progress_normal': { fg: 'normal.green', bg: 'primary.background' },
  'status.progress_error': { fg: 'normal.yellow', bg: 'normal.red' },
};
for (const mode of ['normal', 'select', 'unset']) {
  YAZI_STYLES[`mode.${mode}_main`] = {
    fg: 'selection.text',
    bg: mode === 'normal' ? 'normal.blue' : 'normal.red',
    attrs: ['bold'],
  };
  YAZI_STYLES[`mode.${mode}_alt`] = { fg: 'primary.foreground', bg: 'primary.background' };
}
for (const name of ['copied', 'cut', 'marked', 'selected']) {
  const role =
    name === 'copied'
      ? 'normal.green'
      : name === 'cut'
        ? 'normal.red'
        : name === 'marked'
          ? 'normal.cyan'
          : 'normal.yellow';
  YAZI_STYLES[`mgr.marker_${name}`] = { fg: role, bg: role };
  if (name !== 'marked') YAZI_STYLES[`mgr.count_${name}`] = { fg: 'selection.text', bg: role };
}
for (const section of ['which', 'confirm', 'spot', 'pick', 'input', 'cmp', 'tasks', 'help'])
  YAZI_STYLES[`${section}.border`] = { fg: 'normal.blue' };
for (const section of ['confirm', 'spot', 'input', 'tasks'])
  YAZI_STYLES[`${section}.title`] = { fg: 'normal.blue', attrs: ['bold'] };
for (const [name, role] of [
  ['info', 'green'],
  ['warn', 'yellow'],
  ['error', 'red'],
])
  YAZI_STYLES[`notify.title_${name}`] = { fg: `normal.${role}` };
Object.assign(YAZI_STYLES, {
  'which.cand': { fg: 'normal.cyan' },
  'which.rest': { fg: 'primary.dim_foreground' },
  'which.desc': { fg: 'normal.magenta' },
  'which.separator_style': { fg: 'primary.dim_foreground' },
  'confirm.body': { fg: 'primary.foreground' },
  'confirm.list': { fg: 'primary.foreground' },
  'confirm.btn_yes': { fg: 'selection.text', bg: 'selection.background' },
  'confirm.btn_no': { fg: 'primary.foreground' },
  'spot.tbl_col': { fg: 'normal.blue' },
  'spot.tbl_cell': { fg: 'selection.text', bg: 'selection.background' },
  'pick.active': { fg: 'normal.magenta', attrs: ['bold'] },
  'pick.inactive': { fg: 'primary.foreground' },
  'input.value': { fg: 'primary.foreground' },
  'input.selected': { fg: 'selection.text', bg: 'selection.background' },
  'cmp.active': { fg: 'selection.text', bg: 'selection.background' },
  'cmp.inactive': { fg: 'primary.foreground' },
  'tasks.hovered': { fg: 'normal.magenta', attrs: ['bold'] },
  'help.chord': { fg: 'normal.cyan' },
  'help.action': { fg: 'primary.foreground' },
  'help.hovered': { fg: 'selection.text', bg: 'selection.background' },
  'filetype.rules.0': { fg: 'normal.blue' },
  'filetype.rules.1': { fg: 'primary.foreground' },
});
const attrs = [
  'bold',
  'dim',
  'italic',
  'underline',
  'blink',
  'blink_rapid',
  'reversed',
  'hidden',
  'crossed',
];
const sections = new Set([
  'app',
  'mgr',
  'manager',
  'tabs',
  'mode',
  'indicator',
  'status',
  'which',
  'confirm',
  'spot',
  'notify',
  'pick',
  'input',
  'cmp',
  'tasks',
  'help',
  'filetype',
  'icon',
]);
export function parseYazi(file: InputFile) {
  const doc = readToml(file);
  boundedDocument(doc);
  const b = tuiBuilder('yazi', file, doc);
  const walk = (value: unknown, path: string[]) => {
    if (Array.isArray(value)) value.forEach((v, i) => walk(v, [...path, String(i)]));
    else if (jsonObject(value)) {
      if ('fg' in value || 'bg' in value || attrs.some((k) => k in value)) {
        const values: Partial<Record<'fg' | 'bg', string>> = {};
        for (const c of ['fg', 'bg'] as const)
          if (value[c] !== undefined) {
            if (typeof value[c] !== 'string') fail('YAZI_COLOR', 'Yazi colors must be strings.');
            values[c] = value[c];
          }
        for (const a of attrs)
          if (value[a] !== undefined && typeof value[a] !== 'boolean')
            fail('YAZI_STYLE', `Yazi ${a} must be true or false.`);
        b.add(
          path,
          values,
          attrs.filter((a) => typeof value[a] === 'boolean').map((a) => (value[a] ? a : 'no' + a)),
        );
      } else for (const [k, v] of Object.entries(value)) walk(v, [...path, k]);
    }
  };
  for (const [key, value] of Object.entries(doc)) if (sections.has(key)) walk(value, [key]);
  const result = b.finish();
  if (jsonObject(doc.flavor) && Object.values(doc.flavor).some((v) => typeof v === 'string' && v))
    result.diagnostics.push({
      code: 'YAZI_FLAVOR',
      severity: 'warning',
      message:
        'Only colors declared in this file are converted. Open the referenced flavor.toml to convert its colors.',
    });
  return result;
}
export function serializeYazi(_name: string, colors: Record<string, Value>, options: TuiOptions) {
  const doc = structuredClone(options.document);
  for (const s of Object.values(options.styles)) {
    for (const c of ['fg', 'bg'] as const)
      if (s[c]) putPath(doc, [...s.path, c], tuiColorText(colors[s[c]!]));
    for (const a of s.attrs)
      putPath(doc, [...s.path, a.startsWith('no') ? a.slice(2) : a], !a.startsWith('no'));
  }
  return stringify(doc) + '\n';
}
