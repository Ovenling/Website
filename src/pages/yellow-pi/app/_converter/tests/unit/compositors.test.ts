import { describe, expect, it } from 'vitest';
import { convert } from '../../src/core/engine';
import { parseNative } from '../../src/adapters/registry';
import { parseHyprland } from '../../src/adapters/hyprland';
import { parseLabwc } from '../../src/adapters/labwc';
import { parseMango } from '../../src/adapters/mango';
import { parseNiri } from '../../src/adapters/niri';
import {
  compositorColor,
  compositorPalette,
  decorationPaint,
  rgbaHex,
  type CompositorFormat,
  COMPOSITOR_FORMATS,
  isSway,
} from '../../src/core/compositor-profile';
import { decode, detect, textFile } from '../../src/core/input';
import { parseKdl } from '../../src/core/kdl';
import { suggestRepair } from '../../src/core/repair';
import { FORMATS, type Format, type InputFile, type Job } from '../../src/core/types';
import { compositorFixtures, hyprland, labwc, mango, niri } from '../fixtures/compositors';
import { butterlight, midnight } from '../fixtures/themes';
const job = (
  file: InputFile,
  target: Format,
  overrides: Record<string, string> = {},
  files = [file],
): Job => ({
  files,
  rootId: file.id,
  options: { source: 'auto', target, overrides, selection: 'row', replaceParent: false },
});
const color = (theme: ReturnType<typeof parseNative>, key: string) =>
  rgbaHex(theme.colors[key].color);

describe('compositor conversion', () => {
  for (const [format, fixture] of Object.entries(compositorFixtures)) {
    it(`detects ${format} without another format match`, () =>
      expect(detect(decode(fixture)).formats).toEqual([format]));
    for (const target of FORMATS)
      it(`${format} → ${target} verifies every field and preserves uploaded bytes`, () => {
        const bytes = new Uint8Array(fixture.bytes),
          j = job(fixture, target),
          result = convert(j);
        expect(result.text).toBe(convert(j).text);
        expect(fixture.bytes).toEqual(bytes);
        // Brave Origin uses the same native manifest as Brave.
        expect(detect(result.text).formats).toContain(
          target === 'antigravity-ide'
            ? 'vscode'
            : target === 'brave-origin'
              ? 'brave'
              : target === 'codex'
                ? 'bat'
                : target,
        );
        const parsed = parseNative(target, textFile(result.filename, result.text));
        for (const field of result.fields)
          expect(rgbaHex(parsed.colors[field.key].color), field.key).toBe(rgbaHex(field.color));
        if (result.compositorOptions)
          expect(parsed.compositorOptions?.gradients).toEqual(result.compositorOptions.gradients);
      });
    it(`edits every ${format} color with alpha and reparses the result`, () => {
      const base = convert(job(fixture, format as Format));
      const edit = (key: string) =>
        isSway(format as Format) && key.startsWith('output.') ? '#123456' : '#12345678';
      const overrides = Object.fromEntries(
        base.fields.map((field) => [field.key, edit(field.key)]),
      );
      const result = convert(job(fixture, format as Format, overrides));
      for (const field of result.fields) {
        expect(rgbaHex(field.color)).toBe(edit(field.key));
        expect(field.treatment).toBe('adjusted');
      }
      const original = compositorPalette(result.fields, {}, true);
      for (const field of base.fields)
        expect(rgbaHex(original[field.key])).toBe(rgbaHex(field.color));
    });
  }
  for (const file of [butterlight, midnight])
    for (const target of COMPOSITOR_FORMATS)
      it(`${file.name} maps to ${target} without configuration commands`, () => {
        const result = convert(job(file, target));
        expect(result.fields.length).toBeGreaterThan(10);
        expect(result.text).not.toMatch(
          /exec-once|spawn-at-startup|\bexec\s*=|hl\.exec_cmd|border_size|gaps_in/,
        );
      });
  it('preserves compatible gradient stops, alpha, and angles across Niri and Hyprland', () => {
    const result = convert(job(niri, 'hyprland'));
    expect(result.compositorOptions?.gradients['general.col.active_border']).toMatchObject({
      angle: 315,
      stops: ['general.col.active_border', 'general.col.active_border.stop.2'],
    });
    expect(
      result.fields.find((field) => field.key === 'general.col.inactive_border')?.color.a,
    ).toBe(170 / 255);
  });
  it('shows changes to individual gradient stops in the current preview, with an unchanged original', () => {
    const result = convert(
      job(niri, 'niri', { 'layout.focus-ring.active-color.stop.2': '#ff000080' }),
    );
    expect(
      decorationPaint(
        'layout.focus-ring.active-color',
        compositorPalette(result.fields),
        result.compositorOptions,
      ),
    ).toContain('255, 0, 0');
    expect(
      decorationPaint(
        'layout.focus-ring.active-color',
        compositorPalette(result.fields, {}, true),
        result.compositorOptions,
      ),
    ).not.toContain('255, 0, 0');
  });
});

