// Types
import type { IconProps } from '@/content/snippets';

export type PreviewIcon = IconProps;

/** How the heart is filled */
export interface Paint {
  type: 'solid' | 'linear' | 'radial';
  from: string;
  to: string;
  /** Where a linear gradient ends */
  x2: number;
  y2: number;
}

export interface GradientStop {
  offset: number;
  color: string;
  /** Colours the stop goes through when the icon is animated */
  cycle: string;
}
