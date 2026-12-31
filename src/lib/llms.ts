import { readFile } from 'node:fs/promises';
import type { CollectionEntry } from 'astro:content';
import { markdownToHast, type HastNode } from 'satteri';

type Chapter = CollectionEntry<'productDocs'>;

// Layercake includes every chapter, in sidebar order. The desktop references
// lead with file settings and include the guides for the actions they control.
const settings: Record<string, string[]> = {
  pantry: ['settings-and-storage', 'desktop-integration'],
  'rolling-pin': ['configuration', 'controls', 'desktop-integration'],
  'cookie-cutter': ['configuration', 'export-integrations'],
  swirl: ['configuration', 'shortcuts', 'file-menus'],
};
export const products = [...Object.keys(settings), 'layercake'];

function text(node: HastNode): string {
  if (node.type === 'text') return node.value;
  return 'children' in node ? node.children.map(text).join('') : '';
}

// The Lua reference embeds tables and collapsible panels in Markdown.
// Keep signatures intact, including union types, generic parameters and
// links' visible type names, without repeating a URL inside every signature.
function markdown(node: HastNode, page: URL): string {
  if (node.type === 'text') return /^\s*\n\s*$/.test(node.value) ? '\n' : node.value;
  if (node.type !== 'element' && node.type !== 'root') return '';
  const children = () => node.children.map(child => markdown(child, page)).join('');
  if (node.type === 'root') return children();
  const { tagName, properties } = node;
  switch (tagName) {
    case 'pre': {
      const code = node.children.find(child => child.type === 'element');
      const classes = code?.properties.className;
      const language = Array.isArray(classes) ? String(classes[0]).replace(/^language-/, '') : '';
      return '\n~~~' + language + '\n' + text(node).trimEnd() + '\n~~~\n';
    }
    case 'code': return '`' + text(node) + '`';
    case 'strong': return '**' + children() + '**';
    case 'em': return '*' + children() + '*';
    case 'a': return '[' + children() + '](' + new URL(String(properties.href), page) + ')';
    case 'h2':
    case 'h3':
    case 'h4': return '\n' + '#'.repeat(Number(tagName[1]) + 1) + ' ' + children() + '\n';
    case 'details': {
      const name = String(properties.id ?? '').replace(/^api-/, '');
      const summary = node.children.find(child => child.type === 'element' && child.tagName === 'summary');
      const label = name && summary && !text(summary).includes(name) ? ' (`' + name + '`)' : '';
      return node.children.map(child => child === summary
        ? '\n##### ' + markdown(child, page) + label + '\n'
        : markdown(child, page)).join('');
    }
    case 'p':
    case 'figcaption': return children().trim() + '\n';
    case 'figure': return children().trim() + '\n';
    case 'br': return ' ';
    case 'li': return '- ' + children().trim() + '\n';
    case 'ol': {
      let number = Number(properties.start ?? 1);
      return node.children
        .filter(child => child.type === 'element' && child.tagName === 'li')
        .map(item => markdown(item, page).replace(/^- /, number++ + '. '))
        .join('');
    }
    case 'tbody':
    case 'ul':
      return node.children.filter(child => child.type === 'element')
        .map(child => markdown(child, page)).join('');
    case 'tr': {
      const cells = node.children
        .filter(child => child.type === 'element')
        .map(cell => markdown(cell, page).trim());
      return '- ' + cells.filter(Boolean).join(' — ') + '\n';
    }
    case 'thead': return text(node).includes('Type or signature') ? '' : children();
    case 'video':
    case 'img': return '';
    case 'div':
      if (properties.dataDocsTypePreview) {
        return '[Inherited fields](' + new URL(String(properties.dataDocsTypePreview), page) + ')\n';
      }
  }
  return children();
}

function chapterText(chapter: Chapter, site: URL): string {
  const [product, slug] = chapter.id.split('/');
  const page = new URL(`/${product}/docs/${slug === 'overview' ? '' : slug + '/'}`, site);
  if (!chapter.body) throw new Error('Missing Markdown for ' + chapter.id);
  const tree = markdownToHast(chapter.body, { features: { rawHtml: true, smartPunctuation: false } });
  const body = markdown(tree, page).trim().replace(/\n{3,}(?=#)/g, '\n\n');
  return `## [${chapter.data.title}](${page})\n\n${body}`;
}

async function projectText(product: string, entries: Chapter[], site: URL) {
  const docs = entries.filter(entry => entry.id.startsWith(product + '/'));
  const selected = product === 'layercake'
    ? docs.sort((a, b) => a.data.order - b.data.order)
    : settings[product].map(slug => {
        const chapter = docs.find(entry => entry.id === `${product}/${slug}`);
        if (!chapter) throw new Error(`Missing settings chapter: ${product}/${slug}`);
        return chapter;
      });
  if (!selected.length) throw new Error('Missing documentation for ' + product);
  const summary = await readFile(`public/${product}/llms.txt`, 'utf8');
  const sections = selected.map(entry => chapterText(entry, site));
  return [summary.trim(), ...sections].join('\n\n');
}

export async function reference(entries: Chapter[], site: URL, product?: string) {
  const parts = [];
  if (!product) parts.push((await readFile('public/llms.txt', 'utf8')).trim());
  for (const slug of product ? [product] : products) {
    parts.push(await projectText(slug, entries, site));
  }
  return new Response(parts.join('\n\n---\n\n') + '\n', {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
}
