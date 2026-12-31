import { fail, LIMITS } from './types';
import type { Variant } from './types';
import type { GtkFormat } from './gtk-profile';

export interface GtkDeclaration {
  key: string;
  expression: string;
  line: number;
  important: boolean;
  specificity: number;
  sourceFile?: string;
}
// Scan CSS as data. Strings/comments/braces are bounded; rules are never injected
// into the browser or passed to a resource loader.
export function stripCssComments(text: string): string {
  let out = '',
    quote = '',
    comment = false;
  for (let i = 0; i < text.length; i++) {
    const ch = text[i],
      next = text[i + 1];
    if (comment) {
      if (ch === '*' && next === '/') {
        out += '  ';
        i++;
        comment = false;
      } else out += ch === '\n' ? '\n' : ' ';
      continue;
    }
    if (quote) {
      out += ch;
      if (ch === '\\' && next) {
        out += next;
        i++;
      } else if (ch === quote) quote = '';
      continue;
    }
    if (ch === '/' && next === '*') {
      comment = true;
      out += '  ';
      i++;
    } else {
      out += ch;
      if (ch === '"' || ch === "'") quote = ch;
    }
  }
  if (comment || quote) fail('GTK_CSS', 'Unterminated CSS comment or string.');
  return out;
}
export function gtkEvidence(text: string): GtkFormat[] {
  if (/^\/\* Yellow Pi GTK 3 colors\b/.test(text.trimStart())) return ['gtk3'];
  if (/^\/\* Yellow Pi GTK 4 colors\b/.test(text.trimStart())) return ['gtk4'];
  let css: string;
  try {
    css = stripCssComments(text);
  } catch {
    return [];
  }
  if (/(?:^|[;{])\s*--[\w-]+\s*:/.test(css)) return ['gtk4'];
  return /@define-color\s+[\w-]+\s/.test(css) ? ['gtk3', 'gtk4'] : [];
}
export function readGtkCss(
  text: string,
  format: GtkFormat,
  variant: Variant,
  importColors?: (path: string) => GtkDeclaration[],
  scope?: { specificity: (selector: string) => number | undefined; ignoreScoped: boolean },
) {
  const css = stripCssComments(text),
    declarations: GtkDeclaration[] = [],
    variants = new Set<Variant>();
  const lineStarts = [0];
  for (let i = 0; i < css.length; i++) if (css[i] === '\n') lineStarts.push(i + 1);
  const lineAt = (offset: number) => {
    let low = 0,
      high = lineStarts.length;
    while (low < high) {
      const mid = (low + high) >>> 1;
      if (lineStarts[mid] <= offset) low = mid + 1;
      else high = mid;
    }
    return low;
  };
  let count = 0;
  function scan(
    start: number,
    end: number,
    context: 'top' | 'properties',
    enabled: boolean,
    depth = 0,
    specificity = 0,
  ) {
    if (depth > LIMITS.depth) fail('GTK_DEPTH', 'Stylesheet exceeds 32 nested blocks.');
    let at = start;
    while (at < end) {
      while (/\s/.test(css[at] ?? '') && at < end) at++;
      if (at >= end) break;
      const begin = at;
      let quote = '',
        parens = 0,
        delimiter = '';
      for (; at < end; at++) {
        const ch = css[at];
        if (quote) {
          if (ch === '\\') at++;
          else if (ch === quote) quote = '';
          continue;
        }
        if (ch === '"' || ch === "'") {
          quote = ch;
          continue;
        }
        if (ch === '(' || ch === '[') {
          if (++parens > LIMITS.depth) fail('GTK_DEPTH', 'Stylesheet nesting limit exceeded.');
        } else if (ch === ')' || ch === ']') {
          if (--parens < 0) fail('GTK_CSS', 'Unbalanced CSS expression.');
        } else if (!parens && [';', '{', '}'].includes(ch)) {
          delimiter = ch;
          break;
        }
      }
      if (quote || parens) fail('GTK_CSS', 'Unbalanced CSS expression.');
      const header = css.slice(begin, at).trim();
      if (!header) {
        if (delimiter === '}') fail('GTK_CSS', 'Unexpected closing brace.');
        at++;
        continue;
      }
      if (++count > LIMITS.declarations)
        fail('GTK_LIMIT', 'Stylesheet exceeds 10,000 declarations.');
      if (/^@import\b/i.test(header)) {
        if (!importColors)
          fail(
            'GTK_IMPORT',
            'Open the imported color CSS file directly. CSS imports are not loaded.',
          );
        const imported = /^@import\s+(?:url\(\s*["']([^"']+)["']\s*\)|["']([^"']+)["'])$/i.exec(
          header,
        );
        if (!imported || delimiter !== ';' || context !== 'top')
          fail('GTK_IMPORT', 'Use a quoted local CSS import without conditions.');
        if (enabled) declarations.push(...importColors(imported[1] ?? imported[2]));
        at++;
        continue;
      }
      if (delimiter === '}') fail('GTK_CSS', 'Unexpected closing brace.');
      if (delimiter === '{') {
        const body = ++at;
        let nesting = 1;
        quote = '';
        for (; at < end; at++) {
          const ch = css[at];
          if (quote) {
            if (ch === '\\') at++;
            else if (ch === quote) quote = '';
            continue;
          }
          if (ch === '"' || ch === "'") quote = ch;
          else if (ch === '{') {
            if (++nesting + depth > LIMITS.depth)
              fail('GTK_DEPTH', 'Stylesheet nesting limit exceeded.');
          } else if (ch === '}' && !--nesting) break;
        }
        if (nesting) fail('GTK_CSS', 'Unclosed CSS rule.');
        const media = /^@media\s*\(\s*prefers-color-scheme\s*:\s*(light|dark)\s*\)$/i.exec(header);
        if (media) {
          if (format === 'gtk3')
            fail('GTK_CSS', 'GTK 3 palettes cannot use prefers-color-scheme media rules.');
          const choice = media[1].toLowerCase() as Variant;
          variants.add(choice);
          scan(body, at, 'top', enabled && choice === variant, depth + 1);
        } else if (
          (scope
            ? scope.specificity(header)
            : header === ':root' || header === '*'
              ? 1
              : undefined) !== undefined
        )
          scan(
            body,
            at,
            'properties',
            enabled,
            depth + 1,
            scope ? scope.specificity(header)! : header === ':root' ? 1 : 0,
          );
        else if (
          !scope?.ignoreScoped &&
          /@define-color|(?:^|[;{])\s*--[\w-]+\s*:/m.test(css.slice(body, at))
        )
          fail(
            'GTK_SCOPE',
            'Palette colors must be global (:root or *), or in a light/dark color-scheme media rule.',
          );
        // Ordinary widget styling is outside a palette conversion.
        at++;
        continue;
      }
      const defined = /^@define-color\s+([\w-]+)\s+([\s\S]+)$/i.exec(header);
      const property =
        context === 'properties' ? /^(--[\w-]+)\s*:\s*([\s\S]+)$/.exec(header) : null;
      if (defined || property) {
        if (defined && delimiter !== ';')
          fail('GTK_CSS', 'A named color declaration must end with a semicolon.');
        if (property && format === 'gtk3')
          fail('GTK_CSS', 'CSS variables require GTK 4.16 or newer.');
        const expression = (defined ?? property)![2];
        const important = !!property && /!\s*important\s*$/i.test(expression);
        if (enabled)
          declarations.push({
            key: defined ? (format === 'gtk3' ? defined[1] : `@${defined[1]}`) : property![1],
            expression: important
              ? expression.replace(/!\s*important\s*$/i, '').trim()
              : expression,
            line: lineAt(begin),
            important,
            specificity: property ? specificity : 0,
          });
      } else if (/^@define-color\b/i.test(header))
        fail('GTK_CSS', 'Invalid named color declaration.');
      at++;
    }
  }
  scan(0, css.length, 'top', true);
  return { declarations, variants: variants.size ? (['light', 'dark'] as Variant[]) : undefined };
}
