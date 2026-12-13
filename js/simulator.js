let state = BASE_VARIABLES.map(v => ({ ...v }));
let activePreset = 'A';

/** Construye las filas de controles para Bloque A y Bloque B */
function renderControls() {
    const containerA = document.getElementById('block-a-container');
    const containerB = document.getElementById('block-b-container');
    containerA.innerHTML = '';
    containerB.innerHTML = '';

    state.forEach((v, idx) => {
        const row = document.createElement('div');
        row.className = 'py-3.5 px-2 grid grid-cols-1 md:grid-cols-12 gap-3 items-center';

        const sliderClass = v.isNegative ? 'slider-negative w-full' : 'w-full';

        row.innerHTML = `
            <div class="md:col-span-4">
                <div class="text-sm font-semibold text-slate-100">${v.name}</div>
                <div class="text-[11px] font-mono text-slate-400">Peso actual: <span id="w-label-${v.id}" class="text-sky-400 font-bold">${fmt(v.weight)}</span></div>
            </div>
            <div class="md:col-span-3 flex items-center gap-2">
                <input type="range" id="slider-${v.id}" data-idx="${idx}" min="${v.min}" max="${v.max}" step="${v.step}" value="${v.weight}" class="${sliderClass}" aria-label="Peso para ${v.name}">
            </div>
            <div class="md:col-span-5 grid grid-cols-2 gap-2">
                <div class="flex items-center justify-between bg-slate-950 border border-bocaBlue/50 rounded-xl px-2.5 py-1.5">
                    <input type="number" id="in-boca-${v.id}" data-idx="${idx}" data-club="boca" min="0" step="1" value="${v.boca}" class="w-14 bg-transparent text-white font-mono text-sm font-bold focus:outline-none" aria-label="Valor Boca ${v.name}">
                    <span id="pts-boca-${v.id}" class="text-xs font-mono text-bocaGold font-semibold">0</span>
                </div>
                <div class="flex items-center justify-between bg-slate-950 border border-riverRed/50 rounded-xl px-2.5 py-1.5">
                    <input type="number" id="in-river-${v.id}" data-idx="${idx}" data-club="river" min="0" step="1" value="${v.river}" class="w-14 bg-transparent text-white font-mono text-sm font-bold focus:outline-none" aria-label="Valor River ${v.name}">
                    <span id="pts-river-${v.id}" class="text-xs font-mono text-rose-300 font-semibold">0</span>
                </div>
            </div>
        `;

        if (v.isTitle) {
            containerA.appendChild(row);
        } else {
            containerB.appendChild(row);
        }
    });

    // Eventos de sliders
    document.querySelectorAll('input[type="range"]').forEach(slider => {
        slider.addEventListener('input', e => {
            const idx = Number(e.target.dataset.idx);
            state[idx].weight = parseFloat(e.target.value);
            activePreset = null;
            updatePresetButtons();
            recalculate();
        });
    });

    // Eventos de inputs numéricos
    document.querySelectorAll('input[type="number"]').forEach(input => {
        input.addEventListener('input', e => {
            const idx = Number(e.target.dataset.idx);
            const club = e.target.dataset.club;
            const val = Math.max(0, parseFloat(e.target.value) || 0);
            state[idx][club] = val;
            recalculate();
        });
    });
}

