/** Eventos globales al cargar la ventana */
window.addEventListener('DOMContentLoaded', () => {
    renderControls();
    recalculate();
    initPaperInteractions();

    // Pestañas
    document.getElementById('btn-tab-simulador').addEventListener('click', () => switchTab('simulador'));
    document.getElementById('btn-tab-paper').addEventListener('click', () => switchTab('paper'));

    // Presets
    document.querySelectorAll('.preset-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            const key = btn.dataset.preset;
            const preset = PRESETS[key];
            if (!preset) return;
            activePreset = key;
            state.forEach(v => {
                if (preset[v.id] !== undefined) {
                    v.weight = preset[v.id];
                    const slider = document.getElementById(`slider-${v.id}`);
                    if (slider) slider.value = v.weight;
                }
            });
            updatePresetButtons();
            recalculate();
        });
    });

    // Reset base
    document.getElementById('btn-reset-base').addEventListener('click', () => {
        state = BASE_VARIABLES.map(v => ({ ...v }));
        activePreset = 'A';
        renderControls();
        updatePresetButtons();
        recalculate();
    });

    // Imprimir / Guardar PDF
    document.getElementById('btn-print-pdf').addEventListener('click', () => {
        switchTab('paper');
        document.querySelectorAll('.proof-step.hidden, .refutation-body.hidden').forEach(el => {
            el.classList.remove('hidden');
        });
        renderKaTeX(document.getElementById('paper-sheet'));
        setTimeout(() => window.print(), 250);
    });
});

// Asegurar renderizado inicial de KaTeX cuando termine de cargar el CDN
window.addEventListener('load', () => {
    renderKaTeX(document.getElementById('paper-sheet'));
});
