import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { parseNative, parseColorEdit, nativeColorText } from '../../src/adapters/registry';
import { parseNeovim } from '../../src/adapters/neovim';
import { parseZed } from '../../src/adapters/zed';
import { convert } from '../../src/core/engine';
import { detect, textFile } from '../../src/core/input';
import { sameColor, toHex } from '../../src/core/color';
import { editorExtension } from '../../src/core/theme-extension';
import { FORMATS, type Format, type InputFile, type Options } from '../../src/core/types';
import { butterlight, midnight } from '../fixtures/themes';

const fixture = (name: string) =>
  textFile(name, readFileSync(new URL('../fixtures/' + name, import.meta.url), 'utf8'));
const files = {
  vscode: fixture('AntigravityIDE.json'),
  zed: fixture('Zed.json'),
  neovim: fixture('Neovim.lua'),
};
const run = (
  file: InputFile,
  target: Format,
  options: Partial<Options> = {},
  extra: InputFile[] = [],
) =>
  convert({
    files: [file, ...extra],
    rootId: file.id,
    options: {
      source: 'auto',
      target,
      overrides: {},
      selection: 'row',
      replaceParent: false,
      ...options,
    },
  });
const lua = (text: string) => textFile('theme.lua', text);
const normal = 'vim.api.nvim_set_hl(0,"Normal",{fg="#d8deef",bg="#171a24"})\n';

