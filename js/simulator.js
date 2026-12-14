const STORAGE_KEY_SIM = 'logicaFutbolera.simState.v1';

let state = BASE_VARIABLES.map(v => ({ ...v }));
let activePreset = 'A';
let showCountsEditor = false;
let gapCellsBuilt = false;
let breakdownRowsBuilt = false;

/** Carga estado guardado de localStorage de forma segura */
function loadSavedState() {
    try {
        const raw = localStorage.getItem(STORAGE_KEY_SIM);
        if (!raw) return;
        const parsed = JSON.parse(raw);
        if (!parsed || !Array.isArray(parsed.vars)) return;
        const restoreCounts = parsed.version === 2;

        state.forEach(v => {
            const saved = parsed.vars.find(item => item.id === v.id);
            if (!saved) return;
            if (typeof saved.weight === 'number' && !Number.isNaN(saved.weight)) {
                v.weight = Math.min(v.max, Math.max(v.min, saved.weight));
            }
            if (restoreCounts && typeof saved.boca === 'number' && !Number.isNaN(saved.boca)) {
                v.boca = Math.max(0, saved.boca);
            }
            if (restoreCounts && typeof saved.river === 'number' && !Number.isNaN(saved.river)) {
                v.river = Math.max(0, saved.river);
            }
        });
        activePreset = detectActivePreset();
    } catch (_) {
        // Ignorar en entornos sin almacenamiento disponible
    }
}

function saveState() {
    try {
        const payload = {
            version: 2,
            vars: state.map(v => ({ id: v.id, weight: v.weight, boca: v.boca, river: v.river }))
        };
        localStorage.setItem(STORAGE_KEY_SIM, JSON.stringify(payload));
    } catch (_) {
        // Ignorar errores de cuota o modo privado
    }
}

function isBaseDefault() {
    return state.every((v, idx) => {
        const base = BASE_VARIABLES[idx];
        return v.weight === base.weight && v.boca === base.boca && v.river === base.river;
    });
}

function detectActivePreset() {
    const countsMatchBase = state.every((v, idx) => v.boca === BASE_VARIABLES[idx].boca && v.river === BASE_VARIABLES[idx].river);
    if (!countsMatchBase) return null;

    for (const key of Object.keys(PRESETS)) {
        const preset = PRESETS[key];
        const weightsMatch = state.every(v => preset[v.id] === v.weight);
        if (weightsMatch) return key;
    }
    return null;
}

function updateSliderFill(slider, v) {
    const span = v.max - v.min;
    const pct = span > 0 ? ((v.weight - v.min) / span) * 100 : 0;
    slider.style.setProperty('--pct', `${Math.max(0, Math.min(100, pct))}%`);
}

