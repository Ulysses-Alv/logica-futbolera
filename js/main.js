/** Eventos globales al cargar la ventana */
window.addEventListener('DOMContentLoaded', () => {
    loadSavedState();
    renderControls();
    initAnalyticalContainers();
    updatePresetButtons();
    recalculate();
    initPaperInteractions();

    // Pestañas + navegación por teclado (Left / Right)
    const btnSim = document.getElementById('btn-tab-simulador');
    const btnPaper = document.getElementById('btn-tab-paper');
    btnSim.addEventListener('click', () => switchTab('simulador'));
    btnPaper.addEventListener('click', () => switchTab('paper'));

    [btnSim, btnPaper].forEach(tabBtn => {
        tabBtn.addEventListener('keydown', e => {
            if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
                e.preventDefault();
                const nextBtn = tabBtn === btnSim ? btnPaper : btnSim;
                switchTab(nextBtn === btnPaper ? 'paper' : 'simulador');
                nextBtn.focus();
            }
        });
    });

    // Toggle editar conteos base (77 vs 73)
    const btnToggleCounts = document.getElementById('btn-toggle-counts');
    if (btnToggleCounts) {
        btnToggleCounts.addEventListener('click', () => {
            showCountsEditor = !showCountsEditor;
            btnToggleCounts.setAttribute('aria-pressed', showCountsEditor ? 'true' : 'false');
            btnToggleCounts.textContent = showCountsEditor ? 'Ocultar edición de conteos' : 'Editar conteos (77 vs 73)';
            renderControls();
            recalculate();
        });
    }

    // Presets
    document.querySelectorAll('.preset-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            const key = btn.dataset.preset;
            const preset = PRESETS[key];
            if (!preset) return;
            state.forEach(v => {
                if (preset[v.id] !== undefined) {
                    v.weight = preset[v.id];
                    const slider = document.getElementById(`slider-${v.id}`);
                    if (slider) {
                        slider.value = v.weight;
                        updateSliderFill(slider, v);
                    }
                }
            });
            activePreset = detectActivePreset();
            updatePresetButtons();
            recalculate();
            saveState();
        });
    });

    // Reset base
    document.getElementById('btn-reset-base').addEventListener('click', () => {
        state = BASE_VARIABLES.map(v => ({ ...v }));
        activePreset = 'A';
        renderControls();
        updatePresetButtons();
        recalculate();
        saveState();
    });

    // Botón de salto desde alarma global hacia la auditoría
    const btnJumpAudit = document.getElementById('btn-jump-audit');
    if (btnJumpAudit) {
        btnJumpAudit.addEventListener('click', () => {
            if (activeTab !== 'simulador') switchTab('simulador');
            const auditPanel = document.getElementById('audit-panel');
            if (auditPanel) auditPanel.scrollIntoView({ behavior: 'smooth', block: 'center' });
        });
    }

    // Sticky mini-scoreboard cuando el marcador principal sale de vista
    const mainScoreboard = document.getElementById('main-scoreboard');
    const miniScoreboard = document.getElementById('mini-scoreboard');
    if (mainScoreboard && miniScoreboard && 'IntersectionObserver' in window) {
        const observer = new IntersectionObserver(entries => {
            const entry = entries[0];
            const show = activeTab === 'simulador' && !entry.isIntersecting;
            miniScoreboard.classList.toggle('is-visible', show);
            miniScoreboard.setAttribute('aria-hidden', show ? 'false' : 'true');
        }, { threshold: 0.05 });
        observer.observe(mainScoreboard);
    }

    // Nota de Debreu desplegable: asegurar render KaTeX al abrir
    const methodDetails = document.getElementById('method-note');
    if (methodDetails) {
        methodDetails.addEventListener('toggle', () => {
            if (methodDetails.open) {
                renderKaTeX(methodDetails);
                applyKaTeXFallbackIfUnavailable();
            }
        });
    }

    // Imprimir / Guardar PDF sin mutar el DOM (.hidden lo expande @media print)
    let tabBeforePrint = null;
    document.getElementById('btn-print-pdf').addEventListener('click', () => {
        tabBeforePrint = activeTab;
        if (activeTab !== 'paper') {
            switchTab('paper');
        }
        renderKaTeX(document.getElementById('paper-sheet'));
        setTimeout(() => window.print(), 150);
    });

    window.addEventListener('afterprint', () => {
        if (tabBeforePrint && tabBeforePrint !== activeTab) {
            switchTab(tabBeforePrint);
        }
        tabBeforePrint = null;
    });
});

// Renderizado inicial de KaTeX en Simulador (nota Debreu) y Paper
window.addEventListener('load', () => {
    renderKaTeX(document.getElementById('tab-simulador'));
    renderKaTeX(document.getElementById('paper-sheet'));
    applyKaTeXFallbackIfUnavailable();
});
