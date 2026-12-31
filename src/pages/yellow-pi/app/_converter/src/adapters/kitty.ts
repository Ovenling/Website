import { parseTerminalLines, serializeTerminalLines } from './terminal';
import type { InputFile, TerminalOptions, Value } from '../core/types';
export const parseKitty = (file: InputFile) => parseTerminalLines(file, 'kitty');
export const serializeKitty = (
  name: string,
  values: Record<string, Value>,
  options?: TerminalOptions,
) => serializeTerminalLines(name, values, 'kitty', options);
