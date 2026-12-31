import type { Conversion, Diagnostic, Job } from '../core/types';
export type Request = { id: number; revision: number; type: 'convert'; job: Job };
export type Response =
  | { type: 'ready' }
  | ({ id: number; revision: number } & (
      | { type: 'result'; result: Conversion }
      | { type: 'error'; diagnostic: Diagnostic }
    ));
