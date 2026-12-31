import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { parseApplication } from '../../src/adapters/application-themes';
import {
  APPLICATION_FORMATS,
  APPLICATION_KEYS,
  type ApplicationFormat,
} from '../../src/core/application-profile';
import { convert } from '../../src/core/engine';
import { detect, textFile } from '../../src/core/input';
import { sameColor, toHex } from '../../src/core/color';
import type { InputFile, Job } from '../../src/core/types';
import { butterlight } from '../fixtures/themes';

const names: Record<ApplicationFormat, string> = {
  driftwm: 'Driftwm.toml',
  walker: 'Walker.css',
  'ytm-player': 'YtmPlayer.toml',
  glow: 'Glow.json',
  herdr: 'Herdr.toml',
  halloy: 'Halloy.toml',
  konsole: 'Konsole.colorscheme',
  nchat: 'Nchat.conf',
  'pi-agent': 'PiAgent.json',
  rio: 'Rio.toml',
  rofi: 'Rofi.rasi',
};
const fixture = (format: ApplicationFormat): InputFile =>
  textFile(
    names[format],
    readFileSync(new URL('../fixtures/' + names[format], import.meta.url), 'utf8'),
  );
const job = (format: ApplicationFormat, overrides: Record<string, string> = {}): Job => {
  const input = fixture(format);
  return {
    files: [input],
    rootId: input.id,
    options: { source: format, target: format, overrides, selection: 'row', replaceParent: false },
  };
};

