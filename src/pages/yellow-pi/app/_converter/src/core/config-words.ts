import { fail } from './types';
// Inert config tokenization only: no substitutions, expansion, or execution.
export function configWords(text: string): string[] {
  const words: string[] = [];
  let word = '',
    quote = '',
    started = false;
  for (let i = 0; i < text.length; i++) {
    const c = text[i];
    if (c === '\\' && quote !== "'") {
      if (text[i + 1] === '\n') {
        i++;
        continue;
      }
      word += text[++i] ?? '';
      started = true;
      continue;
    }
    if (quote) {
      if (c === quote) quote = '';
      else word += c;
      started = true;
      continue;
    }
    if (c === '"' || c === "'") {
      quote = c;
      started = true;
      continue;
    }
    if (c === '#' && !started) {
      while (i < text.length && text[i] !== '\n') i++;
      continue;
    }
    if (/\s/.test(c)) {
      if (started) {
        words.push(word);
        word = '';
        started = false;
      }
      continue;
    }
    word += c;
    started = true;
  }
  if (quote) fail('CONFIG_QUOTE', 'Close the quoted color setting.');
  if (started) words.push(word);
  return words;
}
