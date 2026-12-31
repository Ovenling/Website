import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { parseBrave } from '../../src/adapters/brave';
import { nativeColorText, parseColorEdit, parseNative } from '../../src/adapters/registry';
import { braveArray, braveColor, braveKey } from '../../src/core/brave-profile';
import { colorOpacity } from '../../src/core/color-capabilities';
import { toHex } from '../../src/core/color';
import { convert } from '../../src/core/engine';
import { detect, textFile } from '../../src/core/input';
import { suggestRepair } from '../../src/core/repair';
import { FORMATS, type Format, type Job } from '../../src/core/types';
import { butterlight } from '../fixtures/themes';

const text = readFileSync(new URL('../fixtures/Brave.json', import.meta.url), 'utf8');
const source = textFile('manifest.json', text);
const job = (
  file = source,
  target: Format = 'brave',
  overrides: Record<string, string> = {},
): Job => ({
  files: [file],
  rootId: file.id,
  options: { source: 'auto', target, overrides, selection: 'row', replaceParent: false },
});
const manifest = (theme: object) =>
  textFile(
    'manifest.json',
    JSON.stringify({ name: 'Sample', version: '1.2.3', manifest_version: 3, theme }),
  );

describe('Brave and Brave Origin manifests', () => {
  it('detects the shared format and preserves RGB, RGBA, tints and display settings', () => {
    expect(detect(text).formats).toEqual(['brave']);
    const theme = parseBrave(source, 'brave-origin');
    expect(theme.format).toBe('brave-origin');
    expect(Object.keys(theme.colors)).toHaveLength(24);
    expect(theme.colors[braveKey('omnibox_background')].color.a).toBe(64 / 255);
    expect(theme.colors[braveKey('toolbar')].sourcePaths).toEqual([
      'manifest.json:theme.colors.toolbar',
    ]);
    expect(theme.braveOptions).toEqual({
      version: '1.0.0',
      tints: { buttons: [-1, 0.5, 0.6] },
      properties: { ntp_background_repeat: 'no-repeat' },
    });
    const result = convert(job(source, 'brave-origin'));
    expect(parseBrave(textFile(result.filename, result.text), 'brave-origin').braveOptions).toEqual(
      theme.braveOptions,
    );
    expect(JSON.parse(result.text).theme.colors.omnibox_background).toEqual([0, 0, 0, 0.25098]);
    expect(result.filename).toBe('Harbor-brave-origin.json');
  });
  it('honors case-insensitive keys and the legacy header fallback regardless of order', () => {
    for (const colors of [
      { ntp_section: [1, 2, 3], NTP_HEADER: [4, 5, 6] },
      { NTP_HEADER: [4, 5, 6], ntp_section: [1, 2, 3] },
    ]) {
      const native = parseBrave(manifest({ colors }), 'brave');
      expect(toHex(native.colors[braveKey('ntp_header')].color)).toBe('#040506');
    }
    expect(
      toHex(
        parseBrave(manifest({ colors: { ntp_section: [1, 2, 3] } }), 'brave').colors[
          braveKey('ntp_header')
        ].color,
      ),
    ).toBe('#010203');
    expect(() =>
      parseBrave(manifest({ colors: { frame: [1, 2, 3], FRAME: [4, 5, 6] } }), 'brave'),
    ).toThrow(/Duplicate/);
  });
  it('resolves related colors and keeps explicit icons ahead of tints', () => {
    const native = parseBrave(
      manifest({
        colors: {
          toolbar: [0, 0, 0],
          toolbar_text: [200, 210, 220],
          ntp_background: [0, 0, 0],
          toolbar_button_icon: [1, 2, 3],
        },
        tints: { buttons: [0.5, 1, 1] },
      }),
      'brave',
    );
    for (const key of ['tab_text', 'bookmark_text'])
      expect(toHex(native.colors[braveKey(key)].color)).toBe('#C8D2DC');
    expect(toHex(native.colors[braveKey('ntp_text')].color)).toBe('#FFFFFF');
    expect(toHex(native.colors[braveKey('toolbar_button_icon')].color)).toBe('#010203');
    const tinted = parseBrave(manifest({ tints: { frame: [-1, -1, 0] } }), 'brave');
    expect(toHex(tinted.colors[braveKey('frame')].color)).toBe('#000000');
  });
  it.each(
    [
      [1, 2],
      [1, 2, 3, 4],
      [256, 0, 0],
      [1.5, 2, 3],
      ['1', 2, 3],
      [0, 0, 0, -1],
      [0, 0, 0, 0, 0],
    ].map((value) => [value]),
  )('rejects invalid color %j', (value) => {
    expect(() => braveColor(value)).toThrow();
  });
  it('rejects invalid versions, duplicate JSON keys, deep inputs and image-only themes', () => {
    for (const version of ['0', '1.2.3.4.5', '01.2', '65536', 'x'])
      expect(() =>
        parseBrave(
          textFile('manifest.json', text.replace('"1.0.0"', JSON.stringify(version))),
          'brave',
        ),
      ).toThrow(/version/);
    expect(() => parseBrave(manifest({ images: { theme_frame: 'frame.png' } }), 'brave')).toThrow(
      /no supported literal colors/,
    );
    expect(() => parseBrave(manifest({ tints: { frame: [0, 2, 0] } }), 'brave')).toThrow(/tint/);
    expect(() => parseBrave(textFile('manifest.json', '{"theme":{},"theme":{}}'), 'brave')).toThrow(
      /Duplicate/,
    );
    expect(() =>
      parseBrave(textFile('manifest.json', '['.repeat(40) + '1' + ']'.repeat(40)), 'brave'),
    ).toThrow(/deeply/);
  });
  it('exports a palette-only manifest without asset paths, scripts or permissions', () => {
    const raw = JSON.parse(text);
    raw.theme.images = { theme_frame: '/private/frame.png' };
    raw.permissions = ['history'];
    raw.background = { service_worker: 'code.js' };
    const result = convert(job(textFile('manifest.json', JSON.stringify(raw))));
    const output = JSON.parse(result.text);
    expect(Object.keys(output).sort()).toEqual(['manifest_version', 'name', 'theme', 'version']);
    expect(output.theme.images).toBeUndefined();
    expect(result.text).not.toContain('/private/');
  });
  it('replaces unresolved locale name placeholders with an installable editable name', () => {
    const localized = textFile('manifest.json', text.replace('"Harbor"', '"__MSG_themeName__"'));
    const result = convert(job(localized));
    expect(JSON.parse(result.text).name).toBe('Imported browser theme');
  });
  it('retains every alpha byte through native arrays and uses ARGB only in the hex editor', () => {
    for (let i = 0; i <= 255; i++)
      expect(braveColor(braveArray(braveColor([17, 34, 51, i / 255]))).a).toBe(i / 255);
    expect(colorOpacity('brave', braveKey('frame'))).toBe('alpha');
    const value = parseColorEdit('brave', braveKey('frame'), '#80112233');
    expect(nativeColorText('brave', braveKey('frame'), value)).toBe('#80112233');
    const result = convert(job(source, 'brave', { [braveKey('frame')]: '#80112233' }));
    expect(JSON.parse(result.text).theme.colors.frame).toEqual([17, 34, 51, 0.501961]);
  });
  it('repairs a selected text pair without committing the proposal', () => {
    const result = convert(job(source, 'brave', { [braveKey('ntp_text')]: '#18212B' }));
    const check = result.checks.find((check) => check.foreground === braveKey('ntp_text'))!;
    expect(check.passes).toBe(false);
    const repair = suggestRepair(result, check.id)!;
    expect(repair).not.toBeNull();
    const fixed = convert(
      job(source, 'brave', Object.fromEntries(repair.changes.map((c) => [c.key, toHex(c.after)]))),
    );
    expect(fixed.checks.find((c) => c.id === check.id)?.passes).toBe(true);
    expect(JSON.parse(result.text).theme.colors.ntp_text).toEqual([24, 33, 43]);
  });
});

