// Types
import type { InspectBlock } from './registry.types';

/**
 * Inspect mode shows the real source of this build (the Angular one).
 * The keys below are a contract shared with the Nuxt and Next builds:
 * the same `data-inspect` key maps to that framework's own files there.
 *
 * angular.json copies src/app to /source as it is, so a source is only
 * downloaded when someone opens it.
 */
export const blocks: Record<string, InspectBlock | undefined> = {
  nav: { name: 'SiteNav', files: [
    'src/app/components/organisms/site-nav/site-nav.ts',
    'src/app/components/organisms/site-nav/site-nav.html',
    'src/app/components/organisms/site-nav/site-nav.types.ts',
    'src/app/components/organisms/site-nav/site-nav.scss',
    'src/app/components/atoms/icon-button/icon-button.ts',
    'src/app/components/atoms/icon-button/icon-button.scss',
    'src/app/components/atoms/nav-link/nav-link.ts',
    'src/app/components/atoms/nav-link/nav-link.scss',
    'src/app/components/molecules/theme-switcher/theme-switcher.ts',
    'src/app/components/molecules/theme-switcher/theme-switcher.scss',
    'src/app/services/theme-switch.ts',
    'src/app/components/molecules/lang-switcher/lang-switcher.ts',
    'src/app/config/i18n.ts',
    'src/app/components/molecules/logo/logo.ts',
    'src/app/components/molecules/logo/logo.scss',
    'src/app/lib/icons.ts',
  ] },
  framework: { name: 'FrameworkSwitcher', files: [
    'src/app/components/organisms/framework-switcher/framework-switcher.ts',
    'src/app/components/organisms/framework-switcher/framework-switcher.html',
    'src/app/components/organisms/framework-switcher/framework-switcher.types.ts',
    'src/app/components/organisms/framework-switcher/framework-switcher.scss',
    'src/app/components/molecules/framework-option/framework-option.ts',
    'src/app/components/molecules/framework-option/framework-option.types.ts',
    'src/app/components/molecules/framework-option/framework-option.scss',
    'src/app/components/atoms/framework-logo/framework-logo.ts',
    'src/app/components/atoms/framework-logo/framework-logo.html',
    'src/app/components/atoms/framework-logo/framework-logo.types.ts',
    'src/app/components/atoms/framework-logo/framework-logo.scss',
    'src/app/components/atoms/soon-badge/soon-badge.ts',
    'src/app/components/atoms/soon-badge/soon-badge.scss',
    'src/app/lib/current-path.ts',
    'src/app/config/frameworks.ts',
  ] },
  hero: { name: 'HeroSection', files: [
    'src/app/components/organisms/hero-section/hero-section.ts',
    'src/app/components/organisms/hero-section/hero-section.html',
    'src/app/components/organisms/hero-section/hero-section.types.ts',
    'src/app/components/organisms/hero-section/hero-section.scss',
    'src/app/components/molecules/status-pill/status-pill.ts',
    'src/app/components/molecules/status-pill/status-pill.scss',
    'src/app/components/atoms/rich-text/rich-text.ts',
    'src/app/components/atoms/rich-text/rich-text.scss',
    'src/app/components/atoms/vector-field/vector-field.ts',
    'src/app/components/atoms/vector-field/vector-field.types.ts',
    'src/app/components/atoms/vector-field/vector-field.scss',
  ] },
  cvMenu: { name: 'CvMenu', files: [
    'src/app/components/molecules/cv-menu/cv-menu.ts',
    'src/app/components/molecules/cv-menu/cv-menu.html',
    'src/app/components/molecules/cv-menu/cv-menu.types.ts',
    'src/app/components/molecules/cv-menu/cv-menu.scss',
    'src/app/components/atoms/magnetic-button/magnetic-button.ts',
    'src/app/components/atoms/magnetic-button/magnetic-button.types.ts',
    'src/app/components/atoms/magnetic-button/magnetic-button.scss',
    'src/app/content/cv.ts',
  ] },
  avatar: { name: 'HeroAvatar', files: [
    'src/app/components/molecules/hero-avatar/hero-avatar.ts',
    'src/app/components/molecules/hero-avatar/hero-avatar.scss',
    'src/app/components/molecules/photo-dialog/photo-dialog.ts',
    'src/app/components/molecules/photo-dialog/photo-dialog.html',
    'src/app/components/molecules/photo-dialog/photo-dialog.scss',
    'src/app/components/atoms/photo-picture/photo-picture.ts',
    'src/app/components/atoms/photo-picture/photo-picture.types.ts',
  ] },
  portrait: { name: 'HeroPortrait', files: [
    'src/app/components/molecules/hero-portrait/hero-portrait.ts',
    'src/app/components/molecules/hero-portrait/hero-portrait.scss',
    'src/app/components/atoms/photo-picture/photo-picture.ts',
    'src/app/components/atoms/photo-picture/photo-picture.types.ts',
  ] },
  typing: { name: 'TypedRole', files: [
    'src/app/components/molecules/typed-role/typed-role.ts',
    'src/app/components/molecules/typed-role/typed-role.scss',
    'src/app/lib/typing-effect.ts',
  ] },
  button: { name: 'MagneticButton', files: [
    'src/app/components/atoms/magnetic-button/magnetic-button.ts',
    'src/app/components/atoms/magnetic-button/magnetic-button.types.ts',
    'src/app/components/atoms/magnetic-button/magnetic-button.scss',
  ] },
  stats: { name: 'HeroStats', files: [
    'src/app/components/organisms/hero-stats/hero-stats.ts',
    'src/app/components/organisms/hero-stats/hero-stats.types.ts',
    'src/app/components/organisms/hero-stats/hero-stats.scss',
    'src/app/components/molecules/stat-card/stat-card.ts',
    'src/app/components/molecules/stat-card/stat-card.scss',
    'src/app/components/atoms/stat-value/stat-value.ts',
    'src/app/components/atoms/stat-value/stat-value.scss',
    'src/app/lib/count-up.ts',
  ] },
  marquee: { name: 'TechMarquee', files: [
    'src/app/components/organisms/tech-marquee/tech-marquee.ts',
    'src/app/components/organisms/tech-marquee/tech-marquee.scss',
    'src/app/components/atoms/marquee-item/marquee-item.ts',
    'src/app/components/atoms/marquee-item/marquee-item.scss',
  ] },
  converter: { name: 'ConverterDemo', files: [
    'src/app/components/organisms/converter-demo/converter-demo.ts',
    'src/app/components/organisms/converter-demo/converter-demo.html',
    'src/app/components/organisms/converter-demo/converter-demo.scss',
    'src/app/components/molecules/window-bar/window-bar.ts',
    'src/app/components/molecules/window-bar/window-bar.scss',
    'src/app/components/molecules/step-nav/step-nav.ts',
    'src/app/components/molecules/step-nav/step-nav.scss',
    'src/app/components/atoms/code-tab/code-tab.ts',
    'src/app/components/atoms/code-tab/code-tab.scss',
    'src/app/components/atoms/icon-preview/icon-preview.ts',
    'src/app/components/atoms/icon-preview/icon-preview.html',
    'src/app/components/atoms/icon-preview/icon-preview.types.ts',
    'src/app/components/atoms/icon-preview/icon-preview.scss',
    'src/app/content/snippets.ts',
    'src/app/lib/type-to.ts',
    'src/app/services/converter-story.ts',
  ] },
  svgforce: { name: 'SvgForceSection', files: [
    'src/app/components/organisms/svg-force-section/svg-force-section.ts',
    'src/app/components/organisms/svg-force-section/svg-force-section.types.ts',
    'src/app/components/organisms/svg-force-section/svg-force-section.scss',
    'src/app/components/atoms/check-item/check-item.ts',
    'src/app/components/atoms/check-item/check-item.scss',
    'src/app/components/molecules/chip-list/chip-list.ts',
    'src/app/components/molecules/chip-list/chip-list.scss',
    'src/app/components/atoms/tech-chip/tech-chip.ts',
    'src/app/components/atoms/tech-chip/tech-chip.scss',
  ] },
  work: { name: 'WorkSection', files: [
    'src/app/components/organisms/work-section/work-section.ts',
    'src/app/components/organisms/work-section/work-section.html',
    'src/app/components/organisms/work-section/work-section.types.ts',
    'src/app/components/organisms/work-section/work-section.scss',
    'src/app/components/molecules/section-head/section-head.ts',
    'src/app/components/molecules/section-head/section-head.scss',
    'src/app/components/molecules/earlier-job/earlier-job.ts',
    'src/app/components/molecules/earlier-job/earlier-job.scss',
    'src/app/content/en.ts',
  ] },
  card: { name: 'ProjectCard', files: [
    'src/app/components/molecules/project-card/project-card.ts',
    'src/app/components/molecules/project-card/project-card.types.ts',
    'src/app/components/molecules/project-card/project-card.scss',
    'src/app/components/atoms/period-label/period-label.ts',
    'src/app/components/atoms/period-label/period-label.scss',
    'src/app/components/atoms/tech-chip/tech-chip.ts',
    'src/app/components/atoms/tech-chip/tech-chip.scss',
    'src/app/lib/tilt.ts',
  ] },
  ticker: { name: 'LiveTicker', files: [
    'src/app/components/organisms/live-ticker/live-ticker.ts',
    'src/app/components/organisms/live-ticker/live-ticker.html',
    'src/app/components/organisms/live-ticker/live-ticker.types.ts',
    'src/app/components/organisms/live-ticker/live-ticker.scss',
    'src/app/components/molecules/ticker-row/ticker-row.ts',
    'src/app/components/molecules/ticker-row/ticker-row.types.ts',
    'src/app/components/molecules/ticker-row/ticker-row.scss',
    'src/app/components/atoms/price-change/price-change.ts',
    'src/app/components/atoms/price-change/price-change.scss',
    'src/app/components/atoms/spark-line/spark-line.ts',
    'src/app/components/atoms/spark-line/spark-line.scss',
  ] },
  skills: { name: 'SkillsSection', files: [
    'src/app/components/organisms/skills-section/skills-section.ts',
    'src/app/components/organisms/skills-section/skills-section.types.ts',
    'src/app/components/organisms/skills-section/skills-section.scss',
    'src/app/components/molecules/skill-card/skill-card.ts',
    'src/app/components/molecules/skill-card/skill-card.scss',
    'src/app/components/atoms/code-tag/code-tag.ts',
    'src/app/components/atoms/code-tag/code-tag.scss',
    'src/app/components/atoms/tech-chip/tech-chip.ts',
    'src/app/components/atoms/tech-chip/tech-chip.scss',
  ] },
  contact: { name: 'ContactSection', files: [
    'src/app/components/organisms/contact-section/contact-section.ts',
    'src/app/components/organisms/contact-section/contact-section.html',
    'src/app/components/organisms/contact-section/contact-section.types.ts',
    'src/app/components/organisms/contact-section/contact-section.scss',
    'src/app/components/molecules/contact-card/contact-card.ts',
    'src/app/components/molecules/contact-card/contact-card.scss',
    'src/app/components/molecules/copy-button/copy-button.ts',
    'src/app/components/atoms/mini-button/mini-button.ts',
    'src/app/components/atoms/mini-button/mini-button.types.ts',
    'src/app/components/atoms/mini-button/mini-button.scss',
    'src/app/components/atoms/app-icon/app-icon.ts',
    'src/app/content/contacts.ts',
    'src/app/content/cv.ts',
  ] },
  footer: { name: 'SiteFooter', files: [
    'src/app/components/organisms/site-footer/site-footer.ts',
    'src/app/components/organisms/site-footer/site-footer.html',
    'src/app/components/organisms/site-footer/site-footer.types.ts',
    'src/app/components/organisms/site-footer/site-footer.scss',
    'src/app/components/molecules/footer-column/footer-column.ts',
    'src/app/components/molecules/footer-column/footer-column.scss',
    'src/app/components/molecules/social-link/social-link.ts',
    'src/app/components/molecules/social-link/social-link.scss',
    'src/app/components/atoms/app-icon/app-icon.ts',
    'src/app/content/contacts.ts',
  ] },
  inspect: { name: 'InspectPanel', files: [
    'src/app/components/organisms/inspect-panel/inspect-panel.ts',
    'src/app/components/organisms/inspect-panel/inspect-panel.html',
    'src/app/components/organisms/inspect-panel/inspect-panel.types.ts',
    'src/app/components/organisms/inspect-panel/inspect-panel.scss',
    'src/app/components/molecules/window-controls/window-controls.ts',
    'src/app/components/molecules/window-controls/window-controls.scss',
    'src/app/components/atoms/window-button/window-button.ts',
    'src/app/components/atoms/window-button/window-button.scss',
    'src/app/components/molecules/file-tab/file-tab.ts',
    'src/app/components/molecules/file-tab/file-tab.scss',
    'src/app/components/molecules/code-view/code-view.ts',
    'src/app/components/molecules/code-view/code-view.scss',
    'src/app/components/atoms/block-outline/block-outline.ts',
    'src/app/components/atoms/block-outline/block-outline.types.ts',
    'src/app/components/atoms/block-outline/block-outline.scss',
    'src/app/inspect/registry.ts',
    'src/app/services/inspect.ts',
    'src/app/services/highlighter.ts',
  ] },
};

/** Every file Inspect mode can show. */
export const FILES = [...new Set(Object.values(blocks).flatMap((b) => b!.files))];

const cache = new Map<string, Promise<string>>();

const download = async (file: string) => {
  const res = await fetch(`/source/${file}`);
  return res.ok ? (await res.text()).trimEnd() : `// ${file} is not available (${res.status})`;
};

/** The text of one source file, downloaded once. */
export function loadSource(file: string) {
  let text = cache.get(file);
  if (!text) {
    text = download(file).catch(() => {
      cache.delete(file); // offline: the next click tries again
      return `// could not load ${file}`;
    });
    cache.set(file, text);
  }
  return text;
}
