// Libraries
import { existsSync, globSync, readFileSync } from 'node:fs';
import { blocks, FILES } from '@/inspect/registry';

describe('Inspect registry', () => {
  it('points only at files that exist', () => {
    expect(FILES.length).toBeGreaterThan(10);
    for (const f of FILES) expect(existsSync(f), f).toBe(true);
  });

  it('has an entry for every data-inspect key used in components', () => {
    const used = new Set<string>();
    for (const f of globSync('src/app/components/**/*.{ts,html}')) {
      const keys = readFileSync(f, 'utf8').matchAll(/'?data-inspect'?(?:=|: )["'](\w+)["']/g);
      for (const [, key] of keys) used.add(key);
    }
    expect(used.size).toBeGreaterThan(10);
    for (const key of used) expect(Object.keys(blocks), key).toContain(key);
  });
});
