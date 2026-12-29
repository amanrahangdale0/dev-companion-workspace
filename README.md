# Dev Companion

Dev Companion is a browser-based workspace for working through code. It combines a Monaco editor, a file explorer, and a chat panel in a single interface. The assistant interaction is a local demo.

## Local development

```bash
npm ci
npm run dev
```

## Checks

```bash
npm run build
npm test
```

## Project structure

- `src/components/ide` contains the editor and workspace panels.
- `src/context` holds the workspace and demo assistant state.
- `src/pages` contains the main screen and the 404 page.
