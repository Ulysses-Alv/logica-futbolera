# Design System

## Aesthetic & World

**Lógica Futbolera** is a dark-only analytical instrument pairing deadpan mathematical formalism with Boca–River rivalry context:

- **Dark Split Gradient Backdrop:** Smooth horizontal gradient from Boca midnight blue (`#050a36`) on the left, through deep charcoal (`#0c0e15`) across the center, to dark River oxblood (`#42080a`) on the right.
- **Zero Glow:** No chromatic `box-shadow` halos anywhere (header, sliders, or audit dots). Elevation uses clean surfaces and `1px` borders.
- **Full-Width Desktop + Mobile-First Stack:** Mobile (`< 1024px`) flows vertically in one column; desktop (`>= 1024px`) expands up to `1360px` with a 3-zone centered-verdict hero scoreboard (`CABJ | Verdict | CARP`), prominent `34px` proportion bar, and a `7fr / 5fr` workspace placing sliders beside Audit, Gap, and Breakdown panels.
- **Impartial Neutral Controls:** Sliders, tabs, and presets use neutral monochrome silver (`#d8dde8`, `#eceef4`) and muted amber (`#e0a458` for negative penalties). Club colors belong strictly to club data.
- **App-Wide Forced-Bias Alarm (`data-audit-state="forced"`):** When 3+ axiom violations trigger (`Modelo Forzado`), the entire page shifts to an unmistakable crimson alert theme with a sticky top alarm banner and a `MODELO FORZADO` verdict stamp.

## Color Tokens (`css/styles.css`)

- **Surfaces (Dark Only):** `--surface-card: #131620`, `--surface-inset: #1b1f2c`, `--border-panel: #293042`, `--border-strong: #3d465e`
- **Ink:** `--ink-primary: #eef0f6`, `--ink-secondary: #adb5c7`, `--ink-muted: #949db2` (`>= 4.5:1` contrast)
- **Club Data:** `--boca-surface: #0b1c44`, `--boca-gold: #f5c449`, `--boca-bar: #153675`, `--river-surface: #2e0c11`, `--river-label: #ff7a84`, `--river-bar: #a81824`
- **Paper (Dark Only UI, White A4 on `@media print`):** `--p-bg: #131620`, `--p-surface: #1b1f2c`, `--p-ink: #eef0f6`, `--p-boca: #8ab4ff`, `--p-river: #ff7a84`

## Typography & Accessibility

- **Headings:** `Merriweather`, `text-wrap: balance`. **UI & Controls:** `Source Sans 3`, `tabular-nums`. **Data & Formulas:** `JetBrains Mono` and KaTeX.
- **Accessibility:** `44px` slider and button tap targets (WebKit + Firefox), WAI-ARIA `tablist`/`tabpanel` with arrow keys, `<button aria-expanded>` refutation accordions, `aria-live="polite"` status updates, and collapsible Debreu note at the bottom.
