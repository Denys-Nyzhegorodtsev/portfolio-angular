export interface InspectBlock {
  /** Component name shown in the label, e.g. <HeroSection /> */
  name: string;
  /** Files shown as tabs, paths relative to the project root */
  files: string[];
}
