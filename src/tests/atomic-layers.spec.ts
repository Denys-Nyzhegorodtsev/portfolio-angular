// Libraries
import { globSync, readFileSync } from 'node:fs';
import { basename } from 'node:path';

// Atoms are the smallest parts, molecules combine atoms, organisms combine
// both, templates put organisms on a page.
const LEVELS = ['atoms', 'molecules', 'organisms', 'templates'];

const root = 'src/app/components';
const files = globSync(`${root}/**/*.ts`).filter((f) => !f.endsWith('.types.ts'));
const levelOf = (f: string) => LEVELS.indexOf(f.split('/')[3]);

describe('Atomic layers', () => {
  it('keeps every component in components/<level>/<name>/<name>.ts', () => {
    expect(files.length).toBeGreaterThan(20);
    for (const f of files) {
      expect(f).toMatch(/components\/(atoms|molecules|organisms|templates)\/([\w-]+)\/\2\.ts$/);
    }
  });

  it('gives every component a unique name', () => {
    expect(new Set(files.map((f) => basename(f))).size).toBe(files.length);
  });

  it('never uses a component of a higher level', () => {
    for (const f of files) {
      const imports = readFileSync(f, 'utf8').matchAll(/from '@\/components\/(\w+)\/([\w-]+)\//g);
      for (const [, level, name] of imports) {
        expect(LEVELS.indexOf(level), `${f} uses ${name}`).toBeLessThanOrEqual(levelOf(f));
      }
    }
  });
});
