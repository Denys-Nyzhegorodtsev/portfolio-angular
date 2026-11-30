# denys.dev: Angular build

Personal portfolio of Denys Nyzhehorodtsev. Angular 22 (standalone components,
signals, zoneless, SSR), TypeScript, SCSS. Both pages are prerendered.

```bash
npm install        # Node 22, see .nvmrc
npm start          # http://localhost:4200
npm run build      # production build with prerendering
npm run lint
npm test           # add -- --watch=false to run once
```

## What's where

| Path | What |
| --- | --- |
| `src/app/app.routes.ts` | Routes `/` (English) and `/ua` (Ukrainian) |
| `src/app/content/en.ts`, `ua.ts` | All page copy |
| `src/app/components/atoms/` | Smallest parts, driven by inputs: `ColorDot`, `AppIcon`, `TechChip`… |
| `src/app/components/molecules/` | Small groups of atoms: `FrameworkOption`, `StatCard`, `ContactCard`… |
| `src/app/components/organisms/` | Page sections and big blocks: `SiteNav`, `HeroSection`, `ConverterDemo`… |
| `src/app/components/templates/` | `SitePage` (the whole page) and `NotFoundPage` |
| `src/app/services/` | Inspect state, theme, SEO, syntax highlighting, the converter story |
| `src/app/lib/` | Small functions: count-up, typing effect, tilt, icons |
| `src/app/inspect/registry.ts` | Which source files each `data-inspect` block shows |
| `src/app/config/frameworks.ts` | Next / Nuxt / Angular switcher: labels, colours and addresses |
| `src/styles/` | Fonts, tokens (dark by default, `html.light` for light), base styles |
| `src/tests/` | Atomic layers, code style, Inspect registry, both pages |
| `src/server.ts` | Netlify edge handler for SSR |
| `public/og/` | Link preview cards (EN, UA) |

## Conventions

- A component lives in `components/<level>/<name>/` with `<name>.ts`, `<name>.scss`,
  `<name>.html` (larger templates) and `<name>.types.ts` (its types). It may use
  components of its own level or below, never above.
- Where the HTML element matters, the component is an attribute on it
  (`<tr appTickerRow>`), so the page has no wrapper elements.
- Imports are grouped: Libraries, Config, Services, Components, Content, Types.

`src/tests` checks these rules.

## Inspect mode

`angular.json` copies `src/app` to `/source` as it is, and the panel downloads a
file when someone opens it. `public/_headers` serves them as plain text.

## Domains

`security.allowedHosts` in `angular.json` lists the hosts SSR answers; any other
host gets a 400. When the site moves to another domain, add it there and change
the address in `src/app/config/frameworks.ts`.
