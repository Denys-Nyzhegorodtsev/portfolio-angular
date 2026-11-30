// Types
import type { Framework } from '@/config/frameworks';

/** One framework as the switcher shows it */
export interface FrameworkItem extends Framework {
  /** This build */
  active: boolean;
  /** The same page in the other build; none for this build or one that isn't ready */
  href: string | null;
  hint: string;
}
