import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { parseBlender } from '../../src/adapters/blender';
import { nativeColorText, parseColorEdit, parseNative } from '../../src/adapters/registry';
import {
  BLENDER_KEYS,
  BLENDER_SCHEMA,
  blenderColor,
  blenderColorText,
} from '../../src/core/blender-profile';
import { rgba, sameColor, toHex } from '../../src/core/color';
import { convert } from '../../src/core/engine';
import { decode, detect, textFile } from '../../src/core/input';
import { suggestRepair } from '../../src/core/repair';
import { FORMATS, type Format, type InputFile, type Job } from '../../src/core/types';
import { butterlight, midnight } from '../fixtures/themes';
import { compositorFixtures } from '../fixtures/compositors';
import { cava, emacs, foot } from '../fixtures/extended';

const xml = readFileSync(new URL('../fixtures/Blender.xml', import.meta.url), 'utf8');
const fixture = textFile('Harbor.xml', xml);
const job = (
  file = fixture,
  target: Format = 'blender',
  overrides: Record<string, string> = {},
): Job => ({
  files: [file],
  rootId: file.id,
  options: { source: 'auto', target, overrides, selection: 'row', replaceParent: false },
});
const hex = (theme: ReturnType<typeof parseBlender>, key: string) =>
  blenderColorText(key, theme.colors[key].color);

