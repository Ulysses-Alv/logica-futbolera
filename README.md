# Lógica Futbolera — Axiomatic Formalization of Football Greatness (CABJ vs CARP)

Interactive weight simulator and academic paper formalizing football greatness comparisons between Club Atlético Boca Juniors (CABJ) and Club Atlético River Plate (CARP), with real-time bias auditing, gap calculation, and KaTeX proofs.

**Live demo:** https://ulysses-alv.github.io/logica-futbolera/

## Project Structure

- `index.html` — Main semantic markup, Google Fonts, KaTeX CDN (`defer`), and script loading order (zero runtime CSS compilation).
- `css/styles.css` — Design tokens, split Boca/River backdrop, vertical mobile-first layout, accessible range sliders (WebKit + Firefox), light/dark Paper reading themes, and `@media print` A4 rules.
- `js/paper-content.js` — Academic paper content (KaTeX), injected into `#paper-sheet`.
- `js/data.js` — Base variables (`BASE_VARIABLES`) and presets (`PRESETS`).
- `js/utils.js` — Deduplicated KaTeX rendering, fallback handling, and number formatting helpers.
- `js/simulator.js` — Simulator state (`localStorage` persistence), controls, score calculation, Axiom A1 logic audit, gap calculator, breakdown chart, and Section 5 parameter sync.
- `js/paper.js` — WAI-ARIA tab switching, proof step counters, accessible refutation accordions, and Paper reading mode toggle.
- `js/main.js` — Initialization on `DOMContentLoaded` and `load`, `IntersectionObserver` mini-scoreboard, and non-destructive PDF print flow.

## Running Locally

Open `index.html` directly in your browser (`file://`), or serve the directory locally:

```bash
python -m http.server
```

## Deploying

The site is served behind Cloudflare, which caches JS/CSS for hours. Bump the `?v=` query string on the asset tags in `index.html` on every deploy that changes `css/` or `js/`.
