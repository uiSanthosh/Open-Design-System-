# Open-Design-System-
Open design system to build Workable application.

**Open UI** is a React component library and style guide: 75 components, design tokens, light and dark themes, charts, and accessibility built in. It is MIT licensed (see `design-system/LICENSE.md` for the credit to AlignUI v1.2).

## What is in this repo
- `design-system/` is the design system. Start with `design-system/README.md`.
  - `tokens.css` and `tokens.json` hold the design tokens.
  - `components/bundle.js` and `components/bundle.css` are the ready-to-use library. Each component folder has a `README.md` and a `preview.html`.
  - `components/index.d.ts` holds the TypeScript types.
  - `dark-mode.md` explains the dark theme.
- `docs/index.html` is the documentation site (one self-contained page). Turn on GitHub Pages for the `docs` folder to host it.

## Use it
Load React 18, then `design-system/tokens.css`, `design-system/components/bundle.css` and `design-system/components/bundle.js`. Wrap your page in an element with `data-theme="light"` or `"dark"`. Components are on `window.OpenUI`.
