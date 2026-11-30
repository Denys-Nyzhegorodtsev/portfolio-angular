// Libraries
import { Component, computed, input } from '@angular/core';

// Components
import { MarqueeItem } from '@/components/atoms/marquee-item/marquee-item';

@Component({
  selector: 'app-tech-marquee',
  imports: [MarqueeItem],
  host: { 'data-inspect': 'marquee', '[attr.aria-label]': 'label()' },
  template: `
    <div class="track">
      @for (item of twice(); track $index) {
        <app-marquee-item
          [label]="item"
          [attr.aria-hidden]="$index >= items().length ? 'true' : null"
        />
      }
    </div>
  `,
  styleUrl: './tech-marquee.scss',
})
export class TechMarquee {
  readonly items = input.required<string[]>();
  readonly label = input<string>();

  /** The track scrolls by half its width and loops */
  protected readonly twice = computed(() => [...this.items(), ...this.items()]);
}
