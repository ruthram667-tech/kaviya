/**
 * Single shared requestAnimationFrame hub for all canvases.
 * Automatically pauses when the tab is hidden (`visibilitychange`)
 * and caps `dt` to prevent huge jumps after tab switching.
 */

export type RafSubscriber = (now: number, dt: number) => void;

class SharedRafHub {
  private subscribers = new Set<RafSubscriber>();
  private rafId = 0;
  private lastTime = 0;
  private listening = false;

  private onVisibility = () => {
    if (document.hidden) {
      if (this.rafId) {
        cancelAnimationFrame(this.rafId);
        this.rafId = 0;
      }
    } else if (this.subscribers.size > 0 && !this.rafId) {
      this.lastTime = performance.now();
      this.rafId = requestAnimationFrame(this.tick);
    }
  };

  private tick = (now: number) => {
    if (document.hidden) {
      this.rafId = 0;
      return;
    }
    const dt = Math.min(Math.max((now - this.lastTime) / 1000, 0.001), 0.05);
    this.lastTime = now;

    this.subscribers.forEach((cb) => {
      cb(now, dt);
    });

    if (this.subscribers.size > 0) {
      this.rafId = requestAnimationFrame(this.tick);
    } else {
      this.rafId = 0;
    }
  };

  public subscribe(cb: RafSubscriber): () => void {
    if (typeof window === 'undefined') return () => {};

    if (!this.listening) {
      document.addEventListener('visibilitychange', this.onVisibility);
      this.listening = true;
    }

    this.subscribers.add(cb);

    if (!document.hidden && !this.rafId) {
      this.lastTime = performance.now();
      this.rafId = requestAnimationFrame(this.tick);
    }

    return () => {
      this.subscribers.delete(cb);
      if (this.subscribers.size === 0 && this.rafId) {
        cancelAnimationFrame(this.rafId);
        this.rafId = 0;
      }
    };
  }
}

export const rafHub = new SharedRafHub();
