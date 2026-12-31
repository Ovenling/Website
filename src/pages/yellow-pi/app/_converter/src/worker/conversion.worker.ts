import { convert } from '../core/engine';
import { ThemeError } from '../core/types';
import type { Request, Response } from './protocol';
const send = (message: Response) => self.postMessage(message);
self.onmessage = (event: MessageEvent<Request>) => {
  const { id, revision } = event.data;
  try {
    send({ type: 'result', id, revision, result: convert(event.data.job) });
  } catch (error) {
    send({
      type: 'error',
      id,
      revision,
      diagnostic:
        error instanceof ThemeError
          ? error.diagnostic
          : {
              code: 'CONVERSION_FAILURE',
              severity: 'error',
              message:
                'Couldn’t convert this theme. Your original file is still open, so you can try again.',
            },
    });
  }
};
send({ type: 'ready' });
