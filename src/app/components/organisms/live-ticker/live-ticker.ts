// Libraries
import { Component, input, signal } from '@angular/core';
import { inBrowser } from '@/lib/in-browser';
import { prefersReducedMotion } from '@/lib/motion';

// Components
import { ColorDot } from '@/components/atoms/color-dot/color-dot';
import { TickerRow } from '@/components/molecules/ticker-row/ticker-row';

// Types
import type { TickerItem, TickerSeed } from './live-ticker.types';

const SEED: TickerSeed[] = [
  ['BTC/USDT', 96420],
  ['ETH/USDT', 3412.5],
  ['SOL/USDT', 212.34],
  ['TON/USDT', 6.182],
  ['XRP/USDT', 1.4231],
];

const START = SEED.map(([pair, v]): TickerItem => ({
  pair,
  price: v,
  open: v,
  history: Array.from({ length: 24 }, (_, i) => v * (1 + Math.sin(i / 3 + v) * 0.004)),
  flash: null,
  flashKey: 0,
}));

/** The row after one price change of `factor`. */
function tick(row: TickerItem, factor: number): TickerItem {
  const price = row.price * factor;
  return {
    ...row,
    price,
    flash: price >= row.price ? 'up' : 'down',
    flashKey: row.flashKey + 1,
    history: [...row.history.slice(1), price],
  };
}

/**
 * A fake price stream. In production this would be a WebSocket; here a timer
 * pushes a tick to one row every 1.6–3 s (never the same row twice in a row),
 * calm enough to read. Tracking the row by its tick restarts its flash.
 */
@Component({
  selector: 'app-live-ticker',
  imports: [ColorDot, TickerRow],
  host: { 'data-inspect': 'ticker' },
  templateUrl: './live-ticker.html',
  styleUrl: './live-ticker.scss',
})
export class LiveTicker {
  readonly connected = input.required<string>();
  readonly head = input.required<string[]>();
  readonly note = input.required<string>();

  protected readonly rows = signal(START);
  protected readonly rate = signal(0);

  constructor() {
    inBrowser(() => {
      if (!prefersReducedMotion()) return this.stream();
      return;
    });
  }

  /** Starts the ticks; returns a function that stops them. */
  private stream() {
    let last = -1;
    let count = 0;
    let timer: ReturnType<typeof setTimeout>;

    const loop = () => {
      if (!document.hidden) {
        let i = Math.floor(Math.random() * (START.length - 1));
        if (i >= last && last >= 0) i++; // skip the row that just changed
        last = i;
        const factor = 1 + (Math.random() - 0.49) * 0.003;
        this.rows.update((list) => list.map((row, n) => (n === i ? tick(row, factor) : row)));
        count++;
      }
      timer = setTimeout(loop, 1600 + Math.random() * 1400);
    };
    timer = setTimeout(loop);

    // average over 5 s, since a tick or none per second reads as 0/1 noise
    const meter = setInterval(() => {
      this.rate.set(Math.round((count / 5) * 10) / 10);
      count = 0;
    }, 5000);

    return () => {
      clearTimeout(timer);
      clearInterval(meter);
    };
  }
}
