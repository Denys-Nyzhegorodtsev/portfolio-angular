/**
 * Every line icon on the page: a 24×24 box, drawn with a 2 px stroke.
 * <svg appIcon name="…"> draws it.
 */
interface IconShape {
  path: string;
  rect?: { x: number; y: number; width: number; height: number; rx: number };
  circle?: { cx: number; cy: number; r: number };
  /** Sharp corners, for arrows */
  miter?: boolean;
}

export type IconName =
  | 'email'
  | 'telegram'
  | 'linkedin'
  | 'github'
  | 'fileDownload'
  | 'download'
  | 'arrowRight'
  | 'code'
  | 'inspect'
  | 'close'
  | 'chevronDown'
  | 'sun'
  | 'moon';

export const ICONS: Record<IconName, IconShape> = {
  email: {
    rect: { x: 3, y: 5, width: 18, height: 14, rx: 2 },
    path: 'm3 7 9 6 9-6',
  },
  telegram: { path: 'M21 4 3 11l6 2 2 6 3-4 5 4z' },
  linkedin: {
    rect: { x: 3, y: 3, width: 18, height: 18, rx: 3 },
    path: 'M8 10v7M8 7v.01M12 17v-4a2 2 0 0 1 4 0v4M12 10v7',
  },
  github: {
    path: 'M9 19c-4 1.5-4-2-6-2.5M15 21v-3.5a3 3 0 0 0-1-2.5c3 0 6-1.5 6-6a4.6 4.6 0 0 0-1.3-3.2 4.2 4.2 0 0 0-.1-3.2s-1-.3-3.4 1.3a11.6 11.6 0 0 0-6.2 0C6.6 2.3 5.6 2.6 5.6 2.6a4.2 4.2 0 0 0-.1 3.2A4.6 4.6 0 0 0 4.2 9c0 4.5 3 6 6 6a3 3 0 0 0-1 2.5V21',
  },
  fileDownload: {
    path: 'M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8zM14 3v5h5M12 11v6M9 14l3 3 3-3',
  },
  download: { path: 'M12 4v11M7 10l5 5 5-5M5 20h14' },
  arrowRight: { path: 'M5 12h14M13 6l6 6-6 6', miter: true },
  code: { path: 'm8 7-5 5 5 5M16 7l5 5-5 5' },
  inspect: { path: 'm8 7-5 5 5 5M16 7l5 5-5 5M14 4l-4 16' },
  close: { path: 'M6 6l12 12M18 6 6 18' },
  chevronDown: { path: 'm6 9 6 6 6-6' },
  sun: {
    circle: { cx: 12, cy: 12, r: 4.2 },
    path: 'M12 2v2.5M12 19.5V22M4.9 4.9l1.8 1.8M17.3 17.3l1.8 1.8M2 12h2.5M19.5 12H22M4.9 19.1l1.8-1.8M17.3 6.7l1.8-1.8',
  },
  moon: { path: 'M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5z' },
};