describe('native color syntax', () => {
  it('distinguishes Hyprland ARGB from Mango, Niri, and Labwc RGBA', () => {
    expect(rgbaHex(compositorColor('0x12345678', 'hyprland'))).toBe('#34567812');
    expect(rgbaHex(compositorColor(0x12345678, 'hyprland'))).toBe('#34567812');
    expect(rgbaHex(compositorColor('0x12345678', 'mango'))).toBe('#12345678');
    expect(rgbaHex(compositorColor('#12345678', 'niri'))).toBe('#12345678');
    expect(rgbaHex(compositorColor('#12345678', 'labwc'))).toBe('#12345678');
    expect(rgbaHex(compositorColor('rgba(12345678)', 'hyprland'))).toBe('#12345678');
    expect(rgbaHex(compositorColor('#123456 50', 'labwc'))).toBe('#12345680');
    expect(rgbaHex(compositorColor('rgba(18,52,86,0.5)', 'hyprland'))).toBe('#1234567F');
  });
  it('matches Labwc short-hex and X11 rules without applying them to CSS colors', () => {
    expect(rgbaHex(compositorColor('#fff', 'labwc'))).toBe('#F0F0F0');
    expect(rgbaHex(compositorColor('#fff', 'niri'))).toBe('#FFFFFF');
    expect(rgbaHex(compositorColor('gray', 'labwc'))).toBe('#BEBEBE');
    expect(rgbaHex(compositorColor('gray', 'niri'))).toBe('#808080');
  });
  for (const [format, value] of [
    ['mango', '0x123456gg'],
    ['labwc', '#123456 101'],
    ['hyprland', 'rgba(nope)'],
    ['niri', 'var(--color)'],
  ] as const)
    it(`rejects invalid ${format} color ${value}`, () =>
      expect(() => compositorColor(value, format)).toThrow());
});

describe('Hyprland literal imports', () => {
  it('reads legacy variables, groups, gradients and provided includes in order', () => {
    const parent = textFile('colors.conf', '$accent = rgba(12345678)\n$other = rgb(abcdef)');
    const file = textFile(
      'theme.conf',
      'source=colors.conf\ngeneral {\n col.active_border = $accent $other 37deg\n col.inactive_border=rgba(11223344)\n}\n',
    );
    const result = parseHyprland(file, [file, parent]);
    expect(color(result, 'general.col.active_border')).toBe('#12345678');
    expect(result.compositorOptions?.gradients['general.col.active_border'].angle).toBe(37);
    expect(color(result, 'general.col.active_border.stop.2')).toBe('#ABCDEF');
  });
  it('reads simple palette modules, literal concatenation and quoted Lua keys', () => {
    const parent = textFile('palette.lua', 'return { accent = "123456", base = [[#112233]] }');
    const root = textFile(
      'theme.lua',
      'local p = require("palette")\nhl.config { general = { ["col.active_border"] = "rgb(" .. p.accent .. ")" }, misc = { background_color = p.base } }',
    );
    const result = parseHyprland(root, [root, parent]);
    expect(color(result, 'general.col.active_border')).toBe('#123456');
    expect(color(result, 'misc.background_color')).toBe('#112233');
  });
  it('ignores comments and unrelated commands without treating their text as settings', () => {
    const file = textFile(
      'theme.lua',
      '--[=[ hl.config({general={col={active_border="bad"}}}) ]=]\nhl.exec_cmd("hl.config({bad})")\nhl.config({general={col={active_border="#abcdef"}}})',
    );
    expect(color(parseHyprland(file), 'general.col.active_border')).toBe('#ABCDEF');
  });
  for (const text of [
    'hl.config({general={col={active_border=os.getenv("COLOR")}}})',
    'if true then hl.config({general={col={active_border="#fff"}}}) end',
    'for i=1,3 do hl.config({general={col={active_border="#fff"}}}) end',
    'function colors() hl.config({general={col={active_border="#fff"}}}) end',
  ])
    it(`rejects computed or conditional color configuration: ${text.slice(0, 24)}`, () =>
      expect(() => parseHyprland(textFile('theme.lua', text))).toThrow());
});