function updatePresetButtons() {
    document.querySelectorAll('.preset-btn').forEach(btn => {
        const isActive = btn.dataset.preset === activePreset;
        btn.className = isActive
            ? 'preset-btn px-3 py-2 rounded-xl text-xs font-semibold border transition bg-sky-500/20 border-sky-500/60 text-sky-300'
            : 'preset-btn px-3 py-2 rounded-xl text-xs font-semibold border transition bg-slate-800 border-slate-700 text-slate-300 hover:bg-slate-700';
    });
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

    // Actualizar totales de títulos
    document.getElementById('titles-boca').textContent = fmt(titlesBoca);
    document.getElementById('titles-river').textContent = fmt(titlesRiver);
    document.getElementById('subtotal-titles-boca').textContent = fmt(titlesBoca);
    document.getElementById('subtotal-titles-river').textContent = fmt(titlesRiver);
    document.getElementById('paper-titles-boca').textContent = fmt(titlesBoca);
    document.getElementById('paper-titles-river').textContent = fmt(titlesRiver);

    // Actualizar puntajes
    document.getElementById('score-boca').textContent = fmt(scoreBoca);
    document.getElementById('score-river').textContent = fmt(scoreRiver);
    document.getElementById('paper-live-boca').textContent = `${fmt(scoreBoca)} pts`;
    document.getElementById('paper-live-river').textContent = `${fmt(scoreRiver)} pts`;

    // Diferencial y ganador
    const delta = Math.abs(scoreBoca - scoreRiver);
    document.getElementById('delta-value').textContent = `Δ = ${fmt(delta)}`;
    document.getElementById('paper-live-delta').textContent = `Δ = ${fmt(delta)} pts`;

    const badge = document.getElementById('winner-badge');
    const paperVerdict = document.getElementById('paper-live-verdict');

    if (scoreBoca > scoreRiver) {
        badge.textContent = 'Gana Boca Juniors (CABJ)';
        badge.className = 'px-4 py-2 rounded-xl font-bold text-sm sm:text-base border shadow-md bg-bocaBlue/30 border-bocaGold/70 text-bocaGold';
        paperVerdict.textContent = 'Superioridad: CABJ';
    } else if (scoreRiver > scoreBoca) {
        badge.textContent = 'Gana River Plate (CARP)';
        badge.className = 'px-4 py-2 rounded-xl font-bold text-sm sm:text-base border shadow-md bg-riverRed/25 border-riverRed/70 text-rose-200';
        paperVerdict.textContent = 'Superioridad: CARP';
    } else {
        badge.textContent = 'Empate Técnico';
        badge.className = 'px-4 py-2 rounded-xl font-bold text-sm sm:text-base border shadow-md bg-slate-800 border-slate-600 text-slate-200';
        paperVerdict.textContent = 'Empate Técnico';
    }

    // Barra de proporción (manejando posibles valores <= 0)
    const shift = Math.min(0, scoreBoca, scoreRiver);
    const adjB = scoreBoca - shift;
    const adjR = scoreRiver - shift;
    const totalAdj = adjB + adjR;
    const pctB = totalAdj > 0 ? Math.round((adjB / totalAdj) * 100) : 50;
    const pctR = 100 - pctB;

    document.getElementById('pct-boca').textContent = `${pctB}%`;
    document.getElementById('pct-river').textContent = `${pctR}%`;
    document.getElementById('bar-boca').style.width = `${pctB}%`;
    document.getElementById('bar-river').style.width = `${pctR}%`;

    updateAudit();
    updateGapCalculator(scoreBoca, scoreRiver, delta);
    updateBreakdownChart();
}

/** Semáforo de Auditoría Lógica */
function updateAudit() {
    const getW = id => state.find(v => v.id === id).weight;
    const alerts = [];

    if (getW('ligaAmateur') === 0) {
        alerts.push('Truncamiento histórico: peso de Ligas Amateurs en 0 (cherry-picking temporal).');
    }
    if (getW('descenso') === 0) {
        alerts.push('Omisión de discontinuidad: penalización por descenso anulada en 0.');
    }
    if (getW('ligaProf') >= getW('libertadores')) {
        alerts.push('Inversión jerárquica: Liga Profesional vale igual o más que Copa Libertadores.');
    }
    if (getW('bonus2018') > 0) {
        alerts.push('Sobreajuste a outlier (n=1): Bonus Final 2018 activado artificialmente.');
    }

    const countEl = document.getElementById('audit-count');
    const boxEl = document.getElementById('audit-status-box');
    const lightEl = document.getElementById('audit-light');
    const titleEl = document.getElementById('audit-title');
    const subEl = document.getElementById('audit-subtitle');
    const listEl = document.getElementById('audit-alerts-list');
    const paperAudit = document.getElementById('paper-live-audit');

    countEl.textContent = `${alerts.length} ${alerts.length === 1 ? 'alerta' : 'alertas'}`;

    if (alerts.length === 0) {
        boxEl.className = 'p-3.5 rounded-xl border flex items-center gap-3 bg-emerald-500/10 border-emerald-500/40 text-emerald-300';
        lightEl.className = 'w-4 h-4 rounded-full shrink-0 bg-emerald-400 shadow-[0_0_10px_#34d399]';
        titleEl.textContent = 'Modelo Consistente (Sesgo Bajo)';
        subEl.textContent = 'Los pesos respetan la jerarquía de competencias y la continuidad histórica.';
        paperAudit.textContent = 'Auditoría: Consistente (0 alertas)';
    } else if (alerts.length <= 2) {
        boxEl.className = 'p-3.5 rounded-xl border flex items-center gap-3 bg-amber-500/10 border-amber-500/40 text-amber-300';
        lightEl.className = 'w-4 h-4 rounded-full shrink-0 bg-amber-400 shadow-[0_0_10px_#fbbf24]';
        titleEl.textContent = 'Sesgo Moderado Detectado';
        subEl.textContent = 'Al menos una regla axiomática fue flexibilizada.';
        paperAudit.textContent = `Auditoría: Sesgo Moderado (${alerts.length})`;
    } else {
        boxEl.className = 'p-3.5 rounded-xl border flex items-center gap-3 bg-rose-500/10 border-rose-500/40 text-rose-300';
        lightEl.className = 'w-4 h-4 rounded-full shrink-0 bg-rose-500 shadow-[0_0_10px_#f43f5e]';
        titleEl.textContent = 'Modelo Forzado (Sesgo Alto)';
        subEl.textContent = 'Múltiples violaciones axiomáticas para alterar el resultado.';
        paperAudit.textContent = `Auditoría: Forzado (${alerts.length} alertas)`;
    }

    listEl.innerHTML = alerts.length
        ? alerts.map(a => `<li class="p-2.5 rounded-xl bg-slate-950 border border-slate-800 text-slate-300 flex gap-2"><span class="text-rose-400 font-bold">!</span><span>${a}</span></li>`).join('')
        : '<li class="text-slate-500 italic">No se registran alertas axiomáticas con la configuración actual.</li>';
}

