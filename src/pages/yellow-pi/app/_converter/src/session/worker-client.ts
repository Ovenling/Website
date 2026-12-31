import ConversionWorker from '../worker/conversion.worker?worker&inline';
import type { Request, Response } from '../worker/protocol';

type Work = Omit<Request, 'id' | 'revision'>;

export class WorkerClient {
  private worker?: Worker;
  private timer?: ReturnType<typeof setTimeout>;
  private id = 0;
  private revision = 0;
  private ready = false;
  private active = false;
  private pending?: Work;
  constructor(
    private receive: (response: Response) => void,
    private createWorker: () => Worker = () => new ConversionWorker(),
  ) {}
  start() {
    this.stop();
    this.boot(true);
  }
  private boot(notifyReady: boolean) {
    try {
      const worker = this.createWorker();
      this.worker = worker;
      worker.onmessage = (event: MessageEvent<Response>) => {
        if (this.worker !== worker) return;
        const response = event.data;
        if (response.type === 'ready') {
          this.ready = true;
          clearTimeout(this.timer);
          if (notifyReady) this.receive(response);
          const pending = this.pending;
          this.pending = undefined;
          if (pending) this.dispatch(pending);
          return;
        }
        if (response.revision !== this.revision || response.id !== this.id) return;
        this.active = false;
        clearTimeout(this.timer);
        this.receive(response);
      };
      worker.onerror = () => {
        if (this.worker === worker)
          this.failed('The converter stopped. Select “Retry converter” to restart it.');
      };
      this.timer = setTimeout(
        () => this.failed('The converter took more than five seconds to start. Try again.'),
        5000,
      );
    } catch {
      this.failed(
        'Your browser couldn’t start the converter. Try again or use a different browser.',
      );
    }
  }
  submit(request: Work) {
    if (this.active) this.invalidate();
    if (!this.worker) return;
    if (!this.ready) {
      this.pending = request;
      return;
    }
    this.dispatch(request);
  }
  private dispatch(request: Work) {
    this.active = true;
    clearTimeout(this.timer);
    this.worker!.postMessage({ ...request, id: ++this.id, revision: ++this.revision });
    this.timer = setTimeout(
      () => this.failed('The conversion took more than five seconds. Try a smaller theme file.'),
      5000,
    );
  }
  invalidate() {
    this.revision++;
    this.pending = undefined;
    if (this.active) {
      clearTimeout(this.timer);
      this.worker?.terminate();
      this.worker = undefined;
      this.ready = false;
      this.active = false;
      // Synchronous parsers cannot service cancel messages. Recreate from the
      // inline bundle and dispatch only the latest request after its handshake.
      this.boot(false);
    }
  }
  stop() {
    this.ready = false;
    this.active = false;
    this.pending = undefined;
    this.revision++;
    clearTimeout(this.timer);
    this.worker?.terminate();
    this.worker = undefined;
  }
  private failed(message: string) {
    this.stop();
    this.receive({
      type: 'error',
      id: this.id,
      revision: this.revision,
      diagnostic: { code: 'WORKER_FAILURE', severity: 'error', message },
    });
  }
}
