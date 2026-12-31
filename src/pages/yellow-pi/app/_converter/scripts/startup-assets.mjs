import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import ts from 'typescript';

export const buildOutput = new URL('../../../../../../dist/', import.meta.url);

export async function readStartupAssets(html) {
  const paths = new Set([...html.matchAll(/(?:src|href)="(\/_astro\/[^"\s]+)"/g)].map((m) => m[1]));
  const assets = new Map();
  const origin = 'https://ovenl.ing';

  // Set iteration visits newly discovered imports and deduplicates shared chunks.
  for (const path of paths) {
    const bytes = await readFile(new URL(path.slice(1), buildOutput));
    assets.set(path, bytes);
    if (!path.endsWith('.js')) continue;

    const module = ts.createSourceFile(path, bytes.toString(), ts.ScriptTarget.Latest);
    for (const statement of module.statements) {
      if (!ts.isImportDeclaration(statement) && !ts.isExportDeclaration(statement)) continue;
      const specifier = statement.moduleSpecifier;
      if (!specifier || !ts.isStringLiteral(specifier)) continue;
      const url = new URL(specifier.text, new URL(path, origin));
      assert(
        url.origin === origin && url.pathname.startsWith('/_astro/') && !url.search && !url.hash,
        `Unexpected Yellow π startup import ${specifier.text} in ${path}`,
      );
      paths.add(url.pathname);
    }
  }

  return assets;
}
