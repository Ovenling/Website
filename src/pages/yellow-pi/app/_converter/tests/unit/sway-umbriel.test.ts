import { describe, expect, it } from 'vitest';
import { parseSway, swayColor } from '../../src/adapters/sway';
import { parseUmbriel } from '../../src/adapters/umbriel';
import { convert } from '../../src/core/engine';
import { decode, detect, textFile } from '../../src/core/input';
import { rgbaHex } from '../../src/core/compositor-profile';
import { suggestRepair } from '../../src/core/repair';
import { type Format, type InputFile, type NativeTheme } from '../../src/core/types';
import { sway, scroll, umbriel } from '../fixtures/compositors';
import { butterlight } from '../fixtures/themes';
const color = (theme: NativeTheme, key: string) => rgbaHex(theme.colors[key].color);
const convertFile = (
  file: InputFile,
  target: Format,
  source: Format | 'auto' = 'auto',
  overrides: Record<string, string> = {},
) =>
  convert({
    files: [file],
    rootId: file.id,
    options: { source, target, overrides, selection: 'row', replaceParent: false },
  });

describe('Sway and Scroll palettes', () => {
  it('requires source selection for shared syntax and distinguishes Scroll-only settings', () => {
    expect(detect('client.focused #112233 #223344 #ffffff').formats).toEqual(['sway', 'scroll']);
    expect(detect('client.selected #112233 #223344 #ffffff').formats).toEqual(['scroll']);
    expect(() =>
      convertFile(textFile('config', 'client.focused #112233 #223344 #ffffff'), 'kde'),
    ).toThrow('Choose its source format');
    expect(
      convertFile(textFile('config', 'client.focused #112233 #223344 #ffffff'), 'kde', 'sway')
        .source.format,
    ).toBe('sway');
  });
  it('matches native optional tuple defaults and focused-tab inheritance', () => {
    const theme = parseSway(
      textFile(
        'config',
        'client.focused #112233 #223344 #ffffff\nclient.focused_inactive #123456 #234567 #abcdef',
      ),
    );
    expect(color(theme, 'client.focused.child_border')).toBe('#223344');
    expect(color(theme, 'client.focused.indicator')).toBe('#2E9EF4');
    expect(color(theme, 'client.focused_tab_title.background')).toBe('#234567');
    expect(color(theme, 'client.focused_tab_title.text')).toBe('#ABCDEF');
    const replaced = parseSway(
      textFile(
        'config',
        'client.focused #112233 #223344 #ffffff #123456 #abcdef\nclient.focused #556677 #667788 #eeeeee',
      ),
    );
    expect(color(replaced, 'client.focused.child_border')).toBe('#667788');
    expect(color(replaced, 'client.focused.indicator')).toBe('#2E9EF4');
  });
  it('does not invent ignored client colors', () => {
    const theme = parseSway(
      textFile(
        'config',
        'client.background #ff0000\nclient.placeholder #fff\nclient.focused_tab_title #112233 #223344 #ffffff #000000 #ffffff',
      ),
    );
    expect(theme.colors['client.background']).toBeUndefined();
    expect(theme.colors['client.focused_tab_title.indicator']).toBeUndefined();
    expect(color(theme, 'client.focused_tab_title.border')).toBe('#112233');
  });
  it('resolves local includes in order, shares variables, and lets later settings win', () => {
    const root = textFile(
      'config',
      'set $palette "colors.conf"\ninclude $palette\nclient.focused $blue $blue #ffffff\ninclude final.conf',
    );
    const base = textFile(
      'colors.conf',
      'set $blue #123456\nclient.unfocused #111111 #222222 #eeeeee',
    );
    const final = textFile('final.conf', 'client.unfocused #333333 #444444 #ffffff');
    const theme = parseSway(root, 'sway', [root, base, final]);
    expect(color(theme, 'client.focused.border')).toBe('#123456');
    expect(color(theme, 'client.unfocused.background')).toBe('#444444');
    expect(theme.colors['client.focused.border'].sourcePaths).toEqual([
      'config:client.focused.border',
    ]);
    expect(theme.inherits).toBe('colors.conf');
    expect(() => parseSway(root)).toThrow('Add the referenced theme');
    const loop = textFile('colors.conf', 'include config');
    expect(() => parseSway(root, 'sway', [root, loop])).toThrow('cycle');
  });
  it('supports multiline colors and skips shell commands, bindings, and rules', () => {
    const file = textFile(
      'config',
      `exec echo hi; client.focused #ff0000 #ff0000 #ffffff
set $unused $HOME
bindsym $mod+x exec echo { ; client.urgent #ffffff #ffffff #ffffff
mode "test" {
  bindsym x exec client.unfocused #ff0000 #ff0000 #ff0000
}
for_window [app_id="app"] client.focused #000000 #000000 #000000
client.focused #112233 \\
 #223344 \\
 #eeeeee
`,
    );
    const theme = parseSway(file);
    expect(color(theme, 'client.focused.border')).toBe('#112233');
    expect(color(theme, 'client.unfocused.background')).toBe('#222222');
    expect(convertFile(file, 'sway', 'sway').text).not.toMatch(/exec|bindsym|for_window|\$HOME/);
  });
  it('preserves multiple named bar palettes, their fallbacks, and output backgrounds', () => {
    const file = textFile(
      'config',
      `bar { id primary
 colors { background #102030; statusline #d0e0f0; urgent_workspace #ab0000 #cd0000 #ffffff; }
}
bar secondary { colors { background #eeeeee; statusline #222222; } }
output * bg #111111 solid_color
output "Wide Display" { background #223344 solid_color; scale 2; }
`,
    );
    const theme = parseSway(file);
    expect(color(theme, 'bar.0.colors.focused_background')).toBe('#102030');
    expect(color(theme, 'bar.0.colors.binding_mode.background')).toBe('#CD0000');
    expect(color(theme, 'bar.1.colors.statusline')).toBe('#222222');
    expect(color(theme, 'output.0.background')).toBe('#223344');
    const result = convertFile(file, 'scroll', 'sway');
    const roundtrip = parseSway(textFile(result.filename, result.text), 'scroll');
    expect(roundtrip.compositorOptions?.sway).toEqual(theme.compositorOptions?.sway);
    for (const key of Object.keys(theme.colors))
      expect(color(roundtrip, key), key).toBe(color(theme, key));
    expect(result.text).toContain('bar "primary" colors {');
    expect(result.text).not.toContain('scale');
  });
  it('does not add native bars when converting another format', () => {
    expect(convertFile(butterlight, 'sway').text).not.toMatch(/^bar\s/m);
  });
  it('retains all shared Sway/Scroll states instead of collapsing them by role', () => {
    const original = parseSway(sway);
    const converted = convertFile(sway, 'scroll');
    for (const [key, value] of Object.entries(original.colors))
      expect(rgbaHex(converted.fields.find((field) => field.key === key)!.color), key).toBe(
        rgbaHex(value.color),
      );
  });
  it('recognizes pinned, selected, sticky, labels, and decoration alpha', () => {
    const theme = parseSway(scroll, 'scroll');
    expect(color(theme, 'client.pinned.background')).toBe('#24313F');
    expect(color(theme, 'client.sticky.child_border')).toBe('#BEEEEF');
    expect(color(theme, 'default_decoration.shadow_color')).toBe('#00000070');
    expect(color(theme, 'default_decoration.dim_color')).toBe('#00000040');
    expect(color(theme, 'jump_labels_background')).toBe('#18212BE0');
    expect(convertFile(scroll, 'scroll').text).not.toMatch(/shadow true|dim true/);
  });
  it.each(['#123', '#11223344', 'red'])('rejects unsupported desktop color %s', (literal) => {
    expect(() =>
      parseSway(textFile('config', `output * background ${literal} solid_color`)),
    ).toThrow();
    expect(() => swayColor(literal, 'output.*.background')).toThrow();
  });
  it.each([
    ['client.focused #112233 #223344', 'needs border'],
    ['client.focused rgb(1,2,3) #223344 #ffffff', '#RRGGBB'],
    ['include *.conf\nclient.focused #112233 #223344 #ffffff', 'patterns'],
    ['set $a $b\nset $b $a\nclient.focused $a #223344 #ffffff', 'cycle'],
    ['client.focused $missing #223344 #ffffff', 'Define $missing'],
    ['a {'.repeat(34) + '}'.repeat(34), '32 levels'],
    ['client.focused #112233 #223344 #ffffff\n'.repeat(10001), '10,000'],
  ])('bounds and validates config: %s', (input, message) => {
    expect(() => parseSway(textFile('config', input))).toThrow(message);
  });
  it('bounds expanded variable size before allocating an oversized value', () => {
    const input =
      'set $a #123456\n' +
      Array.from(
        { length: 22 },
        (_, i) => `set $v${i} ${i ? `$v${i - 1} $v${i - 1}` : '$a $a'}`,
      ).join('\n') +
      '\nclient.focused $v21 #223344 #ffffff';
    expect(() => parseSway(textFile('config', input))).toThrow('1 MiB');
  });
});

