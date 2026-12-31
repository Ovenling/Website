import { afterEach, describe, expect, it, vi } from 'vitest';
import { WorkerClient } from '../../src/session/worker-client';
import type { Response, Request } from '../../src/worker/protocol';
import type { Job } from '../../src/core/types';

vi.mock('../../src/worker/conversion.worker?worker&inline', () => ({ default: class {} }));
class FakeWorker {
  onmessage: ((e: MessageEvent<Response>) => void) | null = null;
  onerror: (() => void) | null = null;
  messages: Request[] = [];
  terminate = vi.fn();
  postMessage(request: Request) {
    this.messages.push(request);
  }
  deliver(response: Response) {
    this.onmessage?.({ data: response } as MessageEvent<Response>);
  }
}
const job = {} as Job;
function setup() {
  const workers: FakeWorker[] = [],
    receive = vi.fn();
  const client = new WorkerClient(receive, () => {
    const worker = new FakeWorker();
    workers.push(worker);
    return worker as unknown as Worker;
  });
  client.start();
  return { workers, receive, client };
}
afterEach(() => vi.useRealTimers());
describe('worker lifecycle and stale results', () => {
  it('terminates synchronous work and keeps only the newest pending revision', () => {
    const { client, workers, receive } = setup();
    workers[0].deliver({ type: 'ready' });
    client.submit({ type: 'convert', job });
    const old = workers[0].messages[0];
    client.invalidate();
    client.submit({ type: 'convert', job });
    client.invalidate();
    client.submit({ type: 'convert', job: { ...job, rootId: 'latest' } });
    expect(workers[0].terminate).toHaveBeenCalledOnce();
    expect(workers).toHaveLength(2);
    workers[0].deliver({
      type: 'error',
      id: old.id,
      revision: old.revision,
      diagnostic: { code: 'TEST', severity: 'error', message: 'stale' },
    });
    workers[0].onerror?.();
    expect(receive).toHaveBeenCalledTimes(1);
    workers[1].deliver({ type: 'ready' });
    expect(workers[1].messages).toHaveLength(1);
    expect(workers[1].messages[0].job.rootId).toBe('latest');
    const current = workers[1].messages[0];
    workers[1].deliver({
      type: 'error',
      id: current.id,
      revision: old.revision,
      diagnostic: { code: 'TEST', severity: 'error', message: 'wrong revision' },
    });
    expect(receive).toHaveBeenCalledTimes(1);
    workers[1].deliver({
      type: 'error',
      id: current.id,
      revision: current.revision,
      diagnostic: { code: 'TEST', severity: 'error', message: 'current' },
    });
    expect(receive).toHaveBeenLastCalledWith(
      expect.objectContaining({ diagnostic: expect.objectContaining({ message: 'current' }) }),
    );
    client.stop();
  });
  it('bounds startup and job duration, and can restart after a watchdog failure', () => {
    vi.useFakeTimers();
    const { client, workers, receive } = setup();
    vi.advanceTimersByTime(5000);
    expect(workers[0].terminate).toHaveBeenCalledOnce();
    expect(receive).toHaveBeenLastCalledWith(
      expect.objectContaining({
        type: 'error',
        diagnostic: expect.objectContaining({ code: 'WORKER_FAILURE' }),
      }),
    );
    client.start();
    workers[1].deliver({ type: 'ready' });
    client.submit({ type: 'convert', job });
    vi.advanceTimersByTime(5000);
    expect(workers[1].terminate).toHaveBeenCalledOnce();
    client.stop();
  });
});
