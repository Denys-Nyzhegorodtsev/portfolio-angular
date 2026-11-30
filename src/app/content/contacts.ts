// Types
import type { IconName } from '@/lib/icons';

/** Contacts and social links, shared by the contact section and the footer. */
export const EMAIL = 'denys.nyzhehorodtsev@gmail.com';

export const LINKS = [
  {
    label: 'Telegram',
    handle: '@shtrobnik',
    href: 'https://t.me/shtrobnik',
    icon: 'telegram',
  },
  {
    label: 'LinkedIn',
    handle: 'in/denys-nyzhehorodtsev',
    href: 'https://linkedin.com/in/denys-nyzhehorodtsev',
    icon: 'linkedin',
  },
  {
    label: 'GitHub',
    handle: 'shtobnik',
    href: 'https://github.com/shtobnik',
    icon: 'github',
  },
] as const satisfies readonly { label: string; handle: string; href: string; icon: IconName }[];