describe('Blender XML themes', () => {
  it('detects and imports a native theme with separate RGB, RGBA and gradient roles', () => {
    expect(detect(xml).formats).toEqual(['blender']);
    const theme = parseBlender(fixture);
    expect(Object.keys(theme.colors)).toHaveLength(648);
    expect(theme.variant).toBe('dark');
    expect(theme.name).toBe('Harbor');
    expect(theme.inherits).toBeUndefined();
    expect(hex(theme, 'view_3d.grid')).toBe('#62758880');
    expect(hex(theme, 'properties.space.back')).toBe('#24313F');
    expect(hex(theme, 'outliner.active')).toBe('#80AADD');
    expect(theme.colors['outliner.active'].sourcePaths).toEqual(['Harbor.xml:outliner.active']);
    expect(theme.blenderOptions?.settings['view_3d.space.gradients.background_type']).toBe(
      'LINEAR',
    );
    expect(theme.colors['node_editor.grid'].origin).toBe('inherited');
    expect(hex(theme, 'node_editor.grid')).toBe('#303030');
  });
  it('accepts numeric components and Blender’s RGB/RGBA array-size compatibility', () => {
    expect(blenderColor('view_3d.grid', '#123456').a).toBe(128 / 255);
    expect(blenderColor('view_3d.grid', '0.25 0.5 1 0.75')).toEqual(rgba(0.25, 0.5, 1, 0.75));
    expect(blenderColor('properties.space.back', '#12345678').a).toBe(1);
    expect(blenderColor('properties.space.back', '1e-1 0.5 1')).toEqual(rgba(0.1, 0.5, 1));
    expect(nativeColorText('blender', 'view_3d.grid', { color: rgba(1, 0, 0, 0.5) })).toBe(
      '#FF000080',
    );
    expect(parseColorEdit('blender', 'view_3d.grid', '#123456').color.a).toBe(1);
    expect(() => parseColorEdit('blender', 'properties.space.back', '#12345678')).toThrow('alpha');
  });
  it('handles XML comments, predefined/numeric entities, CRLF, UTF-8 and single quotes', () => {
    const input = xml
      .replaceAll('"', "'")
      .replace("grid='#62758880'", "grid='&#35;62758880'")
      .replace(
        '<Theme>',
        '<!-- ordinary & inert --><Theme name="A &amp; B &lt; C &quot;quoted&quot;">',
      );
    const theme = parseBlender(textFile('café.xml', '\uFEFF' + input.replaceAll('\n', '\r\n')));
    expect(hex(theme, 'view_3d.grid')).toBe('#62758880');
    expect(theme.name).toBe('café');
  });
  it('preserves ordered bone, collection and strip colors through re-export', () => {
    const bones = Array.from(
      { length: 20 },
      (_, i) => `<ThemeBoneColorSet normal="#${i.toString(16).padStart(2, '0')}2244"/>`,
    ).join('');
    const source = textFile(
      'bones.xml',
      `<bpy><Theme><bone_color_sets>${bones}</bone_color_sets></Theme></bpy>`,
    );
    const result = convert(job(source)),
      parsed = parseBlender(textFile(result.filename, result.text));
    expect(hex(parsed, 'bone_color_sets.19.normal')).toBe('#132244');
    expect(hex(parsed, 'bone_color_sets.0.normal')).toBe('#002244');
    expect(result.text.match(/<ThemeBoneColorSet\s/g)).toHaveLength(20);
    expect(result.text.match(/<ThemeCollectionColor\s/g)).toHaveLength(8);
    expect(result.text.match(/<ThemeStripColor\s/g)).toHaveLength(9);
  });
  it('writes the required ThemeStyle node without copying typography or non-theme data', () => {
    const source = textFile(
      'data.xml',
      xml
        .replace(
          '<Theme>',
          '<Theme filepath="/private/theme" name="old"><preferences><Unknown run="malicious"/></preferences><unknown><Execute/></unknown>',
        )
        .replace(
          '<preferences><Unknown run="malicious"/></preferences>',
          '<unrelated><Unknown run="malicious"/></unrelated>',
        ),
    );
    const j = job(source);
    j.options.name = 'A -- B > C & D -';
    const result = convert(j);
    expect(result.text).toContain('<ThemeStyle/>');
    expect(result.text).not.toMatch(/points=|filepath=|malicious|<Execute|name="old"/);
    expect(parseBlender(textFile(result.filename, result.text)).colors).toBeDefined();
    expect(result.filename).toMatch(/-blender\.xml$/);
  });
  it('preserves supported widget appearance settings on re-export', () => {
    const source = textFile(
      'shaded.xml',
      xml.replace(
        'inner="#24313FFF"',
        'show_shaded="TRUE" shadetop="18" shadedown="-7" roundness="0.7" inner="#24313FFF"',
      ),
    );
    const result = convert(job(source));
    expect(result.blenderOptions?.settings['user_interface.wcol_regular.show_shaded']).toBe(true);
    expect(result.text).toContain('shadetop="18"');
    expect(parseBlender(textFile(result.filename, result.text)).blenderOptions).toEqual(
      result.blenderOptions,
    );
  });
  it.each([
    '<bpy><Theme></bpy>',
    '<bpy><Theme/></bpy><bpy/>',
    '<Theme/>',
    '<bpy><Theme/><Theme/></bpy>',
    '<bpy><Theme>text</Theme></bpy>',
    '<bpy><Theme x="1" x="2"/></bpy>',
    '<bpy><Theme x="1"y="2"/></bpy>',
    '<bpy><Theme x="&custom;"/></bpy>',
    '<bpy><Theme x="&#xD800;"/></bpy>',
    '<!DOCTYPE bpy SYSTEM "https://example.com/theme.dtd"><bpy><Theme/></bpy>',
    '<!DOCTYPE bpy [<!ENTITY local SYSTEM "file:///etc/passwd">]><bpy><Theme x="&local;"/></bpy>',
    '<?run program?><bpy><Theme/></bpy>',
    '<bpy><Theme x="<"/></bpy>',
    '<bpy><Theme><bone_color_sets><ThemeBoneColorSet/></bone_color_sets></Theme></bpy>',
    '<bpy><Theme><view_3d><ThemeProperties/></view_3d></Theme></bpy>',
    '<bpy><Theme><view_3d/><view_3d/></Theme></bpy>',
    '<bpy><Theme><user_interface><ThemeUserInterface axis_x="#gg2233"/></user_interface></Theme></bpy>',
    xml.replace('background_type="LINEAR"', 'background_type="EXECUTE"'),
    xml.replace('<ThemeWidgetColors inner=', '<ThemeWidgetColors shadetop="101" inner='),
    xml.replace('<ThemeWidgetColors inner=', '<ThemeWidgetColors show_shaded="yes" inner='),
  ])('rejects malformed or unsafe theme XML: %s', (input) => {
    expect(() => parseBlender(textFile('bad.xml', input))).toThrow();
  });
  it('bounds XML nesting and declarations even in unrecognized sections', () => {
    expect(() =>
      parseBlender(
        textFile(
          'deep.xml',
          '<bpy><Theme>' + '<x>'.repeat(32) + '</x>'.repeat(32) + '</Theme></bpy>',
        ),
      ),
    ).toThrow('deeply');
    expect(() =>
      parseBlender(textFile('wide.xml', '<bpy><Theme>' + '<x/>'.repeat(10_000) + '</Theme></bpy>')),
    ).toThrow('10,000');
  });
  it('keeps unknown prototype-like names inert and never changes built-in defaults', () => {
    const file = textFile(
      'safe.xml',
      '<bpy><Theme __proto__="text"><constructor><Theme/></constructor><__proto__><Theme/></__proto__></Theme></bpy>',
    );
    const before = JSON.stringify(BLENDER_SCHEMA);
    const theme = parseBlender(file);
    theme.colors['properties.space.back'].color.r = 0.9;
    theme.blenderOptions!.settings['view_3d.space.gradients.background_type'] = 'RADIAL';
    expect(JSON.stringify(BLENDER_SCHEMA)).toBe(before);
    expect(hex(parseBlender(file), 'properties.space.back')).toBe('#303030');
    expect(({} as Record<string, unknown>).polluted).toBeUndefined();
  });
  it('attaches the source path and line to an invalid color', () => {
    expect(() =>
      parseBlender(
        textFile(
          'bad.xml',
          '<bpy>\n<Theme><user_interface><ThemeUserInterface axis_x="bad"/></user_interface></Theme></bpy>',
        ),
      ),
    ).toThrow(
      expect.objectContaining({
        diagnostic: expect.objectContaining({
          file: 'bad.xml',
          line: 2,
          nativePath: 'user_interface.axis_x',
        }),
      }),
    );
  });
});

