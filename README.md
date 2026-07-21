# Fieldnote

Fieldnote is a small, polished Vite demo for planning nearby micro-adventures. It is designed as a realistic playground for [Figma Make in a local codebase](https://help.figma.com/hc/en-us/articles/40775535020695-Make-in-your-local-codebase): enough content and interaction to make visual edits meaningful, without bringing a large framework or design system along for the ride.

<img width="1574" height="1021" alt="image" src="https://github.com/user-attachments/assets/0399eb6a-027b-4c08-bb3a-d84eb930dc47" />


## What is included

- Three selectable adventure moods with distinct routes and map treatments
- A responsive editorial layout with custom CSS illustration
- Saved-route state that persists locally
- An accessible mobile menu, focus treatments, and reduced-motion support
- The complete five-file `.figma/make` configuration
- React component boundaries with curated properties for Figma Make's right panel
- Reusable Button, IconButton, Brand, Eyebrow, NavLink, Stat, and Icon primitives

## Run locally

```bash
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173).

## Check the project

```bash
npm run check
```

The dependency surface is intentionally small: React and React DOM at runtime, plus Vite and its React plugin for development. Behavior and component-contract tests use Node's built-in test runner.

## Open in Figma Make

Open this repository as a folder in the Figma Beta desktop app. Make reads `.figma/make/env`, installs dependencies, starts Vite on port 5173, waits for the preview to respond, and then opens the app automatically.

The four lifecycle scripts are safe to run repeatedly:

```text
.figma/make/setup   checks the Node and npm toolchain
.figma/make/install installs the locked dependency tree
.figma/make/dev     starts Vite on Make's configured port
.figma/make/verify  waits for the local preview
```

Node 20.19+ or 22.12+ is required by Vite 8.

## Editable component properties

The component folders under `src/components` pair each React component with a URL-less `.figma.ts` sidecar. The `codeProperties` in those files define the text, number, boolean, and select controls that Figma Make can show when the corresponding component is selected. Repeated controls are actual component instances rather than similarly styled raw elements, so buttons, icons, labels, brand marks, navigation links, and stats each have their own focused editing surface.

Make Local resolves these definitions by matching each selected React component to its same-named, colocated `.figma.ts` sidecar. `figma.config.json` mirrors the source and template globs for Code Connect tooling. The controls intentionally expose stable presentation props while leaving callbacks, arrays, route data, and CSS plumbing inside the code.

These URL-less files are Make property definitions, not publishable Dev Mode Code Connect mappings. Full Code Connect would additionally require a real, published Figma library component URL for each mapping and the Code Connect CLI package; no placeholder URLs are included here.
