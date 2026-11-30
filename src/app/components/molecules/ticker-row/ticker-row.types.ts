export type FlashDirection = 'up' | 'down';

/** One pair of the price table */
export interface TickerPrice {
  pair: string;
  price: number;
  /** Price the 24h change is counted from */
  open: number;
  history: number[];
  flash: FlashDirection | null;
}
