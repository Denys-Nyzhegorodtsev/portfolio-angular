// Types
import type { TickerPrice } from '@/components/molecules/ticker-row/ticker-row.types';

/** [pair, first price] */
export type TickerSeed = readonly [string, number];

export interface TickerItem extends TickerPrice {
  /** Grows on every tick: a new row element restarts the flash */
  flashKey: number;
}
