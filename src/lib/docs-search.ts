export interface DocsSearchEntry {
  href: string;
  title: string;
  chapter: string;
  product: string;
  kind: 'guide' | 'api' | 'demo';
  text: string;
}

interface SearchTerm {
  value: string;
  word: string;
  prefix: string;
}

function normalize(value: string) {
  return value
    .normalize('NFKD')
    .replace(/\p{M}/gu, '')
    .replace(/(\p{Lu})(\p{Lu}\p{Ll})/gu, '$1 $2')
    .replace(/([\p{Ll}\p{N}])(\p{Lu})/gu, '$1 $2')
    .toLowerCase()
    .replace(/[^\p{L}\p{N}]+/gu, ' ')
    .trim();
}

const wordBoundary = (value: string) => ` ${value} `;

function matchWord(text: string, term: SearchTerm) {
  if (text.includes(term.word)) return 2;
  if (text.includes(term.prefix)) return 1;
  return 0;
}

function excerptFor(text: string, terms: SearchTerm[], excerptTerms: SearchTerm[]) {
  const limit = 165;
  if (text.length <= limit) return text;

  const separator = '[^\\p{L}\\p{N}]';
  const phrase = terms.map((term) => term.value).join(`${separator}*`);
  let position = new RegExp(`(?:^|${separator})${phrase}`, 'iu').exec(text)?.index;
  if (position === undefined) {
    const preferred = excerptTerms.length ? excerptTerms : terms;
    for (const word of text.matchAll(/[\p{L}\p{N}][\p{L}\p{N}\p{M}]*/gu)) {
      const normalized = wordBoundary(normalize(word[0]));
      if (preferred.some((term) => matchWord(normalized, term))) {
        position = word.index;
        break;
      }
    }
  }
  position ??= 0;

  let from = Math.max(0, position - 42);
  const precedingSpace = text.lastIndexOf(' ', from);
  if (precedingSpace >= from - 12) from = precedingSpace + 1;

  let to = Math.min(text.length, from + limit);
  if (to < text.length) {
    const followingSpace = text.lastIndexOf(' ', to);
    if (followingSpace > position && followingSpace >= to - 18) to = followingSpace;
  }

  return `${from > 0 ? '…' : ''}${text.slice(from, to).trim()}${to < text.length ? '…' : ''}`;
}

export function createDocsSearch(entries: DocsSearchEntry[]) {
  const index = entries.map((entry) => {
    const title = normalize(entry.title);
    const alias = normalize(entry.href.split('#api-')[1] ?? '');
    const identifiers = [alias.replaceAll(' ', '')];
    if (/^[\p{L}\p{N}_-]+$/u.test(entry.title)) identifiers.push(title.replaceAll(' ', ''));

    return {
      entry,
      title,
      alias,
      titleWords: wordBoundary(`${title} / ${alias}`),
      identifiers,
      context: wordBoundary(normalize(`${entry.chapter} ${entry.product}`)),
      body: wordBoundary(normalize(entry.text)),
    };
  });

  return (query: string, product?: string) => {
    const phrase = normalize(query);
    if (!phrase) return [];

    const terms = Array.from(new Set(phrase.split(' ')), (value) => ({
      value,
      word: wordBoundary(value),
      prefix: ` ${value}`,
    }));
    const phraseWords = wordBoundary(phrase);
    const matches = [];

    search: for (const item of index) {
      if (product && item.entry.product !== product) continue;

      let score = item.entry.kind === 'api' ? 2 : 0;
      if (item.title === phrase || item.alias === phrase || item.identifiers.includes(phrase)) score += 120;
      else if (item.title.startsWith(phrase) || item.alias.startsWith(phrase) || item.identifiers.some((name) => name.startsWith(phrase))) score += 72;
      else if (item.titleWords.includes(phraseWords)) score += 48;

      const excerptTerms = [];
      for (const term of terms) {
        const titleMatch = matchWord(item.titleWords, term);
        if (titleMatch || item.identifiers.some((name) => name.startsWith(term.value))) {
          score += 20 + 8 * titleMatch;
          continue;
        }
        const contextMatch = matchWord(item.context, term);
        const bodyMatch = matchWord(item.body, term);
        if (!contextMatch && !bodyMatch) continue search;
        score += 5 * contextMatch + 3 * bodyMatch;
        if (bodyMatch) excerptTerms.push(term);
      }

      if (item.body.includes(phraseWords)) score += 4;
      matches.push({ entry: item.entry, score, excerptTerms });
    }

    return matches
      .sort((a, b) => b.score - a.score || a.entry.title.localeCompare(b.entry.title))
      .slice(0, 20)
      .map(({ entry, excerptTerms }) => ({
        entry,
        excerpt: excerptFor(entry.text, terms, excerptTerms),
      }));
  };
}
