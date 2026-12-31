import { tuiPreviewBackdrops } from '../../src/components/previews/tui-paint';
import { readFileSync } from 'node:fs';
import { describe, it, expect } from 'vitest';
import { parseNative, nativeColorText, parseColorEdit } from '../../src/adapters/registry';
import { parseFzf } from '../../src/adapters/fzf';
import { parseFastfetch, fastfetchStyle } from '../../src/adapters/fastfetch';
import { parseLazygit } from '../../src/adapters/lazygit';
import { parseTmux } from '../../src/adapters/tmux';
import { parseYazi } from '../../src/adapters/yazi';
import { tuiColor, TUI_FORMATS, type TuiFormat } from '../../src/core/tui-profile';
import { convert } from '../../src/core/engine';
import { toHex } from '../../src/core/color';
import { decode, detect, textFile } from '../../src/core/input';
import { colorOpacity } from '../../src/core/color-capabilities';
import { FORMATS, type Format, type InputFile, type Job } from '../../src/core/types';
import { butterlight } from '../fixtures/themes';
const files = Object.fromEntries(
  Object.entries({
    fzf: 'Fzf.conf',
    fastfetch: 'Fastfetch.jsonc',
    lazygit: 'Lazygit.yml',
    tmux: 'Tmux.conf',
    yazi: 'Yazi.toml',
  }).map(([format, name]) => [
    format,
    textFile(name, readFileSync(new URL('../fixtures/' + name, import.meta.url), 'utf8')),
  ]),
) as Record<TuiFormat, InputFile>;
const job = (
  file: InputFile,
  source: Format | 'auto',
  target: Format,
  overrides: Record<string, string> = {},
): Job => ({
  files: [file],
  rootId: file.id,
  options: { source, target, overrides, selection: 'row', replaceParent: false },
});
for (const format of TUI_FORMATS) {
  it(`${format} detects and round trips native colors and attributes`, () => {
    expect(detect(decode(files[format])).formats).toEqual([format]);
    const native = parseNative(format, files[format]);
    const result = convert(job(files[format], format, format));
    expect(result.fields.length).toBe(Object.keys(native.colors).length);
    expect(result.text).toBe(convert(job(files[format], format, format)).text);
    expect(result.tuiOptions?.styles).toEqual(native.tuiOptions?.styles);
    for (const field of result.fields) expect(colorOpacity(format, field.key)).toBe('none');
  });
  it(`${format} edits every native field and retains unrelated attributes`, () => {
    const j = job(files[format], format, format),
      before = convert(j);
    for (const field of before.fields) {
      const output = convert({
        ...j,
        options: { ...j.options, overrides: { [field.key]: '#345678' } },
      });
      expect(toHex(output.fields.find((f) => f.key === field.key)!.color)).toBe('#345678');
      expect(output.tuiOptions?.styles).toEqual(before.tuiOptions?.styles);
    }
  });
  for (const target of FORMATS)
    it(`${format} ↔ ${target} verifies native export palettes`, () => {
      const bytes = new Uint8Array(files[format].bytes);
      const output = convert(job(files[format], format, target));
      expect(output.fields.length).toBeGreaterThan(0);
      expect(files[format].bytes).toEqual(bytes);
      const generated = convert(job(butterlight, 'auto', target));
      const back = convert(job(textFile('generated', generated.text), target, format));
      expect(back.fields.length).toBeGreaterThan(0);
    });
}
it('fzf preserves aliases, multiple color arguments, base resets, styles and terminal defaults', () => {
  const file = textFile(
    'fzf.conf',
    `--color='light,fg:#123456,bg:-1,fg+:214:bold'\n--color='fg+:underline,hl:bright-red'`,
  );
  const theme = parseFzf(file);
  expect(theme.variant).toBe('light');
  expect(theme.colors['bg.bg'].color.a).toBe(0);
  expect(theme.tuiOptions!.styles['current-fg'].attrs).toEqual(['bold', 'underline']);
  expect(theme.colors['current-fg.fg'].nativeLiteral).toBe('214');
  expect(convert(job(file, 'fzf', 'fzf')).text).toContain('current-fg:214:bold:underline');
  const shell = parseFzf(textFile('shell', `export FZF_DEFAULT_OPTS="--color=fg:#123456,bg:-1"`));
  expect(shell.colors['fg.fg'].color).toEqual(theme.colors['fg.fg'].color);
  const reset = parseFzf(textFile('fzf', '--color=fg:#ffffff,light,bg:#000000'));
  expect(reset.colors['fg.fg']).toBeUndefined();
});
it('tmux accepts quoted styles, continuation, append, indexed defaults, and underline colors without running commands', () => {
  const theme = parseTmux(
    textFile(
      'tmux.conf',
      `run-shell 'touch /tmp/never-run'\nset -g status-style 'fg=#123456,bg=colour234'\nset -ag status-style 'bold,us=#ABCDEF'`,
    ),
  );
  expect(theme.colors['status-style.fg'].color).toEqual(tuiColor('#123456', 'tmux').color);
  expect(theme.tuiOptions!.styles['status-style'].attrs).toEqual(['bold']);
  expect(theme.colors['status-style.us']).toBeDefined();
  expect(() => parseTmux(textFile('tmux', `set -g status-style 'fg=#{@color}'`))).toThrow(
    'literal',
  );
});
it('lazygit uses bounded YAML and preserves ordinary config data, quoted names and attributes', () => {
  const output = convert(
    job(files.lazygit, 'lazygit', 'lazygit', { 'gui.theme.defaultFgColor.fg': '#123456' }),
  );
  const back = parseLazygit(textFile('output.yml', output.text));
  expect(back.tuiOptions!.document.git).toEqual({ autoFetch: false });
  expect(back.colors['gui.authorColors.A%2E%20Example.fg']).toBeDefined();
  for (const text of [
    'gui: {theme: {defaultFgColor: [red], defaultFgColor: [blue]}}',
    'gui: !!js/function foo',
    'gui: &a { theme: *a }',
  ])
    expect(() => parseLazygit(textFile('bad.yml', text))).toThrow();
});
it('Fastfetch preserves modules, inline styles and paired ANSI foreground/background', () => {
  const output = convert(
    job(files.fastfetch, 'fastfetch', 'fastfetch', { 'modules.1.outputColor.bg': '#123456' }),
  );
  const doc = JSON.parse(output.text);
  expect(doc.display.separator).toBe(' → ');
  expect(doc.modules[2].format).toContain('Local colors');
  expect(doc.modules[1].outputColor).toContain('48;2;18;52;86');
  expect(
    parseFastfetch(textFile('back', output.text)).colors['modules.1.outputColor.bg'].color,
  ).toEqual(tuiColor('#123456', 'fastfetch').color);
  expect(fastfetchStyle('bold_red').attrs).toEqual(['1']);
  expect(fastfetchStyle('#abc').values.fg).toBe('#AABBCC');
  expect(fastfetchStyle('39;49').values).toEqual({ fg: 'default', bg: 'default' });
});
it('Yazi preserves file patterns, icon rules, reverse flags and explicit false modifiers', () => {
  const file = textFile(
    'theme.toml',
    `[mgr]\ncwd={fg="reset",italic=false}\n[indicator]\ncurrent={fg="#123456",bg="#abcdef",reversed=true}\n[[icon.files]]\nname="file.rs"\ntext="R"\nfg="lightred"`,
  );
  const output = convert(job(file, 'yazi', 'yazi', { 'indicator.current.bg': '#223344' }));
  const doc = parseYazi(textFile('theme.toml', output.text)).tuiOptions!.document;
  expect((doc.mgr as any).cwd.italic).toBe(false);
  expect((doc.icon as any).files[0]).toMatchObject({ name: 'file.rs', text: 'R', fg: 'lightred' });
  expect((doc.indicator as any).current.reversed).toBe(true);
});
it.each(TUI_FORMATS)('%s rejects alpha edits and malformed colors', (format) => {
  for (const text of ['#1234', '#12345678', 'rgba(1,2,3,0.5)', '$(command)'])
    expect(() => parseColorEdit(format, 'field', text)).toThrow();
});
it('canonicalizes Fastfetch named edits while keeping terminal references native', () => {
  const result = convert(
    job(files.fastfetch, 'fastfetch', 'fastfetch', { 'display.color.output.fg': 'red' }),
  );
  expect(result.fields.find((f) => f.key === 'display.color.output.fg')?.nativeLiteral).toBe('@1');
  expect(result.text).toContain('38;5;1');
});
it('replacing a tmux style clears its earlier channels and attributes', () => {
  const file = textFile(
    'tmux.conf',
    `set -g status-style 'fg=#123456,bg=#abcdef,bold'\nset -g status-style 'fg=#654321'`,
  );
  const result = convert(job(file, 'tmux', 'tmux'));
  expect(result.fields.map((f) => f.key)).toEqual(['status-style.fg']);
  expect(result.text).not.toContain('bold');
});
it('infers a light terminal from body text when a tool has no background setting', () => {
  expect(
    parseLazygit(
      textFile(
        'l.yml',
        'gui:\n  theme:\n    defaultFgColor: ["#111111"]\n    selectedLineBgColor: ["#123456"]',
      ),
    ).variant,
  ).toBe('light');
});
it('fzf retains explicit regular attributes when overriding a base preset', () => {
  const result = convert(
    job(textFile('f.conf', "--color='light,fg:#123456,header:regular'"), 'fzf', 'fzf'),
  );
  expect(result.text).toContain('header:regular');
});

