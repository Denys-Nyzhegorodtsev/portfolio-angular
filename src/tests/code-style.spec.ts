// Libraries
import { globSync, readFileSync } from 'node:fs';

const GROUPS = ['Libraries', 'Config', 'Services', 'Components', 'Content', 'Types', 'Styles'];

const files = globSync('src/app/**/*.ts');
const components = files.filter((f) => f.includes('/components/') && !f.endsWith('.types.ts'));

describe('Code style', () => {
  it('groups imports under headings, always in the same order', () => {
    for (const f of files) {
      const source = readFileSync(f, 'utf8');
      // files that start with imports; code inside strings doesn't count
      if (!/^(\/\/ \w+\n)?import /.test(source)) continue;
      const headings = [...source.matchAll(/^\/\/ (\w+)\n(?=import )/gm)].map((m) => m[1]);
      expect(headings.length, f).toBeGreaterThan(0);
      for (const heading of headings) expect(GROUPS, f).toContain(heading);
      const order = headings.map((h) => GROUPS.indexOf(h));
      expect(order, f).toEqual([...order].sort((a, b) => a - b));
      expect(source.startsWith(`// ${headings[0]}\n`), f).toBe(true);
    }
  });

  it('declares component types in <name>.types.ts only', () => {
    for (const f of components) {
      const source = readFileSync(f, 'utf8');
      expect(source, f).not.toMatch(/^(export )?(interface|type) /m);
      expect(source, f).not.toMatch(/input(\.required)?<[^>]*[{|']/);
    }
  });
});
