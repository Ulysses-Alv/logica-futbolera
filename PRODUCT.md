# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Argentine football fans and sports-debate audiences (on X, WhatsApp, and social discussions) debating Club Atlético Boca Juniors (CABJ) vs. Club Atlético River Plate (CARP) who want a serious-looking mathematical framework that is entertaining, interactive, and shareable.

## Product Purpose

Formalize the CABJ vs. CARP football greatness debate through an interactive weight simulator and an interactive KaTeX academic paper (*Formalización Axiomática de la Grandeza Futbolística*), allowing users to adjust criterion weights, audit logical biases in real time, calculate the exact gap required to flip the verdict, and export the full paper to PDF.

## Positioning

Pairs formal mathematical machinery (axioms, Debreu's theorem / Archimedean relaxation note, real-time bias auditing, and gap calculation) with Argentine football debate (*chicana académica con paper*) — deadpan academic presentation applied playfully to an iconic rivalry.

## Operating Context

Used during fast-paced mobile and desktop football debates (WhatsApp, X) to compare scenarios via built-in presets or custom weights, see which criteria or outlier bonuses invert the winner, read expandable proofs and refutations, and print or save the paper as a PDF.

## Capabilities and Constraints

- **Confirmed functionality:**
  - Interactive simulator (`Simulador Interactivo`) with live CABJ vs. CARP scoreboard, official titles counter (`77` vs. `73`), relative proportion bar, Debreu methodological note, 3 presets (`Escenario A: Jerárquico Estándar`, `Escenario B: Localista (Pro-Liga)`, `Escenario C: Modo Madrid (Forzado)`), and reset to base values.
  - 10 configurable variables across Block A (`Títulos Oficiales`, 6 variables contributing to the 77 vs. 73 count) and Block B (`Métricas Estructurales y Penalizaciones`, 4 variables affecting score only).
  - Real-time logic audit (`Semáforo de Auditoría Lógica`), automatic gap calculator (`Calculadora Automática de Brecha`), and 10-category point breakdown (`Desglose de Puntos`).
  - Interactive KaTeX academic paper (`Paper Académico`) with expandable proofs/refutations, reading theme toggle (light/dark), and Print / Save PDF export (`@media print`).
- **Hard constraints:**
  - 100% static web app for GitHub Pages (`index.html`, `css/`, `js/`, `.nojekyll`), with no build step and no backend.
  - Preserve base data (`77` vs. `73`), all 10 variables (`BASE_VARIABLES`), all 3 presets (`PRESETS`), and the KaTeX academic paper content.
  - Preserve Print / Save PDF export of the academic paper.
  - Mobile-first priority for fast sharing and debating from smartphones (WhatsApp / X).
  - Argentine Spanish (`es-AR`) across all UI copy and academic paper content.
- **Explicitly undecided:**
  - Whether custom simulator weights or scenarios will support shareable URLs or image/card exports.
  - Formal accessibility conformance level (no WCAG tier established yet).

## Brand Commitments

- **Product name:** Lógica Futbolera — *Formalización Axiomática de la Grandeza Futbolística (CABJ vs. CARP)*.
- **Editorial voice:** Academic satire with a football wink (*chicana académica con paper*) — formal academic/mathematical structure paired with playful, provocative Boca–River debate intent in `es-AR`.
- **Entities:** Club Atlético Boca Juniors (`CABJ`) and Club Atlético River Plate (`CARP`).

## Evidence on Hand

- **Live deployment:** https://ulysses-alv.github.io/logica-futbolera/
- **Repository assets:** `index.html`, `README.md`, `css/styles.css`, `js/tailwind.config.js`, `js/data.js`, `js/paper-content.js`, `js/simulator.js`, `js/paper.js`, `js/utils.js`, `js/main.js`.
- **Absences (do not fabricate):** No user testimonials, press coverage, usage benchmarks, or official affiliation with AFA, CONMEBOL, CABJ, or CARP.

## Product Principles

1. **Formal Rigor as Playful Vehicle:** Keep axioms, proofs, and bias audits presented with crisp academic seriousness so the football satire works naturally.
2. **Transparent Sensitivity Over Dogma:** Expose every weight, penalty, and threshold in real time so any participant in a debate can challenge the assumptions and see what flips the result.
3. **Zero-Friction Static Portability:** Keep the entire experience in plain static HTML, CSS, and JS with no build step or server dependencies.
4. **Mobile-Debate and Print Ready:** Optimize for quick mobile interaction during live debates while preserving clean full-paper PDF export.
