// Libraries
import { Component, computed, input } from '@angular/core';

@Component({
  selector: 'svg[appSparkLine]',
  host: { viewBox: '0 0 70 22', 'aria-hidden': 'true' },
  template: `
    <svg:polyline
      [attr.points]="points()"
      fill="none"
      [attr.stroke]="color()"
      stroke-width="1.5"
      stroke-linejoin="round"
    />
  `,
  styleUrl: './spark-line.scss',
})
export class SparkLine {
  readonly values = input.required<number[]>();

  protected readonly color = computed(() =>
    this.values().at(-1)! >= this.values()[0] ? 'var(--up)' : 'var(--down)',
  );

  /** The series scaled into a 70 × 22 box with 1px padding */
  protected readonly points = computed(() => {
    const values = this.values();
    const min = Math.min(...values);
    const range = Math.max(...values) - min || 1;
    return values
      .map(
        (n, i) =>
          `${((i / (values.length - 1)) * 68 + 1).toFixed(1)},${(21 - ((n - min) / range) * 20).toFixed(1)}`,
      )
      .join(' ');
  });
}
