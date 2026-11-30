/**
 * The story the converter demo tells:
 * 1. a raw SVG as a design tool exports it,
 * 2. the same icon used as an SVGForce component,
 * 3. its props changing one step at a time, with the preview following.
 *
 * Prop names follow the public examples on svgforce.dev/examples.
 */

export interface IconProps {
  size: number;
  variant: 'original' | 'solid' | 'gradient';
  color?: string;
  gradientDirection?: 'horizontal' | 'vertical';
  gradientType?: 'linear' | 'radial';
  colorFirst?: string;
  colorSecond?: string;
  opacity?: number;
  animate?: boolean;
  animationDuration?: number;
}

export interface Step {
  /** Short caption under the preview */
  label: string;
  props: IconProps;
}

export const RAW_SVG = `<?xml version="1.0" encoding="UTF-8"?>
<svg width="100px" height="100px" viewBox="0 0 100 100" version="1.1"
     xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
  <title>heart-gradient</title>
  <defs>
    <linearGradient x1="0%" y1="0%" x2="100%" y2="100%" id="linearGradient-1">
      <stop stop-color="#FF5F6D" offset="0%"></stop>
      <stop stop-color="#FFC371" offset="100%"></stop>
    </linearGradient>
  </defs>
  <g id="Page-1" stroke="none" stroke-width="1" fill="none" fill-rule="evenodd">
    <g id="Icons" transform="translate(0.000000, 0.000000)">
      <path d="M50,88 C20,66 6,48 6,31 C6,18 16,8 29,8 C38,8 45,13 50,20
               C55,13 62,8 71,8 C84,8 94,18 94,31 C94,48 80,66 50,88 Z"
            id="heart" fill="url(#linearGradient-1)"></path>
    </g>
  </g>
</svg>`;

export const STEPS: Step[] = [
  { label: 'original', props: { size: 64, variant: 'original' } },
  { label: 'solid', props: { size: 64, variant: 'solid', color: '#ec4899' } },
  {
    label: 'horizontal',
    props: {
      size: 64,
      variant: 'gradient',
      gradientDirection: 'horizontal',
      colorFirst: '#3B82F6',
      colorSecond: '#9911ac',
    },
  },
  {
    label: 'vertical',
    props: {
      size: 64,
      variant: 'gradient',
      gradientDirection: 'vertical',
      colorFirst: '#8b5cf6',
      colorSecond: '#ec4899',
    },
  },
  {
    label: 'radial',
    props: {
      size: 64,
      variant: 'gradient',
      gradientType: 'radial',
      colorFirst: '#ff4500',
      colorSecond: '#ffcc00',
    },
  },
  {
    label: 'size 112',
    props: {
      size: 112,
      variant: 'gradient',
      gradientType: 'radial',
      colorFirst: '#ff4500',
      colorSecond: '#ffcc00',
    },
  },
  {
    label: 'opacity 0.5',
    props: {
      size: 112,
      variant: 'gradient',
      gradientType: 'radial',
      colorFirst: '#ff4500',
      colorSecond: '#ffcc00',
      opacity: 0.5,
    },
  },
  {
    label: 'animate',
    props: {
      size: 112,
      variant: 'gradient',
      colorFirst: '#3B82F6',
      colorSecond: '#9911ac',
      animate: true,
      animationDuration: 3,
    },
  },
];

const attr = (k: string, v: unknown) =>
  typeof v === 'string' ? `    ${k}="${v}"` : v === true ? `    ${k}` : `    ${k}={${v}}`;

/** The usage code for one step: the same JSX with that step's props. */
export function usageCode(p: IconProps) {
  const lines = Object.entries({ name: 'heart-gradient', ...p })
    .filter(([, v]) => v !== undefined)
    .map(([k, v]) => attr(k, v));
  return `// Icon is the component SVGForce generated from heart-gradient.svg
import { Icon } from '@/components/Icon'

export const Like = () => (
  <Icon
${lines.join('\n')}
  />
)`;
}

export const FILES = [
  { id: 'svg', file: 'heart-gradient.svg', lang: 'markup' },
  { id: 'tsx', file: 'Like.tsx', lang: 'tsx' },
] as const;
