// Types
import type { Content } from '@/content/types';

export type InspectUi = Content['ui'];

/** Window size: normal, minimised to the title bar, or zoomed to fill the screen */
export type WindowSize = 'normal' | 'min' | 'max';