describe('Blender conversion and editing', () => {
  const file = (name: string) =>
    textFile(name, readFileSync(new URL('../fixtures/' + name, import.meta.url), 'utf8'));
  const sources: Record<Format, InputFile> = {
    heroic: file('Heroic.css'),
    prism: file('Prism.json'),
    gimp: file('Gimp.css'),
    inkscape: file('Inkscape.css'),
    driftwm: file('Driftwm.toml'),
    walker: file('Walker.css'),
    'ytm-player': file('YtmPlayer.toml'),
    'antigravity-ide': file('AntigravityIDE.json'),
    vscode: file('AntigravityIDE.json'),
    zed: file('Zed.json'),
    neovim: file('Neovim.lua'),
    brave: file('Brave.json'),
    'brave-origin': file('Brave.json'),
    bat: file('Bat.tmTheme'),
    fzf: file('Fzf.conf'),
    fuzzel: file('Fuzzel.ini'),
    glow: file('Glow.json'),
    herdr: file('Herdr.toml'),
    halloy: file('Halloy.toml'),
    konsole: file('Konsole.colorscheme'),
    nchat: file('Nchat.conf'),
    'pi-agent': file('PiAgent.json'),
    rio: file('Rio.toml'),
    rofi: file('Rofi.rasi'),
    fastfetch: file('Fastfetch.jsonc'),
    lazygit: file('Lazygit.yml'),
    tmux: file('Tmux.conf'),
    yazi: file('Yazi.toml'),
    codex: file('Codex.tmTheme'),
    'claude-code': file('ClaudeCode.json'),
    blender: fixture,
    kde: butterlight,
    vicinae: midnight,
    btop: file('terminal.theme'),
    alacritty: file('terminal.toml'),
    cava,
    foot,
    emacs,
    qt: file('Qt.conf'),
    gtk3: file('gtk3.css'),
    gtk4: file('gtk4.css'),
    ghostty: file('Ghostty.conf'),
    kitty: file('Kitty.conf'),
    wezterm: file('Wezterm.toml'),
    starship: file('Starship.toml'),
    helix: file('Helix.toml'),
    ...compositorFixtures,
  };
  for (const format of FORMATS) {
    it(`${format} → Blender preserves input and verifies every output color`, () => {
      const input = sources[format],
        bytes = decode(input),
        result = convert(job(input));
      expect(result.fields).toHaveLength(BLENDER_KEYS.length);
      expect(detect(result.text).formats).toEqual(['blender']);
      const parsed = parseBlender(textFile(result.filename, result.text));
      for (const field of result.fields)
        expect(sameColor(field.color, parsed.colors[field.key].color), field.key).toBe(true);
      expect(decode(input)).toBe(bytes);
      expect(result.text).toBe(convert(job(input)).text);
    });
    it(`Blender → ${format} produces a verified native file`, () => {
      const result = convert(job(fixture, format)),
        parsed = parseNative(format, textFile(result.filename, result.text));
      expect(detect(result.text).formats).toContain(
        format === 'antigravity-ide'
          ? 'vscode'
          : format === 'brave-origin'
            ? 'brave'
            : format === 'codex'
              ? 'bat'
              : format,
      );
      for (const field of result.fields)
        expect(toHex(parsed.colors[field.key].color), field.key).toBe(toHex(field.color));
    });
  }
  it('maps separate window, button, entry and selection roles from Qt into Blender', () => {
    const result = convert(job(sources.qt)),
      values = Object.fromEntries(result.fields.map((f) => [f.key, toHex(f.color)]));
    expect(values['properties.space.back']).toBe('#F1F5F9');
    expect(values['outliner.space.back']).toBe('#FFFFFF');
    expect(values['outliner.active']).toBe('#2D70B3');
    expect(values['outliner.space.text_hi']).toBe('#FFFFFF');
    expect(result.fields.find((f) => f.key === 'outliner.active')?.sourcePaths).toEqual([
      'Qt.conf:ColorScheme.active_colors[12]',
    ]);
  });
  it('retains transparent overlays while mapping a foreign palette', () => {
    const result = convert(job(midnight)),
      values = Object.fromEntries(result.fields.map((f) => [f.key, f.color]));
    expect(values['user_interface.wcol_pulldown.inner'].a).toBe(0);
    expect(values['view_3d.grid'].a).toBe(128 / 255);
    expect(values['properties.space.back'].a).toBe(1);
  });
  it('maps Blender GUI surfaces and selection separately from its axis colors', () => {
    const value = (format: Format, key: string) =>
      toHex(convert(job(fixture, format)).fields.find((f) => f.key === key)!.color);
    expect(value('qt', 'Active.Window')).toBe('#24313F');
    expect(value('qt', 'Active.Base')).toBe('#18212B');
    expect(value('qt', 'Active.Accent')).toBe('#80AADD');
    expect(value('vicinae', 'core.background')).toBe('#24313F');
    expect(value('vicinae', 'input.background')).toBe('#18212B');
    expect(value('vicinae', 'list.item.selection.background')).toBe('#80AADD');
    expect(value('vicinae', 'list.item.selection.foreground')).toBe('#18212B');
    expect(value('gtk3', 'theme_base_color')).toBe('#18212B');
    const source = textFile(
      'distinct.xml',
      xml.replace('inner_sel="#80AADDFF"', 'inner_sel="#AA6688FF"'),
    );
    const mapped = convert(job(source, 'qt'));
    expect(toHex(mapped.fields.find((f) => f.key === 'Active.Accent')!.color)).toBe('#AA6688');
    expect(toHex(mapped.fields.find((f) => f.key === 'Active.Highlight')!.color)).toBe('#80AADD');
  });
  it('edits one color, preserves the original, and restores it by removing the override', () => {
    const result = convert(job(fixture, 'blender', { 'view_3d.grid': '#12345678' }));
    const field = result.fields.find((f) => f.key === 'view_3d.grid')!;
    expect(blenderColorText(field.key, field.color)).toBe('#12345678');
    expect(blenderColorText(field.key, field.original)).toBe('#62758880');
    expect(field.treatment).toBe('adjusted');
    expect(convert(job()).fields.every((f) => f.treatment !== 'adjusted')).toBe(true);
  });
  it('repairs selected-row text only, leaving the selected background and unrelated text intact', () => {
    const result = convert(job(fixture, 'blender', { 'outliner.space.text_hi': '#80AADD' }));
    const check = result.checks.find((c) => c.label === 'Selected object text')!;
    expect(check.passes).toBe(false);
    const repair = suggestRepair(result, check.id)!;
    expect(repair.changes.map((c) => c.key)).toEqual(['outliner.space.text_hi']);
    const repaired = convert(
      job(
        fixture,
        'blender',
        Object.fromEntries(repair.changes.map((c) => [c.key, blenderColorText(c.key, c.after)])),
      ),
    );
    expect(repaired.checks.find((c) => c.id === check.id)?.passes).toBe(true);
    expect(toHex(repaired.fields.find((f) => f.key === 'outliner.active')!.color)).toBe('#80AADD');
  });
  it('checks both viewport gradient endpoints and omits the inactive endpoint for solid themes', () => {
    const overrides = { 'view_3d.space.gradients.gradient': '#E4EAF0' };
    const result = convert(job(fixture, 'blender', overrides));
    expect(result.checks.find((c) => c.label === 'Viewport text')?.passes).toBe(true);
    expect(result.checks.find((c) => c.label === 'Viewport text over lower gradient')?.passes).toBe(
      false,
    );
    const solid = textFile(
      'solid.xml',
      xml.replace('background_type="LINEAR"', 'background_type="SINGLE_COLOR"'),
    );
    expect(
      convert(job(solid, 'blender', overrides)).checks.some(
        (c) => c.background === 'view_3d.space.gradients.gradient',
      ),
    ).toBe(false);
  });
});