/** Calculadora Automática de Brecha (⌈Δ / w_k⌉) */
function updateGapCalculator(scoreBoca, scoreRiver, delta) {
    const intro = document.getElementById('gap-intro');
    const container = document.getElementById('gap-cards-container');
    container.innerHTML = '';

    if (delta === 0) {
        intro.textContent = 'Los clubes se encuentran en empate técnico exacto (Δ = 0).';
        return;
    }

    const trailing = scoreBoca > scoreRiver ? 'River Plate (CARP)' : 'Boca Juniors (CABJ)';
    const leading = scoreBoca > scoreRiver ? 'CABJ' : 'CARP';
    intro.innerHTML = `Para empatar a <strong>${leading}</strong> (Δ = ${fmt(delta)} pts), <strong>${trailing}</strong> necesitaría:`;

    const candidates = [
        { id: 'intercontinental', label: 'Intercontinentales' },
        { id: 'libertadores', label: 'Libertadores' },
        { id: 'ligaProf', label: 'Ligas Prof.' },
        { id: 'descenso', label: `Descensos de ${leading}`, isPenalty: true }
    ];

    candidates.forEach(c => {
        const v = state.find(item => item.id === c.id);
        const absW = Math.abs(v.weight);
        const card = document.createElement('div');
        card.className = 'p-3 rounded-xl bg-slate-950 border border-slate-800 flex flex-col justify-between';

        if (absW > 0) {
            const needed = Math.ceil(delta / absW);
            card.innerHTML = `
                <span class="text-[11px] font-mono text-slate-400">${c.label}</span>
                <span class="text-xl font-extrabold font-mono text-sky-400 mt-1">+${needed}</span>
                <span class="text-[10px] font-mono text-slate-500">w = ${fmt(v.weight)}</span>
            `;
        } else {
            card.innerHTML = `
                <span class="text-[11px] font-mono text-slate-400">${c.label}</span>
                <span class="text-sm font-mono text-slate-500 mt-1">N/A (w = 0)</span>
            `;
        }
        container.appendChild(card);
    });
}

/** Gráfico de Desglose por Categoría (10 categorías en HTML/CSS puro) */
function updateBreakdownChart() {
    const container = document.getElementById('breakdown-chart');
    container.innerHTML = '';

    const maxAbs = Math.max(1, ...state.map(v => Math.max(Math.abs(v.boca * v.weight), Math.abs(v.river * v.weight))));

    state.forEach(v => {
        const pB = v.boca * v.weight;
        const pR = v.river * v.weight;
        const wB = Math.round((Math.abs(pB) / maxAbs) * 100);
        const wR = Math.round((Math.abs(pR) / maxAbs) * 100);

        const item = document.createElement('div');
        item.className = 'space-y-1';
        item.innerHTML = `
            <div class="flex justify-between text-[11px] font-mono">
                <span class="text-slate-300 truncate pr-2">${v.name}</span>
                <span class="shrink-0">
                    <span class="text-bocaGold">${pB >= 0 ? '+' : ''}${fmt(pB)}</span>
                    <span class="text-slate-600 mx-1">/</span>
                    <span class="text-rose-300">${pR >= 0 ? '+' : ''}${fmt(pR)}</span>
                </span>
            </div>
            <div class="space-y-1">
                <div class="w-full h-2 bg-slate-800 rounded-full overflow-hidden">
                    <div class="h-full ${pB < 0 ? 'bg-rose-600' : 'bg-bocaGold'} transition-all duration-300" style="width: ${wB}%"></div>
                </div>
                <div class="w-full h-2 bg-slate-800 rounded-full overflow-hidden">
                    <div class="h-full ${pR < 0 ? 'bg-rose-600' : 'bg-riverRed'} transition-all duration-300" style="width: ${wR}%"></div>
                </div>
            </div>
        `;
        container.appendChild(item);
    });
}