for (const format of FORMATS)
  it(`Brave ↔ ${format} verifies the native palette`, () => {
    const result = convert(job(source, format));
    expect(source.bytes).toEqual(textFile('x', text).bytes);
    const native = parseNative(format, textFile(result.filename, result.text));
    expect(Object.keys(native.colors).length).toBeGreaterThan(0);
    const back = convert({
      ...job(textFile(result.filename, result.text), 'brave'),
      options: { ...job().options, source: format, target: 'brave' },
    });
    expect(JSON.parse(back.text).theme.colors).toHaveProperty('toolbar');
  });
it('maps a KDE theme into both desktop browser formats', () => {
  for (const target of ['brave', 'brave-origin'] as const) {
    const result = convert(job(butterlight, target));
    expect(result.fields).toHaveLength(24);
    expect(JSON.parse(result.text).theme.colors.toolbar).toHaveLength(3);
    expect(JSON.parse(result.text).theme.colors.frame).not.toEqual(
      JSON.parse(result.text).theme.colors.toolbar,
    );
    expect(JSON.parse(result.text).theme.colors.background_tab).toEqual(
      JSON.parse(result.text).theme.colors.frame,
    );
  }
});
it('distinguishes generated tabs on light and dark themes, preserving explicit browser colors', () => {
  for (const bg of ['#FFFFFF', '#000000', '#18212B']) {
    const input = textFile('terminal.toml', `[colors.primary]\nbackground = "${bg}"`);
    const output = JSON.parse(convert(job(input)).text).theme.colors;
    expect(output.background_tab).not.toEqual(output.toolbar);
    expect(output.background_tab_inactive).not.toEqual(output.toolbar);
  }
  const same = manifest({ colors: { toolbar: [20, 30, 40], background_tab: [20, 30, 40] } });
  const output = JSON.parse(convert(job(same)).text).theme.colors;
  expect(output.toolbar).toEqual([20, 30, 40]);
  expect(output.background_tab).toEqual(output.toolbar);
});
