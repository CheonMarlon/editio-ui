# Editio

An editorial design layer and headless React components for print-inspired websites.

[![npm version](https://img.shields.io/npm/v/@editio-ui/react)](https://www.npmjs.com/package/@editio-ui/react)

[Live gallery and documentation](https://editio-ui.vercel.app/) · [GitHub](https://github.com/CheonMarlon/editio-ui)

## Installation

Editio is available on [npm](https://www.npmjs.com/package/@editio-ui/react).

```bash
npm install @editio-ui/react
# or
pnpm add @editio-ui/react
```

Requires React and React DOM 18 or later. The package uses ES modules and includes TypeScript declarations.

## Quick start

```tsx
import { Button, Checkbox } from "@editio-ui/react";
import "@editio-ui/react/editorial.css";
// Optional: import "@editio-ui/react/fonts.css";

export default function App() {
  return (
    <main data-ed-theme="bone">
      <Button className="ed-btn" data-variant="offset">Subscribe</Button>
      <label>
        <Checkbox className="ed-check" data-variant="proof" />
        Receive updates
      </label>
    </main>
  );
}
```

The React primitives are headless; use editorial classes and variant attributes to apply the design layer. The public React exports are `Button`, `Checkbox`, `Switch`, `RadioGroup`, `Input`, `Textarea`, and `Separator`.

## Updating

```bash
npm install @editio-ui/react@latest
```

## Development

```bash
pnpm install
pnpm build        # builds the package, then the docs app
pnpm test
pnpm typecheck
pnpm dev:docs     # builds the package, then starts the docs dev server
```

Requires Node 22.22.2+ (the test tooling needs it) and pnpm.

## Layout

- `packages/react`: `@editio-ui/react`, the published package
- `apps/docs`: documentation site (consumes the package as a workspace dependency)

## Editio Editorial (design layer)

A plain-CSS editorial look for the same native elements: print-style buttons,
checkboxes, switches, radios, fields, rules, backgrounds (newsprint, halftone,
hatching, crop marks) and type pieces (masthead, swash headline, ticker, cards).
111 plates, 5 themes, no runtime JavaScript. Includes interactive pieces (accordion, tabs, tooltip, menu, filter, carousel) and animated ones (rising headlines, marquee, count-up figures, charts, timelines). Every animation stops under `prefers-reduced-motion`.

```ts
import "@editio-ui/react/editorial.css";   // tokens + every component
```

```html
<button class="ed-btn" data-variant="offset">Subscribe</button>
<input type="checkbox" class="ed-check" data-variant="proof" />
<div class="ed-bg" data-bg="fade"></div>
```

- Themes: `data-ed-theme="mono | graphite | bone | slate | oxide"` on any element.
- Surfaces: `data-ed-surface="paper | ink | accent"` swaps colours locally.
- Customise with tokens: `--ed-p-paper`, `--ed-p-ink`, `--ed-p-accent`, `--ed-font-*`, `--ed-hair`, `--ed-thick`, `--ed-radius`, `--ed-dot`.
- Fonts (not bundled): Archivo (wdth axis), Bodoni Moda, Newsreader, JetBrains Mono. `@editio-ui/react/fonts.css` loads them from Google Fonts.
- Halftone photos: wrap any `<img>` in `.ed-duo > figure.ed-halftone`.
- Source: `packages/react/src/editorial/*.css` (tokens, buttons, choices, fields, backgrounds, type, disclosure, feedback, motion, showcase). Each plate is a `/* @variant id */` block.

Gallery (browse, theme studio, copy HTML / CSS / React per plate):

```bash
pnpm install
pnpm --filter @editio-ui/react build
pnpm --filter gallery dev          # or: pnpm --filter gallery build
pnpm --filter gallery test         # checks every plate's CSS and React snippet
```

## License

MIT (as declared in the package manifest).

## New in 0.1.2 (pending npm publication)

Six CSS-only plates: publication masthead, contributor byline, annotated bibliography, contact sheet, correction notice and colophon. The seven React primitives remain unchanged.
