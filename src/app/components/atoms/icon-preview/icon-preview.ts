// Libraries
import { NgTemplateOutlet } from '@angular/common';
import { Component, computed, input } from '@angular/core';
import { uniqueId } from '@/lib/unique-id';

// Types
import type { GradientStop, Paint, PreviewIcon } from './icon-preview.types';

// the colours of the source SVG, used by variant="original"
const ORIGINAL = { from: '#FF5F6D', to: '#FFC371' };

function paintOf(p: PreviewIcon): Paint {
  if (p.variant === 'solid')
    return { type: 'solid', from: p.color ?? '#000', to: '', x2: 0, y2: 0 };
  if (p.variant === 'original') return { type: 'linear', ...ORIGINAL, x2: 1, y2: 1 };
  const from = p.colorFirst ?? ORIGINAL.from;
  const to = p.colorSecond ?? ORIGINAL.to;
  if (p.gradientType === 'radial') return { type: 'radial', from, to, x2: 0, y2: 0 };
  const vertical = p.gradientDirection === 'vertical';
  return { type: 'linear', from, to, x2: vertical ? 0 : 1, y2: vertical ? 1 : 0 };
}

/**
 * Renders the demo heart the way an SVGForce <Icon> would with these props,
 * so the preview changes as the code in ConverterDemo changes.
 */
@Component({
  selector: 'svg[appIconPreview]',
  imports: [NgTemplateOutlet],
  host: {
    viewBox: '0 0 100 100',
    role: 'img',
    '[attr.aria-label]': 'label()',
    '[style.width.px]': 'icon().size',
    '[style.height.px]': 'icon().size',
    '[style.opacity]': 'icon().opacity ?? 1',
  },
  templateUrl: './icon-preview.html',
  styleUrl: './icon-preview.scss',
})
export class IconPreview {
  readonly icon = input.required<PreviewIcon>();
  readonly label = input.required<string>();

  protected readonly id = uniqueId('heart');
  protected readonly paint = computed(() => paintOf(this.icon()));
  protected readonly stops = computed<GradientStop[]>(() => {
    const { from, to } = this.paint();
    return [
      { offset: 0, color: from, cycle: `${from};${to};${from}` },
      { offset: 1, color: to, cycle: `${to};${from};${to}` },
    ];
  });
  protected readonly duration = computed(() => `${this.icon().animationDuration ?? 3}s`);
  protected readonly fill = computed(() =>
    this.paint().type === 'solid' ? this.paint().from : `url(#${this.id})`,
  );
}