describe('VS Code, Zed and Neovim native themes', () => {
  for (const format of ['vscode', 'zed', 'neovim'] as const) {
    it(`${format}: detects, preserves native colors, edits and reparses`, () => {
      expect(detect(new TextDecoder().decode(files[format].bytes)).formats).toEqual([format]);
      const parsed = parseNative(format, files[format]),
        result = run(files[format], format);
      expect(result.source.format).toBe(format);
      expect(detect(result.text).formats).toEqual([format]);
      const reread = parseNative(format, textFile(result.filename, result.text));
      for (const [key, value] of Object.entries(parsed.colors))
        expect(sameColor(value.color, reread.colors[key].color), key).toBe(true);
      const key =
        format === 'vscode'
          ? 'colors.editor.background'
          : format === 'zed'
            ? 'editor.background'
            : 'Normal.bg';
      const edited = run(files[format], format, { overrides: { [key]: '#123456' } });
      expect(toHex(edited.fields.find((f) => f.key === key)!.color)).toBe('#123456');
      for (const f of edited.fields.filter((f) => f.key !== key))
        expect(sameColor(f.color, parsed.colors[f.key].color), f.key).toBe(true);
    });
    for (const target of FORMATS)
      it(`${format} converts to ${target}`, () => {
        const first = run(files[format], target),
          second = run(files[format], target);
        expect(first.text).toBe(second.text);
        expect(first.fields.length).toBeGreaterThan(0);
      });
    for (const source of [butterlight, midnight])
      it(`${format} generates a complete ${source.name} theme`, () => {
        const result = run(source, format);
        expect(result.fields.length).toBeGreaterThan(60);
        expect(result.text).not.toMatch(/https?:\/\/(?!zed.dev\/schema)/);
        expect(result.checks.filter((c) => c.passes === false)).toEqual([]);
      });
  }
  it('VS Code shares native syntax with Antigravity without losing format identity or VSIX packaging', () => {
    const vs = run(files.vscode, 'vscode'),
      ag = run(files.vscode, 'antigravity-ide');
    expect(vs.editorOptions).toEqual(ag.editorOptions);
    expect(JSON.parse(vs.text)).toEqual(JSON.parse(ag.text));
    const zip = new TextDecoder().decode(editorExtension(vs.name, vs.text, vs.editorOptions!));
    expect(zip).toContain('extension/package.json');
    expect(zip).toContain('contributes');
    expect(zip).not.toContain('activationEvents');
    expect(parseNative('antigravity-ide', files.vscode).format).toBe('antigravity-ide');
  });
  it('Zed selects and edits one family member, retains other members and syntax styles', () => {
    const input = JSON.parse(new TextDecoder().decode(files.zed.bytes));
    const result = run(files.zed, 'zed', {
      sourceTheme: 'Harbor Light',
      name: 'Edited Light',
      overrides: { 'editor.foreground': '#102030' },
    });
    const output = JSON.parse(result.text);
    expect(result.source.availableThemes).toEqual(['Harbor Dark', 'Harbor Light']);
    expect(result.source.variant).toBe('light');
    expect(output.name).toBe(input.name);
    expect(output.author).toBe(input.author);
    expect(output.themes[0]).toEqual(input.themes[0]);
    expect(output.themes[1].name).toBe('Edited Light');
    expect(output.themes[1].style['editor.foreground']).toBe('#102030');
    expect(JSON.parse(run(files.zed, 'zed').text).themes[0].style.syntax.comment.font_style).toBe(
      'italic',
    );
    expect(() => run(files.zed, 'zed', { sourceTheme: 'missing' })).toThrow(/Choose a theme/);
    expect(() => run(files.zed, 'zed', { name: 'Harbor Light' })).toThrow(/different/);
  });
  it('Zed preserves arbitrary syntax scopes, alpha, player entries, accents and appearance', () => {
    const f = textFile(
      'theme.json',
      JSON.stringify({
        name: 'Family',
        author: 'Author',
        themes: [
          {
            name: 'Test',
            appearance: 'dark',
            style: {
              'background.appearance': 'blurred',
              players: [{ cursor: '#f008' }, { background: '#12345678' }],
              accents: ['#abc', '#abcd'],
              syntax: {
                'custom.scope': {
                  color: '#abcd',
                  background_color: '#12345678',
                  font_weight: 800,
                  font_style: 'oblique',
                },
              },
            },
          },
        ],
      }),
    );
    const result = run(f, 'zed'),
      style = JSON.parse(result.text).themes[0].style;
    expect(style['background.appearance']).toBe('blurred');
    expect(style.syntax['custom.scope']).toEqual({
      color: '#AABBCCDD',
      background_color: '#12345678',
      font_weight: 800,
      font_style: 'oblique',
    });
    expect(style.players[1].background).toBe('#12345678');
    expect(style.accents).toEqual(['#AABBCC', '#AABBCCDD']);
  });
  it('Zed rejects invalid native types instead of exporting them', () => {
    for (const style of [
      { text: 'red' },
      { players: ['red'] },
      { syntax: { keyword: { font_weight: 350 } } },
      { syntax: { comment: { font_style: 'bold' } } },
      { 'background.appearance': 'glass' },
    ])
      expect(() =>
        parseZed(
          textFile(
            'bad.json',
            JSON.stringify({
              name: 'N',
              author: 'A',
              themes: [{ name: 'N', appearance: 'dark', style }],
            }),
          ),
        ),
      ).toThrow();
  });
  it('Neovim supports literal palettes, local aliases, includes and Lua command strings', () => {
    const palette = textFile('palette.lua', 'return { fg = "#abcdef", bg = "#123456" }');
    const f = lua(
      'local p = require("theme.palette")\nlocal hi = vim.api.nvim_set_hl\nvim.cmd [[highlight clear]]\nhi(0,"Normal",{fg=p.fg,bg=p.bg})',
    );
    const parsed = parseNeovim(f, [f, palette]);
    expect(toHex(parsed.colors['Normal.fg'].color)).toBe('#ABCDEF');
    expect(() => parseNeovim(f)).toThrow(/palette.lua/);
    expect(() => parseNeovim(f, [f, palette, { ...palette, id: 'duplicate' }])).toThrow();
  });
  it('Neovim preserves styles, special colors and NONE while flattening links', () => {
    const f = lua(
      normal +
        'vim.api.nvim_set_hl(0,"Custom",{fg="fg",bg="NONE",sp="#ff0000",bold=true,italic=true,undercurl=true,blend=15,ctermfg=12,cterm={bold=true}})\nvim.api.nvim_set_hl(0,"Linked",{link="Custom"})',
    );
    const result = run(f, 'neovim', { source: 'neovim' });
    const parsed = parseNeovim(textFile(result.filename, result.text));
    expect(parsed.neovimOptions?.groups.Linked).toEqual(parsed.neovimOptions?.groups.Custom);
    expect(parsed.neovimOptions?.groups.Custom).toMatchObject({
      bold: true,
      italic: true,
      undercurl: true,
      blend: 15,
      ctermfg: 12,
      cterm: { bold: true },
    });
    expect(parsed.colors['Custom.bg'].nativeLiteral).toBe('NONE');
    expect(toHex(parsed.colors['Linked.sp'].color)).toBe('#FF0000');
    const edit = parseColorEdit('neovim', 'Normal.bg', 'NONE');
    expect(nativeColorText('neovim', 'Normal.bg', edit)).toBe('NONE');
  });
  it('Neovim honors replacement, update and default highlight semantics', () => {
    const f = lua(
      normal +
        'vim.api.nvim_set_hl(0,"Test",{fg="#ff0000",bold=true})\nvim.api.nvim_set_hl(0,"Test",{bg="#123456",update=true})\nvim.api.nvim_set_hl(0,"Test",{fg="#00ff00",default=true})\nvim.api.nvim_set_hl(0,"Replace",{fg="#ff0000",bold=true})\nvim.api.nvim_set_hl(0,"Replace",{fg="#00ff00"})',
    );
    const p = parseNeovim(f);
    expect(toHex(p.colors['Test.fg'].color)).toBe('#FF0000');
    expect(toHex(p.colors['Test.bg'].color)).toBe('#123456');
    expect(p.neovimOptions?.groups.Test.bold).toBe(true);
    expect(p.neovimOptions?.groups.Replace.bold).toBeUndefined();
  });
  it('Neovim reads literal Vimscript highlights and default links', () => {
    const f = textFile(
      'theme.vim',
      'set background=light\nlet g:colors_name = "Literal"\nhi Normal guifg=#112233 guibg=#ffffff\nhi Comment guifg=LightBlue gui=italic\nhi default Comment guifg=red\nhi! link Custom Comment\nlet g:terminal_color_4 = "#4488cc"',
    );
    const p = parseNeovim(f);
    expect(detect(new TextDecoder().decode(f.bytes)).formats).toEqual(['neovim']);
    expect(p.variant).toBe('light');
    expect(toHex(p.colors['Comment.fg'].color)).toBe('#ADD8E6');
    expect(p.neovimOptions?.groups.Custom.italic).toBe(true);
    expect(run(f, 'neovim').text).toContain('vim.api.nvim_set_hl');
  });
  it('Neovim rejects execution, unresolved data, cycles, namespaces and invalid colors', () => {
    for (const statement of [
      'os.execute("touch /tmp/never")',
      'vim.cmd("!touch /tmp/never")',
      'for i=1,10 do vim.api.nvim_set_hl(0,"X",{fg="#ffffff"}) end',
      'vim.api.nvim_set_hl(1,"X",{fg="#ffffff"})',
      'vim.api.nvim_set_hl(0,"X",{fg=unknown})',
      'vim.api.nvim_set_hl(0,"X",{fg="#ffffff80"})',
      'vim.api.nvim_set_hl(0,"X",{fg="badcab"})',
      'vim.api.nvim_set_hl(0,"X",{blend=101})',
      'vim.api.nvim_set_hl(0,"X",{link="Y"})\nvim.api.nvim_set_hl(0,"Y",{link="X"})',
    ])
      expect(() => parseNeovim(lua(normal + statement)), statement).toThrow();
  });
});
