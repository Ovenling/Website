import { getCollection, type CollectionEntry } from 'astro:content';
import type { APIRoute } from 'astro';
import { createSatteriMarkdownProcessor } from '@astrojs/markdown-satteri';
import type { HastNode } from 'satteri';
import type { DocsSearchEntry } from '../../lib/docs-search';

type Chapter = CollectionEntry<'productDocs'>;
type HtmlElement = Extract<HastNode, { type: 'element' }>;

const blockTags = new Set([
  'br', 'dd', 'div', 'dl', 'dt', 'figcaption', 'li', 'p', 'pre', 'table', 'td', 'th', 'tr',
]);

function compact(text: string) {
  return text.replace(/\s+/g, ' ').trim();
}

function searchableText(node: HastNode): string {
  if (node.type === 'text') return node.value;
  if (node.type !== 'element') return '';
  if (['script', 'style', 'template', 'thead'].includes(node.tagName)) return '';

  const text = node.children.map(searchableText).join('');
  if (node.tagName === 'a' && /^(?:API reference|Rendered examples?)$/.test(compact(text))) return '';
  return blockTags.has(node.tagName) ? `${text} ` : text;
}

function renderedExampleName(node: HtmlElement): string | undefined {
  const href = node.properties.href;
  if (node.tagName === 'a' && typeof href === 'string') {
    const demo = /^\/layercake\/docs\/demo-[\w-]+\/#([\w-]+)$/.exec(href);
    if (demo && /^Rendered examples?$/.test(compact(node.children.map(searchableText).join('')))) {
      return demo[1];
    }
  }
  for (const child of node.children) {
    if (child.type !== 'element') continue;
    const name = renderedExampleName(child);
    if (name) return name;
  }
}

async function indexChapter(entry: Chapter): Promise<DocsSearchEntry[]> {
  const [product, slug] = entry.id.split('/');
  const base = `/${product}/docs/${slug === 'overview' ? '' : `${slug}/`}`;
  const section = entry.data.navigation?.section;
  const kind = section === 'reference' ? 'api' : section === 'demos' ? 'demo' : 'guide';
  const chapter = entry.data.title;
  const page: DocsSearchEntry = { href: base, title: chapter, chapter, product, kind, text: entry.data.description };
  const results = [page];
  if (!entry.rendered?.html) return results;

  const renderer = await createSatteriMarkdownProcessor({
    syntaxHighlight: false,
    smartypants: false,
    features: { rawHtml: true },
    hastPlugins: [{
      name: 'docs-search-index',
      before(root) {
        let current = page;
        const append = (id: string, title: string, body: string) => {
          const result = {
            ...page, href: `${base}#${encodeURIComponent(id)}`, title, text: body,
          };
          results.push(result);
          return result;
        };

        for (const node of root.children) {
          if (node.type !== 'element') continue;
          const id = node.properties.id;
          if (typeof id === 'string' && /^h[1-6]$/.test(node.tagName)) {
            current = append(id, compact(searchableText(node)) || id, '');
          } else if (typeof id === 'string' && node.tagName === 'details' && id.startsWith('api-')) {
            const summary = node.children.find((child) => child.type === 'element' && child.tagName === 'summary');
            const typeName = summary ? compact(searchableText(summary)) : id.slice(4);
            const title = id.endsWith('Options') ? renderedExampleName(node) ?? typeName : typeName;
            const body = node.children.filter((child) => child !== summary).map(searchableText).join('');
            append(id, title, title === typeName ? body : `${typeName} ${body}`);
          } else {
            current.text += ` ${searchableText(node)}`;
          }
        }
      },
    }],
  });
  await renderer.render(entry.rendered.html);

  for (const result of results) result.text = compact(result.text);
  return results;
}

export const GET: APIRoute = async () => {
  const chapters = await getCollection('productDocs');
  chapters.sort((a, b) => a.id.localeCompare(b.id));
  const results = [];
  for (const chapter of chapters) results.push(...await indexChapter(chapter));

  return Response.json(results);
};