/** Construye las filas de controles para Bloque A y Bloque B */
function renderControls() {
    const containerA = document.getElementById('block-a-container');
    const containerB = document.getElementById('block-b-container');
    containerA.innerHTML = '';
    containerB.innerHTML = '';

    state.forEach((v, idx) => {
        const row = document.createElement('div');
        row.className = 'var-row';

        const sliderClass = v.isNegative ? 'slider-negative' : '';
        const weightClass = v.isNegative ? 'var-weight is-negative' : 'var-weight';

        const clubControl = (club, label, val) => showCountsEditor
            ? `<input type="number" id="in-${club}-${v.id}" data-idx="${idx}" data-club="${club}" min="0" step="1" value="${val}" class="var-count-input" aria-label="${label} ${v.name}">`
            : `<span class="var-count-readout">${fmt(val)}</span>`;

        row.innerHTML = `
            <div class="var-info">
                <span class="var-name">${v.name}</span>
                <span class="${weightClass}">w = <span id="w-label-${v.id}">${fmt(v.weight)}</span></span>
            </div>
            <div class="slider-wrap">
                <input type="range" id="slider-${v.id}" data-idx="${idx}" min="${v.min}" max="${v.max}" step="${v.step}" value="${v.weight}" class="${sliderClass}" aria-label="Peso para ${v.name}">
                <div class="slider-ticks" aria-hidden="true">
                    <span>${fmt(v.min)}</span>
                    <span>${fmt(v.max)}</span>
                </div>
            </div>
            <div class="var-clubs">
                <div class="var-club-cell var-club-boca">
                    <span class="var-club-tag">CABJ</span>
                    ${clubControl('boca', 'Cantidad Boca', v.boca)}
                    <span id="pts-boca-${v.id}" class="var-pts">0</span>
                </div>
                <div class="var-club-cell var-club-river">
                    <span class="var-club-tag">CARP</span>
                    ${clubControl('river', 'Cantidad River', v.river)}
                    <span id="pts-river-${v.id}" class="var-pts">0</span>
                </div>
            </div>
        `;

        if (v.isTitle) {
            containerA.appendChild(row);
        } else {
            containerB.appendChild(row);
        }

        const slider = row.querySelector(`#slider-${v.id}`);
        if (slider) updateSliderFill(slider, v);
    });

    // Eventos de sliders
    document.querySelectorAll('#tab-simulador input[type="range"]').forEach(slider => {
        slider.addEventListener('input', e => {
            const idx = Number(e.target.dataset.idx);
            const v = state[idx];
            v.weight = parseFloat(e.target.value);
            updateSliderFill(e.target, v);
            activePreset = detectActivePreset();
            updatePresetButtons();
            recalculate();
            saveState();
        });
    });

    // Eventos de inputs numéricos (solo visibles al editar conteos)
    document.querySelectorAll('#tab-simulador input[type="number"]').forEach(input => {
        input.addEventListener('input', e => {
            const idx = Number(e.target.dataset.idx);
            const club = e.target.dataset.club;
            const raw = parseFloat(e.target.value);
            state[idx][club] = Number.isNaN(raw) ? 0 : Math.max(0, raw);
            activePreset = detectActivePreset();
            updatePresetButtons();
            recalculate();
            saveState();
        });

        input.addEventListener('blur', e => {
            const idx = Number(e.target.dataset.idx);
            const club = e.target.dataset.club;
            e.target.value = fmt(state[idx][club]);
        });
    });
}

function updatePresetButtons() {
    document.querySelectorAll('.preset-btn').forEach(btn => {
        const isActive = btn.dataset.preset === activePreset;
        btn.classList.toggle('is-active', isActive);
        btn.setAttribute('aria-pressed', isActive ? 'true' : 'false');
    });

    const atDefault = isBaseDefault();
    const resetBtn = document.getElementById('btn-reset-base');
    const customTag = document.getElementById('custom-state-tag');
    if (resetBtn) resetBtn.disabled = atDefault;
    if (customTag) customTag.classList.toggle('hidden', activePreset !== null);
}

/** Construye la estructura fija de Brecha y Desglose una sola vez */
function initAnalyticalContainers() {
    const gapContainer = document.getElementById('gap-cards-container');
    if (gapContainer && !gapCellsBuilt) {
        const candidates = [
            { id: 'intercontinental', label: 'Intercontinentales' },
            { id: 'libertadores', label: 'Libertadores' },
            { id: 'ligaProf', label: 'Ligas Prof.' },
            { id: 'descenso', label: 'Descensos rival' }
        ];
        gapContainer.innerHTML = candidates.map(c => `
            <div class="gap-cell" data-gap-id="${c.id}">
                <span class="gap-label" id="gap-lbl-${c.id}">${c.label}</span>
                <span class="gap-value" id="gap-val-${c.id}">—</span>
                <span class="gap-weight" id="gap-w-${c.id}">w = 0</span>
            </div>
        `).join('');
        gapCellsBuilt = true;
    }

    const chartContainer = document.getElementById('breakdown-chart');
    if (chartContainer && !breakdownRowsBuilt) {
        chartContainer.innerHTML = state.map(v => `
            <div class="breakdown-row" data-bd-id="${v.id}">
                <div class="breakdown-head">
                    <span class="breakdown-name">${v.name}</span>
                    <span class="breakdown-nums">
                        <span class="brand-cabj" id="bd-boca-txt-${v.id}">0</span>
                        <span> / </span>
                        <span class="brand-carp" id="bd-river-txt-${v.id}">0</span>
                        <span class="penalty-tag hidden" id="bd-pen-${v.id}">penalización</span>
                    </span>
                </div>
                <div class="breakdown-track" aria-hidden="true">
                    <div id="bd-bar-boca-${v.id}" class="breakdown-fill breakdown-fill-boca"></div>
                </div>
                <div class="breakdown-track" aria-hidden="true">
                    <div id="bd-bar-river-${v.id}" class="breakdown-fill breakdown-fill-river"></div>
                </div>
            </div>
        `).join('');
        breakdownRowsBuilt = true;
    }
}

