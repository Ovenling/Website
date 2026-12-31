import { createSatteriMarkdownProcessor } from '@astrojs/markdown-satteri';

const referenceRoot = '/layercake/docs/';
const optionsNames = new Set([
  'options', 'patch', 'timing', 'properties', 'overrides', 'attributes',
  'params', 'definition', 'composition', 'change', 'transform',
]);
const typeCache = new WeakMap();

const textNode = (value) => ({ type: 'text', value });
const element = (tagName, children, properties = {}) => ({ type: 'element', tagName, properties, children });
const isElement = (node, tagName) => node?.type === 'element' && (!tagName || node.tagName === tagName);
const hasClass = (node, name) => node?.properties?.className?.includes(name);
const chapterPath = (entry) => `${referenceRoot}${entry.id.split('/')[1]}/`;

function text(node) {
  return node.type === 'text' ? node.value : (node.children ?? []).map(text).join('');
}

function anchors(node) {
  if (isElement(node, 'a')) return [node];
  return (node.children ?? []).flatMap(anchors);
}

function reference(path, href) {
  if (href?.startsWith('#api-')) return path + href;
  if (href?.startsWith(referenceRoot) && href.includes('#api-')) return href;
}

async function transformHtml(html, before, after) {
  // The collection has already rendered Markdown, including highlighting and media.
  const renderer = await createSatteriMarkdownProcessor({
    syntaxHighlight: false,
    smartypants: false,
    features: { rawHtml: true },
    hastPlugins: [{ name: 'layercake-api-reference', before, after }],
  });
  return (await renderer.render(html)).code;
}

function indexTypes(chapter) {
  if (typeCache.has(chapter)) return typeCache.get(chapter);

  const path = chapterPath(chapter);
  const types = new Map();
  const pending = transformHtml(chapter.rendered.html, (root) => {
    for (const node of root.children) {
      const id = node.properties?.id;
      if (!isElement(node, 'details') || !id?.startsWith('api-')) continue;
      const name = id.slice(4);
      const body = node.children.filter((child) => isElement(child) && child.tagName !== 'summary' && child.tagName !== 'details');
      const inheritance = body.find((child) => isElement(child, 'p') && text(child).startsWith('Extends '));
      const alias = body.length === 1 && isElement(body[0], 'p') && isElement(body[0].children[0], 'code')
        && body[0].children[0].children.length === 1 && isElement(body[0].children[0].children[0], 'a');
      const related = inheritance ?? (alias ? body[0] : undefined);
      types.set(`${path}#${id}`, {
        name, path, href: `${path}#${id}`,
        body: body.filter((child) => child !== related),
        bases: related ? anchors(related).map((link) => reference(path, link.properties.href)).filter(Boolean) : [],
      });
    }
  }).then(() => types);
  typeCache.set(chapter, pending);
  return pending;
}

function hasFields(type, types, seen = new Set()) {
  if (seen.has(type.href)) return false;
  seen.add(type.href);
  return type.body.some((node) => isElement(node, 'table'))
    || type.bases.some((href) => types.has(href) && hasFields(types.get(href), types, seen));
}

// Walk LuaLS type syntax while ignoring commas and closing parentheses inside nested
// function, generic, array, and record types, as well as quoted literal types.
function splitTopLevel(input, separator) {
  const parts = [];
  const stack = [];
  let quote;
  let start = 0;
  for (let i = 0; i < input.length; i++) {
    const char = input[i];
    if (quote) {
      if (char === '\\') i++;
      else if (char === quote) quote = undefined;
      continue;
    }
    if (char === '"' || char === "'") quote = char;
    else if (char === separator && stack.length === 0) {
      parts.push({ value: input.slice(start, i), start });
      start = i + 1;
    } else if ('([{<'.includes(char)) stack.push(char);
    else if (')]}>'.includes(char) && stack.length) stack.pop();
  }
  parts.push({ value: input.slice(start), start });
  return parts;
}

