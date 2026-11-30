// Libraries
import { Service, signal } from '@angular/core';

/**
 * State of Inspect mode, shared by the nav button, the hero button and the
 * panel. Any element with `data-inspect="<key>"` can be inspected; the key
 * maps to source files in inspect/registry.ts.
 */
@Service()
export class Inspect {
  private readonly _on = signal(false);
  private readonly _current = signal<string | null>(null);
  private readonly _pinned = signal(false);

  readonly on = this._on.asReadonly();
  /** `data-inspect` key of the selected block */
  readonly current = this._current.asReadonly();
  readonly pinned = this._pinned.asReadonly();

  toggle(on = !this._on()) {
    this._on.set(on);
    if (on) return;
    this._current.set(null);
    this._pinned.set(false);
  }

  /** Opens Inspect mode with a block already selected and pinned. */
  open(key: string) {
    this._on.set(true);
    this._current.set(key);
    this._pinned.set(true);
  }

  select(key: string) {
    this._current.set(key);
  }

  pin(pinned: boolean) {
    this._pinned.set(pinned);
  }
}
