/**
 * Progressive frame loader for scroll-driven image sequences.
 *
 * - Fetches every frame as a compressed Blob: first the frames right around the current
 *   position, then the whole sequence coarse-to-fine (every 32nd frame, then 16th, 8th, …),
 *   so a fast scroll or a jump anywhere always has a nearby frame to show instead of stalling
 *   on slow connections.
 * - Decodes with createImageBitmap (off the main thread) only a window of frames
 *   around the current position, sized to a memory budget, and closes the rest.
 *   Decoded 1600×900 frames are ~5.8 MB each, so decoding all of them would cost
 *   hundreds of MB of memory.
 * - `nearest()` always returns something drawable so scrubbing never blocks.
 */
export class FrameStore {
  private readonly urls: string[];
  private readonly blobs: (Blob | null)[];
  private readonly attempts: number[];
  private readonly fetching = new Set<number>();
  private readonly bitmaps = new Map<number, ImageBitmap>();
  private readonly decoding = new Set<number>();
  private readonly abort = new AbortController();
  private readonly windowSize: number;
  private focus = 0;
  private dir = 1;
  private destroyed = false;
  private fetchedCount = 0;

  static FETCH_CONCURRENCY = 8;
  /** Frames this close (ahead) to the current position are fetched before anything else. */
  static NEAR = 12;
  static DECODE_CONCURRENCY = 3;

  constructor(
    urls: string[],
    frameBytes: number,
    budgetBytes: number,
    private readonly onChange: () => void,
  ) {
    this.urls = urls;
    this.blobs = new Array(urls.length).fill(null);
    this.attempts = new Array(urls.length).fill(0);
    this.windowSize = Math.max(8, Math.min(urls.length, Math.floor(budgetBytes / frameBytes)));
  }

  get count() {
    return this.urls.length;
  }

  get loadedFraction() {
    return this.fetchedCount / this.urls.length;
  }

  start(initialIndex = 0) {
    this.focus = initialIndex;
    this.pump();
  }

  setFocus(index: number, dir: number) {
    const i = Math.max(0, Math.min(this.urls.length - 1, index));
    if (i === this.focus && dir === this.dir) return;
    this.focus = i;
    if (dir !== 0) this.dir = dir > 0 ? 1 : -1;
    this.evict();
    this.pump();
  }

  has(index: number) {
    return this.bitmaps.has(index);
  }

  get(index: number) {
    return this.bitmaps.get(index);
  }

  /** Closest decoded frame to `index`, preferring frames behind the scroll direction. */
  nearest(index: number): { index: number; bitmap: ImageBitmap } | null {
    const exact = this.bitmaps.get(index);
    if (exact) return { index, bitmap: exact };
    for (let k = 1; k < this.urls.length; k++) {
      const behind = index - k * this.dir;
      const b1 = this.bitmaps.get(behind);
      if (b1) return { index: behind, bitmap: b1 };
      const ahead = index + k * this.dir;
      const b2 = this.bitmaps.get(ahead);
      if (b2) return { index: ahead, bitmap: b2 };
    }
    return null;
  }

  destroy() {
    this.destroyed = true;
    this.abort.abort();
    for (const bmp of this.bitmaps.values()) bmp.close();
    this.bitmaps.clear();
  }

  // ---------------------------------------------------------------------------

  /** Lower is more urgent. Frames in the scroll direction rank ahead of frames behind. */
  private score(i: number) {
    const d = (i - this.focus) * this.dir;
    return d >= 0 ? d : -d * 1.6;
  }

  private inWindow(i: number) {
    const ahead = Math.ceil(this.windowSize * 0.62);
    const behind = this.windowSize - ahead;
    const d = (i - this.focus) * this.dir;
    return d >= -behind && d <= ahead;
  }

  private evict() {
    for (const [i, bmp] of this.bitmaps) {
      if (!this.inWindow(i)) {
        bmp.close();
        this.bitmaps.delete(i);
      }
    }
  }

  /** Fetch priority: nearby frames first, then coarse-to-fine across the whole sequence. */
  private fetchScore(i: number) {
    const d = this.score(i);
    if (d <= FrameStore.NEAR) return d;
    let level = 5;
    for (const [n, l] of [[32, 0], [16, 1], [8, 2], [4, 3], [2, 4]] as const) {
      if (i % n === 0) {
        level = l;
        break;
      }
    }
    return 1000 * (level + 1) + d;
  }

  private pickBest(pred: (i: number) => boolean, scoreFn: (i: number) => number = (i) => this.score(i)) {
    let best = -1;
    let bestScore = Infinity;
    for (let i = 0; i < this.urls.length; i++) {
      if (!pred(i)) continue;
      const s = scoreFn(i);
      if (s < bestScore) {
        bestScore = s;
        best = i;
      }
    }
    return best;
  }

  private pump() {
    if (this.destroyed) return;

    while (this.decoding.size < FrameStore.DECODE_CONCURRENCY) {
      const i = this.pickBest(
        (j) => this.blobs[j] !== null && !this.bitmaps.has(j) && !this.decoding.has(j) && this.inWindow(j),
      );
      if (i < 0) break;
      this.decode(i);
    }

    // The first frame downloads alone so it is not slowed down by the rest on slow connections.
    const limit = this.fetchedCount === 0 ? 1 : FrameStore.FETCH_CONCURRENCY;
    while (this.fetching.size < limit) {
      const i = this.pickBest(
        (j) => this.blobs[j] === null && !this.fetching.has(j) && this.attempts[j] < 3,
        (j) => this.fetchScore(j),
      );
      if (i < 0) break;
      this.fetchFrame(i);
    }
  }

  private async fetchFrame(i: number) {
    this.fetching.add(i);
    this.attempts[i]++;
    try {
      const res = await fetch(this.urls[i], { signal: this.abort.signal });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const blob = await res.blob();
      if (this.destroyed) return;
      this.blobs[i] = blob;
      this.fetchedCount++;
    } catch {
      if (this.destroyed) return;
    } finally {
      this.fetching.delete(i);
    }
    this.pump();
  }

  private async decode(i: number) {
    const blob = this.blobs[i];
    if (!blob) return;
    this.decoding.add(i);
    try {
      const bmp = await createImageBitmap(blob);
      if (this.destroyed || !this.inWindow(i)) {
        bmp.close();
      } else {
        this.bitmaps.set(i, bmp);
        this.onChange();
      }
    } catch {
      // Corrupt blob: drop it so it is fetched again.
      this.blobs[i] = null;
      this.fetchedCount--;
    } finally {
      this.decoding.delete(i);
    }
    this.pump();
  }
}