/** Recalcula puntajes, títulos, auditoría, brecha, gráfico y vista en vivo del paper */
function recalculate() {
    let scoreBoca = 0;
    let scoreRiver = 0;
    let titlesBoca = 0;
    let titlesRiver = 0;

    state.forEach(v => {
        const pB = v.boca * v.weight;
        const pR = v.river * v.weight;
        scoreBoca += pB;
        scoreRiver += pR;

        if (v.isTitle) {
            titlesBoca += v.boca;
            titlesRiver += v.river;
        }

        const wLbl = document.getElementById(`w-label-${v.id}`);
        const ptsB = document.getElementById(`pts-boca-${v.id}`);
        const ptsR = document.getElementById(`pts-river-${v.id}`);
        if (wLbl) wLbl.textContent = fmt(v.weight);
        if (ptsB) ptsB.textContent = `${pB >= 0 ? '+' : ''}${fmt(pB)}`;
        if (ptsR) ptsR.textContent = `${pR >= 0 ? '+' : ''}${fmt(pR)}`;
    });

    // Totales de títulos
    document.getElementById('titles-boca').textContent = fmt(titlesBoca);
    document.getElementById('titles-river').textContent = fmt(titlesRiver);
    document.getElementById('subtotal-titles-boca').textContent = fmt(titlesBoca);
    document.getElementById('subtotal-titles-river').textContent = fmt(titlesRiver);
    document.getElementById('paper-titles-boca').textContent = fmt(titlesBoca);
    document.getElementById('paper-titles-river').textContent = fmt(titlesRiver);

    // Puntajes y mini marcador
    document.getElementById('score-boca').textContent = fmt(scoreBoca);
    document.getElementById('score-river').textContent = fmt(scoreRiver);
    document.getElementById('mini-score-boca').textContent = fmt(scoreBoca);
    document.getElementById('mini-score-river').textContent = fmt(scoreRiver);
    document.getElementById('paper-live-boca').textContent = `${fmt(scoreBoca)} pts`;
    document.getElementById('paper-live-river').textContent = `${fmt(scoreRiver)} pts`;

    // Diferencial y ganador
    const delta = Math.abs(scoreBoca - scoreRiver);
    document.getElementById('delta-value').textContent = `Δ = ${fmt(delta)} pts`;
    document.getElementById('mini-delta').textContent = `Δ ${fmt(delta)}`;
    document.getElementById('paper-live-delta').textContent = `Δ = ${fmt(delta)} pts`;

    const badge = document.getElementById('winner-badge');
    const paperVerdict = document.getElementById('paper-live-verdict');

    if (scoreBoca > scoreRiver) {
        badge.textContent = 'Gana Boca Juniors (CABJ)';
        badge.className = 'winner-badge is-boca';
        paperVerdict.textContent = 'Superioridad: CABJ';
    } else if (scoreRiver > scoreBoca) {
        badge.textContent = 'Gana River Plate (CARP)';
        badge.className = 'winner-badge is-river';
        paperVerdict.textContent = 'Superioridad: CARP';
    } else {
        badge.textContent = 'Empate Técnico';
        badge.className = 'winner-badge is-tie';
        paperVerdict.textContent = 'Empate Técnico';
    }

    // Barra de proporción (GPU transform: scaleX)
    const shift = Math.min(0, scoreBoca, scoreRiver);
    const adjB = scoreBoca - shift;
    const adjR = scoreRiver - shift;
    const totalAdj = adjB + adjR;
    const pctB = totalAdj > 0 ? Math.round((adjB / totalAdj) * 100) : 50;
    const pctR = 100 - pctB;

    document.getElementById('pct-boca').textContent = `${pctB}%`;
    document.getElementById('pct-river').textContent = `${pctR}%`;
    document.getElementById('bar-boca').style.transform = `scaleX(${pctB / 100})`;

    updateAudit();
    updateGapCalculator(scoreBoca, scoreRiver, delta);
    updateBreakdownChart();
    updatePaperWeightsSummary();
}

