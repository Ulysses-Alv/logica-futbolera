let activeTab = 'simulador';

/** Cambiar entre pestañas con semántica WAI-ARIA completa */
function switchTab(tabName) {
    activeTab = tabName === 'paper' ? 'paper' : 'simulador';

    const colEl = document.getElementById('app-column');
    const simEl = document.getElementById('tab-simulador');
    const paperEl = document.getElementById('tab-paper');
    const btnSim = document.getElementById('btn-tab-simulador');
    const btnPaper = document.getElementById('btn-tab-paper');
    const miniBar = document.getElementById('mini-scoreboard');

    const isPaper = activeTab === 'paper';

    simEl.classList.toggle('hidden', isPaper);
    paperEl.classList.toggle('hidden', !isPaper);
    if (colEl) colEl.classList.toggle('paper-active', isPaper);

    btnSim.classList.toggle('is-active', !isPaper);
    btnSim.setAttribute('aria-selected', !isPaper ? 'true' : 'false');
    btnSim.setAttribute('tabindex', !isPaper ? '0' : '-1');

    btnPaper.classList.toggle('is-active', isPaper);
    btnPaper.setAttribute('aria-selected', isPaper ? 'true' : 'false');
    btnPaper.setAttribute('tabindex', isPaper ? '0' : '-1');

    if (isPaper) {
        if (miniBar) {
            miniBar.classList.remove('is-visible');
            miniBar.setAttribute('aria-hidden', 'true');
        }
        renderKaTeX(document.getElementById('paper-sheet'));
    }
}

/** Actualiza contador, estado disabled y label de un bloque de demostración */
function syncProofBoxUI(proofBox) {
    const steps = Array.from(proofBox.querySelectorAll('.proof-step'));
    const visibleCount = steps.filter(s => !s.classList.contains('hidden')).length;
    const allOpen = visibleCount === steps.length;

    const counter = proofBox.querySelector('.proof-counter');
    const btnNext = proofBox.querySelector('.proof-next');
    const btnAll = proofBox.querySelector('.proof-all');

    if (counter) counter.textContent = `Paso ${visibleCount} / ${steps.length}`;
    if (btnNext) btnNext.disabled = allOpen;
    if (btnAll) btnAll.textContent = allOpen ? 'Colapsar' : 'Ver completa';
}

function syncGlobalProofButton() {
    const btnToggleAll = document.getElementById('btn-toggle-all-proofs');
    if (!btnToggleAll) return;

    const allSteps = Array.from(document.querySelectorAll('[data-proof] .proof-step'));
    const anyHidden = allSteps.some(s => s.classList.contains('hidden'));
    const allExpanded = !anyHidden;

    btnToggleAll.setAttribute('aria-pressed', allExpanded ? 'true' : 'false');
    btnToggleAll.textContent = allExpanded ? 'Colapsar demostraciones' : 'Expandir demostraciones';
}

/** Inicialización de eventos del Paper Académico */
function initPaperInteractions() {
    // Demostraciones paso a paso
    document.querySelectorAll('[data-proof]').forEach(proofBox => {
        const steps = Array.from(proofBox.querySelectorAll('.proof-step'));
        const btnNext = proofBox.querySelector('.proof-next');
        const btnAll = proofBox.querySelector('.proof-all');

        syncProofBoxUI(proofBox);

        if (btnNext) {
            btnNext.addEventListener('click', () => {
                const nextHidden = steps.find(s => s.classList.contains('hidden'));
                if (nextHidden) {
                    nextHidden.classList.remove('hidden');
                    renderKaTeX(nextHidden);
                    syncProofBoxUI(proofBox);
                    syncGlobalProofButton();
                }
            });
        }

        if (btnAll) {
            btnAll.addEventListener('click', () => {
                const anyHidden = steps.some(s => s.classList.contains('hidden'));
                steps.forEach((s, i) => {
                    if (anyHidden) {
                        s.classList.remove('hidden');
                    } else if (i > 0) {
                        s.classList.add('hidden');
                    }
                });
                if (anyHidden) renderKaTeX(proofBox);
                syncProofBoxUI(proofBox);
                syncGlobalProofButton();
            });
        }
    });

    syncGlobalProofButton();

    // Botón global Expandir / Colapsar todas las demostraciones
    const btnToggleAll = document.getElementById('btn-toggle-all-proofs');
    btnToggleAll.addEventListener('click', () => {
        const anyHidden = Array.from(document.querySelectorAll('[data-proof] .proof-step'))
            .some(s => s.classList.contains('hidden'));

        document.querySelectorAll('[data-proof]').forEach(proofBox => {
            const steps = Array.from(proofBox.querySelectorAll('.proof-step'));
            steps.forEach((s, i) => {
                if (anyHidden) {
                    s.classList.remove('hidden');
                } else if (i > 0) {
                    s.classList.add('hidden');
                }
            });
            syncProofBoxUI(proofBox);
        });

        if (anyHidden) {
            renderKaTeX(document.getElementById('paper-sheet'));
        }
        syncGlobalProofButton();
    });

    // Acordeones accesibles de refutación (button + aria-expanded)
    document.querySelectorAll('.refutation-trigger').forEach(trigger => {
        trigger.addEventListener('click', () => {
            const targetId = trigger.getAttribute('aria-controls');
            const body = targetId ? document.getElementById(targetId) : null;
            const hint = trigger.querySelector('.refutation-hint');
            if (!body) return;

            const willOpen = body.classList.contains('hidden');
            body.classList.toggle('hidden', !willOpen);
            trigger.setAttribute('aria-expanded', willOpen ? 'true' : 'false');
            if (hint) hint.textContent = willOpen ? 'Ocultar ↑' : 'Expandir ↓';
            if (willOpen) renderKaTeX(body);
        });
    });

    // Botón Volver al Simulador al pie del Paper
    const btnBack = document.getElementById('btn-back-simulador');
    if (btnBack) {
        btnBack.addEventListener('click', () => {
            switchTab('simulador');
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    }
}
