# Lógica Futbolera — Axiomatic Formalization of Football Greatness (CABJ vs CARP)

Interactive weight simulator and academic paper formalizing football greatness comparisons between Club Atlético Boca Juniors (CABJ) and Club Atlético River Plate (CARP), with real-time bias auditing, gap calculation, and KaTeX proofs.

**Live demo:** https://ulysses-alv.github.io/logica-futbolera/

## Project Structure

- `index.html` — Main markup, CDN dependencies (Tailwind CSS, Google Fonts, KaTeX), and script loading order.
- `css/styles.css` — Custom range slider styles, light/dark paper reading themes, and `@media print` rules.
- `js/tailwind.config.js` — Tailwind theme configuration (fonts and club colors).
- `js/paper-content.js` — Academic paper content (KaTeX), injected into `#paper-sheet`.
- `js/data.js` — Base variables (`BASE_VARIABLES`) and presets (`PRESETS`).
- `js/utils.js` — KaTeX rendering and number formatting helpers.
- `js/simulator.js` — Simulator state, controls, score calculation, logic audit, gap calculator, and breakdown chart.
- `js/paper.js` — Academic paper tab switching, expandable proofs, refutations, and reading mode toggle.
- `js/main.js` — Initialization on `DOMContentLoaded` and `load`.

## Running Locally

Open `index.html` directly in your browser (`file://`), or serve the directory locally:

```bash
python -m http.server
```