describe('application theme adapters', () => {
  const conversion = (format: ApplicationFormat, text: string) => {
    const file = textFile(names[format], text);
    return convert({ ...job(format), files: [file], rootId: file.id });
  };

  it('gives Glow semantic accents and emits valid Glamour style shapes', () => {
    const result = convert({
      files: [butterlight],
      rootId: butterlight.id,
      options: { ...job('glow').options, source: 'kde' },
    });
    const style = JSON.parse(result.text);
    expect(style.h2.color).not.toBe(style.document.color);
    expect(style.link.color).not.toBe(style.document.color);
    expect(style.code.color).not.toBe(style.document.color);
    expect(style.h1.background_color).not.toBe(style.h1.color);
    expect(style.hr.color).toMatch(/^#/);
    expect(style.task.color).toMatch(/^#/);
    expect(style.table.color).toMatch(/^#/);
    expect(style.table.center_separator).toBeUndefined();
    expect(style.horizontal_rule).toBeUndefined();
    expect(style.strong.bold).toBe(true);
    expect(style.task.ticked).toBe('[✓] ');
    expect(result.checks.every((check) => check.passes === true)).toBe(true);
  });

  it('retains imported Glow formatting while editing its colors', () => {
    const result = conversion(
      'glow',
      JSON.stringify({
        document: { color: '#eeeeee', margin: 4 },
        h1: { color: '#112233', bold: false, prefix: 'Title: ' },
        table: { color: '#ffffff', center_separator: '|' },
      }),
    );
    expect(JSON.parse(result.text).h1).toMatchObject({ bold: false, prefix: 'Title: ' });
    expect(JSON.parse(result.text).table.center_separator).toBe('|');
  });

  it('retains Herdr reset aliases and supports distinct active and selected rows', () => {
    const result = conversion(
      'herdr',
      '[theme.custom]\npanel_bg="reset"\nsidebar_bg="default"\nactive_row_bg="#223344"\nselection_bg="#334455"',
    );
    expect(result.text).toContain('panel_bg = "reset"');
    expect(result.text).toContain('sidebar_bg = "reset"');
    expect(result.fields.find((f) => f.key === 'active_row_bg')?.color).toEqual(
      expect.objectContaining({ a: 1 }),
    );
    expect(result.fields.find((f) => f.key === 'panel_bg')?.nativeLiteral).toBe('reset');
    expect(
      result.checks
        .filter((check) => ['Main text', 'Secondary text', 'Active tab'].includes(check.label))
        .every((check) => check.ratio === null),
    ).toBe(true);
  });

  it('uses readable Herdr surfaces with vivid light and dark source selections', () => {
    for (const light of [true, false]) {
      const file = textFile(
        'vivid.conf',
        `background=${light ? '#ffffff' : '#101820'}\nforeground=${light ? '#000000' : '#eeeeee'}\npalette=2=#00ff80\npalette=4=#334fff\nselection-background=#334fff\nselection-foreground=#ffffff`,
      );
      const result = convert({
        files: [file],
        rootId: file.id,
        options: { ...job('herdr').options, source: 'ghostty' },
      });
      expect(result.checks.every((check) => check.passes === true)).toBe(true);
      expect(toHex(result.fields.find((field) => field.key === 'active_row_bg')!.color)).not.toBe(
        '#334FFF',
      );
      const imported = conversion('herdr', result.text);
      for (const field of result.fields)
        expect(imported.fields.find((other) => other.key === field.key)!.color).toEqual(
          field.color,
        );
    }
    const imported = conversion(
      'herdr',
      '[theme.custom]\ntext="#000000"\nactive_row_bg="#334fff"\ngreen="#00ff80"',
    );
    expect(toHex(imported.fields.find((field) => field.key === 'active_row_bg')!.color)).toBe(
      '#334FFF',
    );
    expect(toHex(imported.fields.find((field) => field.key === 'green')!.color)).toBe('#00FF80');
  });

  it('preserves Halloy alpha and text styles and uses transparent missing UI colors', () => {
    const result = conversion(
      'halloy',
      '[general]\nbackground="#11223380"\n[text]\nprimary={color="#aabbcc",font_style="italic-bold"}\n[buffer.server_messages]\ndefault="#445566"',
    );
    expect(result.text).toContain('background = "#11223380"');
    expect(result.text).toContain('font_style = "italic-bold"');
    expect(result.fields.find((f) => f.key === 'buffer.background')?.color.a).toBe(0);
    expect(toHex(result.fields.find((f) => f.key === 'buffer.server_messages.join')!.color)).toBe(
      '#445566',
    );
  });

  it('inherits absent Konsole intensity colors from the normal entry', () => {
    const parsed = parseApplication(
      'konsole',
      textFile('test.colorscheme', '[Color2]\nColor=10,20,30\n[Foreground]\nColor=200,210,220'),
    );
    for (const suffix of ['Faint', 'Intense']) {
      expect(parsed.colors[`Color2${suffix}`].color).toEqual(parsed.colors.Color2.color);
      expect(parsed.colors[`Foreground${suffix}`].color).toEqual(parsed.colors.Foreground.color);
    }
  });

  it('accepts nchat indices, inherits default pairs, and retains reverse attributes', () => {
    const result = conversion(
      'nchat',
      'default_color_bg=0x102030\ndefault_color_fg=255\nhelp_attr=normal\nlist_attr_selected=bold',
    );
    expect(result.text).toContain('help_attr=normal');
    expect(result.text).toContain('list_attr_selected=bold');
    expect(toHex(result.fields.find((f) => f.key === 'default_color_fg')!.color)).toBe('#EEEEEE');
    expect(toHex(result.fields.find((f) => f.key === 'entry_color_bg')!.color)).toBe('#102030');
  });

  it('keeps empty nchat colors following edited defaults instead of freezing them', () => {
    const file = textFile(
      'color.conf',
      'default_color_bg=0x102030\ndefault_color_fg=0xeeeeee\nentry_color_fg=\ntop_color_fg=-1',
    );
    const result = convert({
      ...job('nchat', { default_color_fg: '#abcdef' }),
      files: [file],
      rootId: file.id,
    });
    expect(toHex(result.fields.find((f) => f.key === 'entry_color_fg')!.color)).toBe('#ABCDEF');
    expect(result.text).toContain('entry_color_fg=\n');
    expect(result.text).toContain('top_color_fg=\n');
    expect(conversion('nchat', 'default_color_fg=\ndefault_color_bg=\n').fields.length).toBe(38);
  });

  it('derives omitted Rio dim colors from the imported normal colors', () => {
    const parsed = parseApplication(
      'rio',
      textFile('rio.toml', '[colors]\nred="#c86432"\nforeground="#aabbcc"'),
    );
    expect(toHex(parsed.colors['dim-red'].color)).toBe('#844221');
    expect(parsed.colors['light-foreground'].color).toEqual(parsed.colors.foreground.color);
  });

  it('preserves Pi terminal defaults through variables and follows optional fallbacks', () => {
    const result = conversion(
      'pi-agent',
      '{"name":"defaults","vars":{"terminal":""},"colors":{"text":"terminal","muted":"#123456","selectedBg":"#334455","thinkingXhigh":"#abcdef"}}',
    );
    const document = JSON.parse(result.text);
    expect(document.colors.text).toBe('');
    expect(document.colors.scrollbarTrack).toBe('#123456');
    expect(document.colors.thinkingMax).toBe('#ABCDEF');
    for (const vars of [{ a: 'missing' }, { a: 'b', b: 'a' }])
      expect(() =>
        conversion('pi-agent', JSON.stringify({ colors: { accent: 'a' }, vars })),
      ).toThrow(/cycle or missing/);
  });

  it('includes Rio tab borders and active split colors', () => {
    const result = conversion('rio', '[colors]\ntab-border="#12345678"\nsplit-active="#abcdef"');
    expect(result.text).toContain('tab-border = "#12345678"');
    expect(result.text).toContain('split-active = "#ABCDEF"');
  });

  it('recognizes Rofi selector spellings, groups, global properties, and last declarations', () => {
    const result = conversion(
      'rofi',
      '* {background-color: #102030; text-color: #aabbcc; accent: #445566;}\n#element selected.normal, element normal urgent { text-color: @accent; }\nelement.selected.normal {text-color: #abcdef;}',
    );
    const color = (key: string) => toHex(result.fields.find((f) => f.key === key)!.color);
    expect(color('element.selected.normal.text-color')).toBe('#ABCDEF');
    expect(color('element.normal.urgent.text-color')).toBe('#445566');
    expect(color('window.background-color')).toBe('#102030');
    expect(color('entry.text-color')).toBe('#AABBCC');
  });

  it('keeps canonical body colors when converting an application back to a terminal', () => {
    const file = textFile(
      'style.json',
      '{"document":{"color":"#aabbcc","background_color":"#112233"},"h1":{"color":"#abcdef"},"table":{"color":"#445566"}}',
    );
    const result = convert({
      files: [file],
      rootId: file.id,
      options: { ...job('glow').options, target: 'ghostty' },
    });
    expect(toHex(result.fields.find((f) => f.key === 'foreground')!.color)).toBe('#AABBCC');
    expect(toHex(result.fields.find((f) => f.key === 'background')!.color)).toBe('#112233');
  });
  for (const format of APPLICATION_FORMATS) {
    it(`detects, imports, edits and verifies ${format}`, () => {
      const input = fixture(format);
      expect(detect(new TextDecoder().decode(input.bytes)).formats).toEqual([format]);
      const result = convert(job(format));
      expect(result.fields).toHaveLength(APPLICATION_KEYS[format].length);
      expect(result.text).toBe(convert(job(format)).text);
      const reparsed = parseApplication(format, textFile(result.filename, result.text));
      for (const field of result.fields)
        expect(sameColor(field.color, reparsed.colors[field.key].color), field.key).toBe(true);
      const key = result.fields.find((field) => field.color.a === 1)!.key;
      const edited = convert(job(format, { [key]: '#123456' }));
      expect(toHex(edited.fields.find((field) => field.key === key)!.color)).toBe('#123456');
    });
  }

  it('resolves Pi variables and accepts Halloy text-style tables', () => {
    expect(toHex(parseApplication('pi-agent', fixture('pi-agent')).colors.accent.color)).toBe(
      '#89B4FA',
    );
    expect(toHex(parseApplication('halloy', fixture('halloy')).colors['text.primary'].color)).toBe(
      '#CDD6F4',
    );
  });

  it('preserves Konsole background opacity and Rio/Rofi alpha-last colors', () => {
    const konsole = textFile(
      'alpha.colorscheme',
      '[Background]\nColor=1,2,3\n[Foreground]\nColor=250,250,250\n[General]\nOpacity=0.5',
    );
    expect(parseApplication('konsole', konsole).colors.Background.color.a).toBeCloseTo(0.5);
    for (const [format, text, key] of [
      ['rio', '[colors]\nbackground="#11223380"\nvi-cursor="#ffffff"', 'background'],
      ['rofi', '* { background: #11223380; foreground: #ffffff; }', '*.background'],
    ] as const)
      expect(
        parseApplication(format, textFile(`alpha.${format}`, text)).colors[key].color.a,
      ).toBeCloseTo(128 / 255);
  });

  it('rejects linked Rofi themes and non-color nchat files', () => {
    expect(() => parseApplication('rofi', textFile('linked.rasi', '@theme "other"'))).toThrow(
      /not loaded/,
    );
    expect(() => parseApplication('nchat', textFile('ui.conf', 'emoji_enabled=1'))).toThrow(
      /needs supported colors/,
    );
  });
});