function signatureOptions(container, path, types) {
  const matches = [];
  for (const code of container.children.filter((node) => isElement(node, 'code'))) {
    const value = text(code);
    const declarations = /(?:^|\|)\s*\(*fun(?:<[^>]*>)?\(/g;
    let stop = 0;
    for (const signature of value.matchAll(declarations)) {
      if (signature.index < stop) continue;
      const start = signature.index + signature[0].length;
      const parameters = splitTopLevel(value.slice(start), ')')[0].value;
      stop = start + parameters.length;
      for (const { value: parameter, start: offset } of splitTopLevel(parameters, ',')) {
        const parsed = /^\s*([\w]+)\??\s*:\s*(.+)$/.exec(parameter);
        if (!parsed || /^(self|parent)$/.test(parsed[1])) continue;
        const [, name, annotation] = parsed;
        const from = start + offset;
        let cursor = 0;
        for (const child of code.children) {
          if (cursor >= from && cursor < from + parameter.length && isElement(child, 'a')) {
            const type = types.get(reference(path, child.properties.href));
            const namedOptions = /(?:Options|Settings|Controls|Params)$/.test(type?.name);
            if (type && (optionsNames.has(name) || namedOptions) && (namedOptions || hasFields(type, types))) {
              matches.push({ key: type.href, name, type, link: child });
            }
          }
          cursor += text(child).length;
        }
        if (optionsNames.has(name) && /^\{.*\}$/.test(annotation)) {
          matches.push({ key: annotation, name, record: annotation.slice(1, -1) });
        }
      }
    }
  }
  return matches;
}

function uniqueOptions(matches) {
  return [...new Map(matches.map((match) => [match.key, match])).values()];
}

function copyTypeContent(node, sourcePath) {
  if (node.type === 'text') return textNode(node.value);
  if (!isElement(node) || isElement(node, 'details')) return;
  const { id, ...properties } = node.properties;
  if (properties.href?.startsWith('#')) properties.href = sourcePath + properties.href;
  return element(node.tagName, node.children.map((child) => copyTypeContent(child, sourcePath)).filter(Boolean), properties);
}

function rows(table) {
  return table.children.find((node) => isElement(node, 'tbody'))?.children.filter((node) => isElement(node, 'tr')) ?? [];
}

function typeContents(type, types, withNestedFields) {
  const body = type.body.map((node) => copyTypeContent(node, type.path)).filter(Boolean);
  if (withNestedFields) {
    for (const table of body.filter((node) => isElement(node, 'table'))) {
      for (const row of rows(table)) {
        const cell = row.children.find((node) => isElement(node, 'td'));
        if (!cell) continue;
        const nested = new Set(anchors(cell).map((link) => link.properties.href));
        for (const href of nested) {
          const fieldType = types.get(href);
          if (!fieldType || fieldType === type || !hasFields(fieldType, types)) continue;
          if (fieldType.body.some((node) => isElement(node, 'table') && rows(node).some((line) => /fun\(self:/.test(text(line))))) continue;
          const fields = typeContents(fieldType, types, false);
          const inherited = inheritedOptions(fieldType, types, !fields.some((node) => isElement(node, 'table')));
          cell.children.push(element('details', [
            element('summary', [element('code', [textNode(fieldType.name)]), textNode(' fields')]),
            ...fields,
            ...(inherited ? [inherited] : []),
          ], { className: ['docs-api-option-group'] }));
        }
      }
    }
  }
  return body;
}

function inheritedTypes(type, types, seen = new Set([type.href])) {
  const parents = [];
  for (const href of type.bases) {
    const base = types.get(href);
    if (!base || seen.has(href)) continue;
    seen.add(href);
    if (base.body.length) parents.push(base);
    parents.push(...inheritedTypes(base, types, seen));
  }
  return parents;
}

function inheritedOptions(type, types, open) {
  const inherited = inheritedTypes(type, types);
  if (!inherited.length) return;
  return element('details', [
    element('summary', [textNode('Inherited options')]),
    ...inherited.map((base) => element('div', [
      element('p', [element('a', [element('code', [textNode(base.name)])], { href: base.href })]),
      ...typeContents(base, types, false),
    ], { dataDocsTypePreview: base.href })),
  ], { className: ['docs-api-option-group'], open });
}

function anonymousTable(record) {
  const body = splitTopLevel(record, ',').map(({ value }) => {
    const colon = value.indexOf(':');
    if (colon < 0) return;
    return element('tr', [
      element('th', [element('code', [textNode(value.slice(0, colon).trim())])], { scope: 'row' }),
      element('td', [element('code', [textNode(value.slice(colon + 1).trim())])]),
    ]);
  }).filter(Boolean);
  return element('table', [
    element('thead', [element('tr', ['Field', 'Type'].map((label) => element('th', [textNode(label)], { scope: 'col' })))]),
    element('tbody', body),
  ]);
}

function optionsPanel(match, { types, id, method, name }) {
  const { type, record } = match;
  const body = type ? typeContents(type, types, true) : [];
  if (record) body.push(anonymousTable(record));
  if (record === '') body.push(element('p', [textNode('This table takes no options.')]));
  const rowCount = body.filter((node) => isElement(node, 'table')).reduce((count, table) => count + rows(table).length, 0);
  const inherited = type && inheritedOptions(type, types, rowCount === 0);
  if (inherited) body.push(inherited);
  if (!body.length) return;
  const label = match.name === 'options' ? 'Options' : `Options for ${match.name}`;
  return element('details', [
    element('summary', [
      textNode(label),
      ...(type ? [textNode(' '), element('code', [textNode(type.name)])] : []),
    ], { ariaLabel: name ? `${label}${type ? ` ${type.name}` : ''} (${name})` : undefined }),
    ...body,
  ], { id, className: ['docs-api-options'], open: !method && rowCount > 0 && rowCount <= 5 });
}

function addPanels(root, context, path, types) {
  let nextId = 0;
  function insertPanels(container, matches, { after = false, method = false, name } = {}) {
    const panels = [];
    for (const match of uniqueOptions(matches)) {
      const id = `api-inline-options-${++nextId}`;
      const panel = optionsPanel(match, { types, id, method, name });
      if (!panel) continue;
      panels.push(panel);
      for (const item of matches.filter((item) => item.key === match.key && item.link)) {
        context.setProperty(item.link, 'href', `#${id}`);
      }
    }
    if (panels.length === 0) return;
    if (after) context.insertAfter(container, panels);
    else context.appendChild(container, panels);
  }

  function walk(parent) {
    const children = parent.children;
    const siblings = children.filter((node) => isElement(node));
    for (let i = 0; i < siblings.length; i++) {
      let node = siblings[i];
      if (hasClass(node, 'docs-api-options')) continue;
      if (isElement(node, 'p')) {
        const first = i;
        // One panel serves consecutive signatures, including the bound and global forms.
        while (isElement(siblings[i + 1], 'p') && siblings[i + 1].children.some((child) => isElement(child, 'code') && /(?:^|\|)\s*\(*fun[<(]/.test(text(child)))) i++;
        const matches = siblings.slice(first, i + 1).flatMap((item) => signatureOptions(item, path, types));
        node = siblings[i];
        if (!hasClass(siblings[i + 1], 'docs-api-options')) insertPanels(node, matches, { after: true });
        continue;
      }
      if (isElement(node, 'td') || isElement(node, 'li')) {
        const heading = isElement(node, 'td') && context.parent(node)?.children.find((child) => isElement(child, 'th'));
        const name = heading && text(heading).replace(/\?$/, '');
        const matches = signatureOptions(node, path, types);
        insertPanels(node, matches, { method: isElement(node, 'td'), name });
      }
      if (node.children?.length) walk(node);
    }
  }
  walk(root);
}

function copyMarkup(node) {
  if (isElement(node)) return element(node.tagName, node.children.map(copyMarkup), { ...node.properties });
  return { type: node.type, value: node.value };
}

function groupConstructors(root, context) {
  const siblings = root.children.filter((node) => isElement(node));
  for (let i = 0; i < siblings.length; i++) {
    const [heading, boundPath, boundSignature, globalSignature] = siblings.slice(i, i + 4);
    if (!isElement(heading, 'h3') || !heading.properties.id) continue;
    if (![boundPath, boundSignature, globalSignature].every((node) => isElement(node, 'p'))) continue;
    if (!text(boundPath).startsWith('parent.add') || !text(boundSignature).startsWith('fun(')) continue;
    if (!text(globalSignature).startsWith('Layercake.')) continue;

    const options = [];
    let end = i + 4;
    while (hasClass(siblings[end], 'docs-api-options')) options.push(siblings[end++]);
    const example = siblings[end];
    const demo = isElement(example, 'p') && example.children.length === 1 && example.children[0];
    const demoLink = isElement(demo, 'a') && demo.properties.href?.startsWith(`${referenceRoot}demo-`) ? demo : null;

    const globalParts = globalSignature.children.filter((node) => node.type !== 'text' || node.value.trim());
    const signatures = element('div', [
      element('div', [...boundPath.children, ...boundSignature.children].map(copyMarkup), { className: ['docs-api-call'] }),
      element('div', globalParts.map(copyMarkup), { className: ['docs-api-call'] }),
    ], { className: ['docs-api-signatures'] });
    const header = element('header', [copyMarkup(heading), ...(demoLink ? [copyMarkup(demoLink)] : [])]);
    const section = element('section', [header, signatures, ...options.map(copyMarkup)], {
      className: ['docs-api-entry'],
      ariaLabelledBy: [heading.properties.id],
    });

    context.replaceNode(heading, section);
    for (const original of [boundPath, boundSignature, globalSignature, ...options]) context.removeNode(original);
    if (demoLink) context.removeNode(example);
    i = end - 1;
  }
}

export async function withInlineOptions(entry, chapters) {
  const indexedChapters = await Promise.all(
    chapters.filter((chapter) => chapter.rendered?.html && chapter.data.navigation?.section === 'reference').map(indexTypes),
  );
  const types = new Map(indexedChapters.flatMap((index) => [...index]));
  const html = await transformHtml(entry.rendered.html, (root, context) => {
    addPanels(root, context, chapterPath(entry), types);
    function fillTrialPreviews(node) {
      const href = node.properties?.dataDocsTypePreview;
      if (href) {
        const type = types.get(href);
        if (!type) throw new Error(`Layercake type definition not found: ${href}`);
        context.appendChild(node, typeContents(type, types, false));
      }
      for (const child of node.children ?? []) fillTrialPreviews(child);
    }
    fillTrialPreviews(root);
  }, groupConstructors);
  return { ...entry, rendered: { ...entry.rendered, html } };
}
