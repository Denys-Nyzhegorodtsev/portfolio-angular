// Libraries
import { Component, input } from '@angular/core';

// Components
import { EmailLink } from '@/components/atoms/email-link/email-link';
import { MiniButton } from '@/components/atoms/mini-button/mini-button';
import { SectionEyebrow } from '@/components/atoms/section-eyebrow/section-eyebrow';
import { ContactCard } from '@/components/molecules/contact-card/contact-card';
import { CopyButton } from '@/components/molecules/copy-button/copy-button';

// Content
import { EMAIL, LINKS } from '@/content/contacts';
import { CV_FILES } from '@/content/cv';

// Types
import type { ContactContent, ContactUi } from './contact-section.types';

@Component({
  selector: 'section[appContactSection]',
  imports: [ContactCard, CopyButton, EmailLink, MiniButton, SectionEyebrow],
  host: { id: 'contact', class: 'flush' },
  templateUrl: './contact-section.html',
  styleUrl: './contact-section.scss',
})
export class ContactSection {
  readonly content = input.required<ContactContent>();
  readonly ui = input.required<ContactUi>();

  protected readonly email = EMAIL;
  protected readonly links = LINKS;
  protected readonly cvFiles = CV_FILES;
}