it('keeps selected match and commit text readable when selection and accent are identical', () => {
  const source = textFile(
    'Blue.colors',
    decode(butterlight)
      .replace('BackgroundNormal=220,229,255', 'BackgroundNormal=49,91,239')
      .replace(
        '[Colors:Selection]\nBackgroundNormal=49,91,239\nForegroundNormal=8,28,48',
        '[Colors:Selection]\nBackgroundNormal=49,91,239\nForegroundNormal=255,255,255',
      ),
  );
  for (const [target, fg, bg] of [
    ['fzf', 'current-hl.fg', 'current-bg.bg'],
    ['fzf', 'selected-hl.fg', 'selected-bg.bg'],
    ['lazygit', 'gui.theme.cherryPickedCommitFgColor.fg', 'gui.theme.cherryPickedCommitBgColor.bg'],
  ] as const) {
    const result = convert(job(source, 'kde', target));
    expect(toHex(result.fields.find((f) => f.key === fg)!.color)).toBe('#FFFFFF');
    expect(toHex(result.fields.find((f) => f.key === bg)!.color)).toBe('#315BEF');
  }
});
it('shows opaque themes once and retains backdrop samples for terminal defaults', () => {
  for (const [target, body] of [
    ['fzf', ['fg', 'bg']],
    ['tmux', ['window-style']],
    ['yazi', ['app.overall']],
  ] as const) {
    const result = convert(job(butterlight, 'kde', target));
    expect(tuiPreviewBackdrops(result, [...body], undefined, false)).toHaveLength(1);
    const bg = result.tuiOptions!.styles[body[body.length - 1]].bg!;
    const edited = { [bg]: { ...result.fields.find((f) => f.key === bg)!.color, a: 0 } };
    expect(tuiPreviewBackdrops(result, [...body], edited, false)).toHaveLength(3);
  }
});
