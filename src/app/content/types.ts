export interface Project {
  name: string;
  when: string;
  role: string;
  text: string;
  stack: string[];
  wide?: boolean;
}

export interface Content {
  seo: { title: string; description: string; imageAlt: string };
  nav: { svgforce: string; work: string; skills: string; contact: string };
  ui: {
    inspect: string;
    inspectTitle: string;
    theme: string;
    language: string;
    inspectHint: string;
    clickToPin: string;
    pinned: string;
    lines: string;
    copy: string;
    copied: string;
    close: string;
    minimize: string;
    maximize: string;
    framework: string;
    soon: string;
    here: string;
    pressI: string;
  };
  hero: {
    status: string;
    first: string;
    last: string;
    roles: string[];
    lead: string; // may contain <b>
    ctaWork: string;
    ctaSource: string;
    ctaCv: string;
    photoAlt: string;
    photoShow: string;
    photoClose: string;
    stats: { value: number; suffix?: string; label: string }[];
  };
  tech: string[];
  svgforce: {
    eyebrow: string;
    title: string;
    text: string;
    checks: string[];
    stack: string[];
    previewLabel: string;
  };
  work: {
    eyebrow: string;
    title: string;
    text: string;
    projects: Project[];
    earlier: { when: string; name: string; text: string }[];
  };
  realtime: {
    eyebrow: string;
    title: string;
    text: string;
    connected: string;
    head: [string, string, string, string];
    note: string;
  };
  skills: {
    eyebrow: string;
    title: string;
    groups: { title: string; tag: string; items: string[] }[];
  };
  contact: {
    eyebrow: string;
    title: string;
    cv: string;
    text: string;
  };
  footer: { rights: string; built: string; tagline: string; contacts: string; framework: string };
}
