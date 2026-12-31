import type { EditorOptions } from './types';

const encode = (text: string) => new TextEncoder().encode(text);
export function crc32(bytes: Uint8Array): number {
  let crc = 0xffffffff;
  for (const byte of bytes) {
    crc ^= byte;
    for (let bit = 0; bit < 8; bit++) crc = (crc >>> 1) ^ (0xedb88320 & -(crc & 1));
  }
  return (crc ^ 0xffffffff) >>> 0;
}
// Uncompressed ZIP: these tiny text-only themes need no compression dependency.
export function themeZip(files: Record<string, string>): Uint8Array {
  const entries = Object.entries(files).map(([path, text]) => ({
    name: encode(path),
    data: encode(text),
  }));
  const localLength = entries.reduce(
    (size, entry) => size + 30 + entry.name.length + entry.data.length,
    0,
  );
  const centralLength = entries.reduce((size, entry) => size + 46 + entry.name.length, 0);
  const out = new Uint8Array(localLength + centralLength + 22),
    view = new DataView(out.buffer);
  const u16 = (offset: number, value: number) => view.setUint16(offset, value, true);
  const u32 = (offset: number, value: number) => view.setUint32(offset, value, true);
  let local = 0,
    central = localLength;
  for (const { name, data } of entries) {
    const crc = crc32(data);
    u32(local, 0x04034b50);
    u16(local + 4, 20);
    u16(local + 6, 0x800);
    u16(local + 12, 33);
    u32(local + 14, crc);
    u32(local + 18, data.length);
    u32(local + 22, data.length);
    u16(local + 26, name.length);
    out.set(name, local + 30);
    out.set(data, local + 30 + name.length);
    u32(central, 0x02014b50);
    u16(central + 4, 20);
    u16(central + 6, 20);
    u16(central + 8, 0x800);
    u16(central + 14, 33);
    u32(central + 16, crc);
    u32(central + 20, data.length);
    u32(central + 24, data.length);
    u16(central + 28, name.length);
    u32(central + 42, local);
    out.set(name, central + 46);
    local += 30 + name.length + data.length;
    central += 46 + name.length;
  }
  u32(central, 0x06054b50);
  u16(central + 8, entries.length);
  u16(central + 10, entries.length);
  u32(central + 12, centralLength);
  u32(central + 16, localLength);
  return out;
}
const xml = (text: string) =>
  text
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&apos;');
export function editorExtension(name: string, theme: string, options: EditorOptions): Uint8Array {
  const id = `palette-${crc32(encode(name)).toString(16)}`;
  const uiTheme = { light: 'vs', dark: 'vs-dark', hcLight: 'hc-light', hcDark: 'hc-black' }[
    options.type
  ];
  const pkg = {
    name: id,
    displayName: name,
    publisher: 'yellow-pi-local',
    version: '1.0.0',
    description: 'A locally converted color theme.',
    engines: { vscode: '^1.70.0' },
    categories: ['Themes'],
    contributes: { themes: [{ label: name, uiTheme, path: './themes/palette.json' }] },
  };
  return themeZip({
    '[Content_Types].xml':
      '<?xml version="1.0"?><Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="json" ContentType="application/json"/><Default Extension="vsixmanifest" ContentType="text/xml"/></Types>',
    'extension.vsixmanifest': `<?xml version="1.0" encoding="utf-8"?>
<PackageManifest Version="2.0.0" xmlns="http://schemas.microsoft.com/developer/vsx-schema/2011" xmlns:d="http://schemas.microsoft.com/developer/vsx-schema-design/2011">
  <Metadata><Identity Language="en-US" Id="${id}" Version="1.0.0" Publisher="yellow-pi-local"/><DisplayName>${xml(name)}</DisplayName><Description xml:space="preserve">A locally converted color theme.</Description><Tags>theme</Tags><Categories>Themes</Categories><GalleryFlags>Public</GalleryFlags><Properties><Property Id="Microsoft.VisualStudio.Code.Engine" Value="^1.70.0"/><Property Id="Microsoft.VisualStudio.Code.ExtensionDependencies" Value=""/><Property Id="Microsoft.VisualStudio.Code.ExtensionPack" Value=""/><Property Id="Microsoft.VisualStudio.Code.LocalizedLanguages" Value=""/></Properties></Metadata>
  <Installation><InstallationTarget Id="Microsoft.VisualStudio.Code"/></Installation><Dependencies/>
  <Assets><Asset Type="Microsoft.VisualStudio.Code.Manifest" Path="extension/package.json" Addressable="true"/></Assets>
</PackageManifest>`,
    'extension/package.json': JSON.stringify(pkg, null, 2) + '\n',
    'extension/themes/palette.json': theme,
  });
}
