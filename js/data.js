/**
 * Configuración de las 11 variables del modelo.
 * Bloque A (isTitle: true) suma exactamente 77 (CABJ) vs 73 (CARP).
 * Bloque B (isTitle: false) aporta al puntaje pero no al contador de títulos.
 */
const BASE_VARIABLES = [
    // Bloque A — Títulos Oficiales
    { id: 'intercontinental', name: 'Intercontinental / Mundial', isTitle: true, boca: 3, river: 1, min: 0, max: 50, step: 1, weight: 25 },
    { id: 'libertadores', name: 'Copa Libertadores', isTitle: true, boca: 6, river: 4, min: 0, max: 40, step: 1, weight: 15 },
    // Other internationals split: CONMEBOL/FIFA-recognized vs. AFA/AUF rioplatense cups (not counted in CONMEBOL's international tally)
    { id: 'conmebolOtras', name: 'Otras Int. CONMEBOL (Sudamericana, Recopa, etc.)', isTitle: true, boca: 10, river: 7, min: 0, max: 20, step: 0.5, weight: 5 },
    { id: 'afaAuf', name: 'Int. AFA/AUF (rioplatenses)', isTitle: true, boca: 4, river: 6, min: 0, max: 10, step: 0.5, weight: 2.5 },
    { id: 'ligaProf', name: 'Ligas Profesionales', isTitle: true, boca: 30, river: 38, min: 0, max: 15, step: 0.5, weight: 3 },
    { id: 'ligaAmateur', name: 'Ligas Amateurs', isTitle: true, boca: 6, river: 1, min: 0, max: 15, step: 0.5, weight: 3 },
    { id: 'copaNac', name: 'Copas Nacionales', isTitle: true, boca: 18, river: 16, min: 0, max: 10, step: 0.5, weight: 1.5 },
    // Bloque B — Métricas Estructurales y Penalizaciones
    // Head-to-head: absolute per-club counts (official record 267 PJ: 95 W CABJ / 88 W CARP / 84 D; knockout series 8 CABJ / 13 CARP)
    { id: 'historial', name: 'Historial (victorias)', isTitle: false, boca: 95, river: 88, min: 0, max: 10, step: 0.5, weight: 1 },
    { id: 'manoAMano', name: 'Mano a Mano (series ganadas)', isTitle: false, boca: 8, river: 13, min: 0, max: 15, step: 0.5, weight: 2.5 },
    { id: 'descenso', name: 'Descensos (penalización)', isTitle: false, boca: 0, river: 1, min: -100, max: 0, step: 5, weight: -50, isNegative: true },
    { id: 'bonus2018', name: 'Bonus Final 2018 (Outlier)', isTitle: false, boca: 0, river: 1, min: 0, max: 100, step: 5, weight: 0 }
];

const PRESETS = {
    A: { intercontinental: 25, libertadores: 15, conmebolOtras: 5, afaAuf: 2.5, ligaProf: 3, ligaAmateur: 3, copaNac: 1.5, historial: 1, manoAMano: 2.5, descenso: -50, bonus2018: 0 },
    B: { intercontinental: 10, libertadores: 10, conmebolOtras: 3, afaAuf: 3, ligaProf: 6, ligaAmateur: 0, copaNac: 1.5, historial: 1, manoAMano: 4, descenso: -10, bonus2018: 0 },
    C: { intercontinental: 10, libertadores: 10, conmebolOtras: 3, afaAuf: 3, ligaProf: 5, ligaAmateur: 0, copaNac: 1, historial: 0, manoAMano: 10, descenso: 0, bonus2018: 50 }
};