/** Semáforo de Auditoría Lógica (incluye reglas A1 completas) */
function updateAudit() {
    const getW = id => state.find(v => v.id === id).weight;
    const alerts = [];

    if (getW('ligaAmateur') === 0) {
        alerts.push('Truncamiento histórico (A2): peso de Ligas Amateurs en 0.');
    }
    if (getW('descenso') === 0) {
        alerts.push('Omisión de discontinuidad (A4): penalización por descenso en 0.');
    }
    if (getW('intercontinental') < getW('libertadores')) {
        alerts.push('Inversión jerárquica (A1): Intercontinental / Mundial vale menos que Libertadores.');
    }
    if (getW('ligaProf') >= getW('libertadores')) {
        alerts.push('Inversión jerárquica (A1): Liga Profesional vale igual o más que Libertadores.');
    }
    if (getW('copaNac') > getW('ligaProf')) {
        alerts.push('Inversión jerárquica (A1): Copas Nacionales valen más que Ligas Profesionales.');
    }
    if (getW('bonus2018') > 0) {
        alerts.push('Sobreajuste a outlier (n=1): Bonus Final 2018 activado artificialmente.');
    }

    const countEl = document.getElementById('audit-count');
    const boxEl = document.getElementById('audit-status-box');
    const titleEl = document.getElementById('audit-title');
    const subEl = document.getElementById('audit-subtitle');
    const listEl = document.getElementById('audit-alerts-list');
    const paperAudit = document.getElementById('paper-live-audit');
    const miniAudit = document.getElementById('mini-audit');
    const alarmBanner = document.getElementById('forced-alarm-banner');
    const alarmTag = document.getElementById('alarm-banner-tag');
    const alarmText = document.getElementById('alarm-banner-text');
    const forcedStamp = document.getElementById('forced-verdict-stamp');

    const countLabel = `${alerts.length} ${alerts.length === 1 ? 'alerta' : 'alertas'}`;
    countEl.textContent = countLabel;
    if (miniAudit) miniAudit.textContent = countLabel;

    if (alerts.length === 0) {
        document.body.dataset.auditState = 'ok';
        boxEl.className = 'audit-banner is-ok';
        if (miniAudit) miniAudit.className = 'mini-audit-pill is-ok';
        if (alarmBanner) alarmBanner.className = 'alarm-banner hidden no-print';
        if (forcedStamp) forcedStamp.classList.add('hidden');
        titleEl.textContent = 'Modelo Consistente (Sesgo Bajo)';
        subEl.textContent = 'Los pesos respetan la jerarquía y continuidad histórica.';
        paperAudit.textContent = 'Auditoría: Consistente (0 alertas)';
    } else if (alerts.length <= 2) {
        document.body.dataset.auditState = 'warn';
        boxEl.className = 'audit-banner is-warn';
        if (miniAudit) miniAudit.className = 'mini-audit-pill is-warn';
        if (alarmBanner) {
            alarmBanner.className = 'alarm-banner is-warn no-print';
            if (alarmTag) alarmTag.textContent = 'SESGO MODERADO';
            if (alarmText) alarmText.textContent = `Se detectó flexibilización axiomática (${countLabel}).`;
        }
        if (forcedStamp) forcedStamp.classList.add('hidden');
        titleEl.textContent = 'Sesgo Moderado Detectado';
        subEl.textContent = 'Al menos una regla axiomática fue flexibilizada.';
        paperAudit.textContent = `Auditoría: Sesgo Moderado (${alerts.length})`;
    } else {
        document.body.dataset.auditState = 'forced';
        boxEl.className = 'audit-banner is-err';
        if (miniAudit) miniAudit.className = 'mini-audit-pill is-err';
        if (alarmBanner) {
            alarmBanner.className = 'alarm-banner is-forced no-print';
            if (alarmTag) alarmTag.textContent = 'ALARMA AXIOMÁTICA';
            if (alarmText) alarmText.textContent = `MODELO FORZADO · SESGO ALTO (${countLabel} activas)`;
        }
        if (forcedStamp) forcedStamp.classList.remove('hidden');
        titleEl.textContent = 'Modelo Forzado (Sesgo Alto)';
        subEl.textContent = 'Múltiples violaciones axiomáticas para alterar el resultado.';
        paperAudit.textContent = `Auditoría: Forzado (${alerts.length} alertas)`;
    }

    listEl.innerHTML = alerts
        .map(a => `<li class="audit-alert-item"><span class="audit-alert-mark">!</span><span>${a}</span></li>`)
        .join('');
}