describe('Labwc themerc', () => {
  it('applies wildcards in order, preserves per-button colors and split title gradients', () => {
    const theme = parseLabwc(labwc);
    expect(color(theme, 'window.active.border.color')).toBe('#80AADD');
    expect(color(theme, 'window.inactive.border.color')).toBe('#485563');
    expect(color(theme, 'window.active.button.close.unpressed.image.color')).toBe('#D86767');
    expect(theme.compositorOptions?.gradients['window.active.title.bg.color']).toMatchObject({
      split: true,
      angle: 180,
    });
    expect(
      theme.compositorOptions?.outlines?.['osd.window-switcher.preview.border.color'],
    ).toHaveLength(3);
  });
  it('inherits menu, OSD and button defaults from their native parent colors', () => {
    const theme = parseLabwc(
      textFile(
        'themerc',
        'window.active.border.color: #123456\nwindow.active.title.bg.color: #234567\nwindow.active.label.text.color: #345678\nwindow.active.button.unpressed.image.color: #456789',
      ),
    );
    expect(color(theme, 'menu.border.color')).toBe('#123456');
    expect(color(theme, 'osd.bg.color')).toBe('#234567');
    expect(color(theme, 'osd.label.text.color')).toBe('#345678');
    expect(color(theme, 'window.active.button.close.unpressed.image.color')).toBe('#456789');
  });
  it('checks title text against every gradient stop before accepting a repair', () => {
    const result = convert(
      job(
        textFile(
          'themerc',
          'window.active.title.bg: Gradient Vertical\nwindow.active.title.bg.color: #dddddd\nwindow.active.title.bg.colorTo: #ffffff\nwindow.active.label.text.color: #eeeeee',
        ),
        'labwc',
      ),
    );
    const checks = result.checks.filter(
      (check) => check.foreground === 'window.active.label.text.color',
    );
    expect(checks).toHaveLength(1);
    const proposal = suggestRepair(result, checks[0].id)!;
    expect(proposal).not.toBeNull();
    expect(
      proposal.checks
        .filter((check) => check.foreground === 'window.active.label.text.color')
        .every((check) => check.passes),
    ).toBe(true);
  });
});

describe('Niri KDL', () => {
  it('resolves native shadow opacity and tab indicator fallbacks', () => {
    const theme = parseNiri(
      textFile(
        'theme.kdl',
        'layout { focus-ring { off; active-color "#abcdef"; }; border { active-color "#123456"; }; shadow { color "#12345680"; } }',
      ),
    );
    expect(color(theme, 'layout.background-color')).toBe('#404040');
    expect(color(theme, 'layout.shadow.inactive-color')).toBe('#12345660');
    expect(color(theme, 'layout.tab-indicator.active-color')).toBe('#123456');
  });
  it('handles comments, raw strings, slash-dash nodes and properties, and byte colors', () => {
    const text =
      '/* outer /* nested */ */\nlayout {\n/- focus-ring { active-color "bad"; }\nfocus-ring { active-color 18 52 86 120; }\nbackground-color r#"#123456"#\n/- background-color "bad"\n}';
    const theme = parseNiri(textFile('theme.kdl', text));
    expect(color(theme, 'layout.focus-ring.active-color')).toBe('#12345678');
    expect(color(theme, 'layout.background-color')).toBe('#123456');
    expect(parseKdl('node a="one" /- a="two";')[0].props).toEqual({ a: 'one' });
  });
  it('preserves gradient precedence over solid colors regardless of declaration order', () => {
    for (const declarations of [
      'active-gradient from="#112233" to="#445566"; active-color "#ffffff";',
      'active-color "#ffffff"; active-gradient from="#112233" to="#445566";',
    ]) {
      const theme = parseNiri(textFile('theme.kdl', `layout { focus-ring { ${declarations} } }`));
      expect(color(theme, 'layout.focus-ring.active-color')).toBe('#112233');
    }
  });
  it('keeps window rules scoped rather than applying their colors globally', () => {
    const theme = parseNiri(
      textFile(
        'theme.kdl',
        'layout { focus-ring { active-color "#123456"; } }\nwindow-rule { match app-id="private"; focus-ring { active-color "#abcdef"; } }',
      ),
    );
    expect(color(theme, 'layout.focus-ring.active-color')).toBe('#123456');
    expect(theme.extras).toContain('window-rule');
  });
  for (const text of [
    'layout {',
    'layout { background-color "#fff"',
    'layout { background-color "#fff"; }}',
    'layout { focus-ring { active-gradient from="red" to="blue" in="invalid"; }}',
  ])
    it(`rejects malformed KDL ${text}`, () =>
      expect(() => parseNiri(textFile('theme.kdl', text))).toThrow());
});

