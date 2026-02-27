# Prototype Playground

Plain npm + TypeScript setup for prototyping with native Web Components (no React).

## Scripts

- `npm run dev` starts TypeScript watch and a static server on `http://localhost:5173`
- `npm run build` compiles TypeScript to `dist/`
- `npm run typecheck` runs TypeScript checks without emitting files
- `npm run serve` serves the current folder as static files

## Structure

- `index.html` app shell
- `styles.css` global styles
- `src/main.ts` app entry
- `src/components/hello-card.ts` sample custom element
- `dist/` compiled JavaScript output

## Notes

- Refresh the browser after edits (this setup does not include hot reload).
- Import component modules from `src/main.ts` and mount them in `#app`.