/** Calculadora Automática de Brecha (actualiza en sitio sin destruir DOM) */
function updateGapCalculator(scoreBoca, scoreRiver, delta) {
    const intro = document.getElementById('gap-intro');
    const container = document.getElementById('gap-cards-container');

    if (delta === 0) {
        intro.textContent = 'Empate técnico exacto (Δ = 0).';
        container.classList.add('hidden');
        return;
    }

    container.classList.remove('hidden');
    const trailing = scoreBoca > scoreRiver ? 'CARP' : 'CABJ';
    const leading = scoreBoca > scoreRiver ? 'CABJ' : 'CARP';
    intro.innerHTML = `Para empatar a <strong>${leading}</strong> (Δ = ${fmt(delta)}), <strong>${trailing}</strong> necesita:`;

    const candidates = [
        { id: 'intercontinental', label: 'Intercontinentales' },
        { id: 'libertadores', label: 'Libertadores' },
        { id: 'ligaProf', label: 'Ligas Prof.' },
        { id: 'descenso', label: `Descensos de ${leading}` }
    ];

    candidates.forEach(c => {
        const v = state.find(item => item.id === c.id);
        const absW = Math.abs(v.weight);
        const lblEl = document.getElementById(`gap-lbl-${c.id}`);
        const valEl = document.getElementById(`gap-val-${c.id}`);
        const wEl = document.getElementById(`gap-w-${c.id}`);

        if (lblEl) lblEl.textContent = c.label;
        if (wEl) wEl.textContent = `w = ${fmt(v.weight)}`;
        if (valEl) {
            valEl.textContent = absW > 0 ? `+${Math.ceil(delta / absW)}` : 'N/A';
        }
    });
}

/** Gráfico de Desglose por Categoría (actualiza en sitio con transform: scaleX) */
function updateBreakdownChart() {
    const maxAbs = Math.max(1, ...state.map(v => Math.max(Math.abs(v.boca * v.weight), Math.abs(v.river * v.weight))));

    state.forEach(v => {
        const pB = v.boca * v.weight;
        const pR = v.river * v.weight;
        const sB = Math.abs(pB) / maxAbs;
        const sR = Math.abs(pR) / maxAbs;

        const txtB = document.getElementById(`bd-boca-txt-${v.id}`);
        const txtR = document.getElementById(`bd-river-txt-${v.id}`);
        const penTag = document.getElementById(`bd-pen-${v.id}`);
        const barB = document.getElementById(`bd-bar-boca-${v.id}`);
        const barR = document.getElementById(`bd-bar-river-${v.id}`);

        if (txtB) txtB.textContent = `${pB >= 0 ? '+' : ''}${fmt(pB)}`;
        if (txtR) txtR.textContent = `${pR >= 0 ? '+' : ''}${fmt(pR)}`;
        if (penTag) penTag.classList.toggle('hidden', !(pB < 0 || pR < 0));

        if (barB) {
            barB.className = pB < 0 ? 'breakdown-fill breakdown-fill-penalty' : 'breakdown-fill breakdown-fill-boca';
            barB.style.transform = `scaleX(${sB})`;
        }
        if (barR) {
            barR.className = pR < 0 ? 'breakdown-fill breakdown-fill-penalty' : 'breakdown-fill breakdown-fill-river';
            barR.style.transform = `scaleX(${sR})`;
        }
    });
}

/** Sincroniza el vector de pesos activo en Sección 5 del Paper para PDFs */
function updatePaperWeightsSummary() {
    const presetEl = document.getElementById('paper-live-preset');
    const weightsEl = document.getElementById('paper-live-weights');
    const presetNames = {
        A: 'Escenario A · Jerárquico Estándar',
        B: 'Escenario B · Localista (Pro-Liga)',
        C: 'Escenario C · Modo Madrid (Forzado)'
    };

    if (presetEl) {
        presetEl.textContent = activePreset
            ? `Escenario activo: ${presetNames[activePreset]}`
            : 'Escenario activo: Personalizado';
    }
    if (weightsEl) {
        weightsEl.innerHTML = state
            .map(v => `<span>${v.name}: <strong>${fmt(v.weight)}</strong></span>`)
            .join('');
    }
}