describe('local-only includes and limits', () => {
  it('bounds expanded Lua strings before allocating an exponentially growing palette', () => {
    const input =
      'local a="12345678"\n' +
      'local a=a..a\n'.repeat(20) +
      'hl.config({misc={background_color=a}})';
    expect(() => parseHyprland(textFile('theme.lua', input))).toThrow('1 MiB');
  });
  it('ignores unrelated environment variables in legacy Hyprland commands', () => {
    const input = 'exec-once=$HOME/run-this\ngeneral:col.active_border=rgba(123456ff)';
    expect(color(parseHyprland(textFile('theme.conf', input)), 'general.col.active_border')).toBe(
      '#123456',
    );
  });

  for (const [format, rootText, parentName, parentText] of [
    ['mango', 'source=palette.conf\nrootcolor=0x112233ff', 'palette.conf', 'focuscolor=0x123456ff'],
    [
      'niri',
      'include "palette.kdl"\nlayout { background-color "#112233"; }',
      'palette.kdl',
      'layout { focus-ring { active-color "#123456"; } }',
    ],
    [
      'hyprland',
      'require("palette")\nhl.config({misc={background_color="#112233"}})',
      'palette.lua',
      'hl.config({general={col={active_border="#123456"}}})',
    ],
  ] as const)
    it(`resolves ${format} includes only from supplied files and rejects missing or cyclic references`, () => {
      const root = textFile(
          `root.${format === 'niri' ? 'kdl' : format === 'hyprland' ? 'lua' : 'conf'}`,
          rootText,
        ),
        parent = textFile(parentName, parentText);
      expect(() => parseNative(format, root)).toThrow('Add the referenced theme');
      expect(parseNative(format, root, [root, parent]).inherits).toBeTruthy();
      const cycle = textFile(parentName, rootText);
      expect(() => parseNative(format, root, [root, cycle])).toThrow('cycle');
    });
  it('rejects ambiguous include filenames and variable include patterns', () => {
    const root = textFile('root.conf', 'source=colors.conf\nrootcolor=0x112233ff');
    expect(() =>
      parseMango(root, [
        root,
        textFile('colors.conf', 'focuscolor=0x123456ff', 'a'),
        textFile('colors.conf', 'focuscolor=0x123456ff', 'b'),
      ]),
    ).toThrow('More than one');
    expect(() => parseMango(textFile('theme.conf', 'source=*.conf\nrootcolor=0x112233ff'))).toThrow(
      'patterns',
    );
  });
  it('bounds KDL and Lua nesting and leaves input commands out of exports', () => {
    expect(() => parseKdl('a {'.repeat(34) + '}'.repeat(34))).toThrow('32 levels');
    expect(() =>
      parseHyprland(
        textFile('theme.lua', 'hl.config(' + '{a='.repeat(34) + '1' + '}'.repeat(34) + ')'),
      ),
    ).toThrow('32 levels');
    const result = convert(
      job(textFile('theme.conf', 'focuscolor=0x123456ff\nexec-once=anything'), 'mango'),
    );
    expect(result.text).not.toContain('anything');
  });
});