describe('Umbriel palette', () => {
  it('maps the overview tint from the source background with native transparency', () => {
    const result = convertFile(sway, 'umbriel');
    expect(
      rgbaHex(
        result.fields.find((field) => field.key === 'colors.overview.background_tint')!.color,
      ),
    ).toBe('#18212B30');
  });
  it('detects the semantic palette without mistaking it for WezTerm', () => {
    expect(detect(decode(umbriel)).formats).toEqual(['umbriel']);
    expect(detect('[colors]\nbackground="#111111"\ntext_primary="#eeeeee"').formats).toEqual([
      'umbriel',
    ]);
    expect(detect('[colors]\nbackground="#111111"').formats).toEqual(['wezterm', 'umbriel']);
  });
  it('loads native defaults and keeps all eighteen palette roles', () => {
    const theme = parseUmbriel(textFile('config.toml', '[colors]\nbackground="#102030"'));
    expect(Object.keys(theme.colors)).toHaveLength(18);
    expect(color(theme, 'colors.border.focused')).toBe('#7AA3FF');
    expect(color(theme, 'colors.overview.background_tint')).toBe('#10101430');
    expect(theme.name).toBe('config');
  });
  it('merges required includes, optional includes, then local keys regardless of section order', () => {
    const root = textFile(
      'config.toml',
      '[colors]\nbackground="#010203"\n[include]\nfiles=["base.toml"]\n[include.optional]\nfiles=["missing.toml", "extra.toml"]',
    );
    const base = textFile(
      'base.toml',
      '[colors]\nbackground="#102030"\ntext_primary="#eeeeee"\n[colors.border]\nfocused="#123456"',
    );
    const extra = textFile(
      'extra.toml',
      '[colors]\ntext_primary="#abcdef"\n[colors.border]\nunfocused="#654321"',
    );
    const theme = parseUmbriel(root, [root, base, extra]);
    expect(color(theme, 'colors.background')).toBe('#010203');
    expect(color(theme, 'colors.text_primary')).toBe('#ABCDEF');
    expect(color(theme, 'colors.border.focused')).toBe('#123456');
    expect(color(theme, 'colors.border.unfocused')).toBe('#654321');
    expect(theme.colors['colors.text_primary'].sourcePaths).toEqual([
      'extra.toml:colors.text_primary',
    ]);
    expect(() => parseUmbriel(root)).toThrow('Add the referenced theme');
    expect(() =>
      parseUmbriel(root, [root, textFile('base.toml', '[include]\nfiles=["config.toml"]')]),
    ).toThrow('cycle');
  });
  it('does not export includes, startup commands, window rules, or effect geometry', () => {
    const full = textFile(
      'config.toml',
      decode(umbriel) +
        '\n[general]\nautostart=["anything"]\n[appearance]\ncorner_radius=20\n[[window_rule]]\napp_id="app"\nopacity=0.5',
    );
    const result = convertFile(full, 'umbriel');
    expect(result.text).not.toMatch(/autostart|anything|window_rule|corner_radius/);
  });
  it.each([
    '[colors]\nbackground=123',
    '[colors]\nshadow="red"',
    '[colors]\ntext_primary="#abc"',
    '[colors]\nborder=[]',
    '[include]\nfiles="base.toml"',
  ])('rejects invalid native palette declarations', (input) => {
    expect(() => parseUmbriel(textFile('config.toml', input))).toThrow();
  });
  it('repairs a failed panel text pair and includes it in the exported palette', () => {
    const file = textFile('config.toml', '[colors]\nbackground="#ffffff"\ntext_primary="#eeeeee"');
    const base = convertFile(file, 'umbriel');
    const check = base.checks.find((check) => check.foreground === 'colors.text_primary')!;
    const repair = suggestRepair(base, check.id)!;
    expect(repair).toBeTruthy();
    const fixed = convertFile(
      file,
      'umbriel',
      'umbriel',
      Object.fromEntries(repair.changes.map((change) => [change.key, rgbaHex(change.after)])),
    );
    expect(fixed.checks.find((check) => check.foreground === 'colors.text_primary')!.passes).toBe(
      true,
    );
    expect(
      parseUmbriel(textFile(fixed.filename, fixed.text)).colors['colors.text_primary'].color,
    ).toEqual(fixed.fields.find((field) => field.key === 'colors.text_primary')!.color);
  });
});
