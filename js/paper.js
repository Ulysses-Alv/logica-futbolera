let allProofsExpanded = false;

/** Cambiar entre pestañas */
function switchTab(tabName) {
    const simEl = document.getElementById('tab-simulador');
    const paperEl = document.getElementById('tab-paper');
    const btnSim = document.getElementById('btn-tab-simulador');
    const btnPaper = document.getElementById('btn-tab-paper');

    if (tabName === 'simulador') {
        simEl.classList.remove('hidden');
        paperEl.classList.add('hidden');
        btnSim.className = 'tab-btn px-3.5 py-2 rounded-xl text-xs sm:text-sm font-bold border transition bg-sky-500/20 border-sky-500/60 text-sky-300';
        btnPaper.className = 'tab-btn px-3.5 py-2 rounded-xl text-xs sm:text-sm font-bold border transition bg-slate-900 border-slate-700 text-slate-300 hover:bg-slate-800';
    } else {
        simEl.classList.add('hidden');
        paperEl.classList.remove('hidden');
        btnPaper.className = 'tab-btn px-3.5 py-2 rounded-xl text-xs sm:text-sm font-bold border transition bg-sky-500/20 border-sky-500/60 text-sky-300';
        btnSim.className = 'tab-btn px-3.5 py-2 rounded-xl text-xs sm:text-sm font-bold border transition bg-slate-900 border-slate-700 text-slate-300 hover:bg-slate-800';
        renderKaTeX(document.getElementById('paper-sheet'));
    }
}

/** Inicialización de eventos del Paper Académico */
function initPaperInteractions() {
    // Demostraciones paso a paso
    document.querySelectorAll('[data-proof]').forEach(proofBox => {
        const steps = Array.from(proofBox.querySelectorAll('.proof-step'));
        const btnNext = proofBox.querySelector('.proof-next');
        const btnAll = proofBox.querySelector('.proof-all');

        if (btnNext) {
            btnNext.addEventListener('click', () => {
                const nextHidden = steps.find(s => s.classList.contains('hidden'));
                if (nextHidden) {
                    nextHidden.classList.remove('hidden');
                    renderKaTeX(nextHidden);
                }
            });
        }
        if (btnAll) {
            btnAll.addEventListener('click', () => {
                steps.forEach(s => s.classList.remove('hidden'));
                renderKaTeX(proofBox);
            });
        }
    });

    // Botón global Expandir / Colapsar todas las demostraciones
    const btnToggleAll = document.getElementById('btn-toggle-all-proofs');
    btnToggleAll.addEventListener('click', () => {
        allProofsExpanded = !allProofsExpanded;
        document.querySelectorAll('[data-proof]').forEach(proofBox => {
            const steps = Array.from(proofBox.querySelectorAll('.proof-step'));
            steps.forEach((s, i) => {
                if (allProofsExpanded) {
                    s.classList.remove('hidden');
                } else if (i > 0) {
                    s.classList.add('hidden');
                }
            });
        });
        btnToggleAll.textContent = allProofsExpanded
            ? 'Colapsar demostraciones'
            : 'Expandir todas las demostraciones';
        if (allProofsExpanded) {
            renderKaTeX(document.getElementById('paper-sheet'));
        }
    });

    // Tarjetas desplegables de refutación
    document.querySelectorAll('.refutation-card').forEach(card => {
        card.addEventListener('click', () => {
            const body = card.querySelector('.refutation-body');
            const hint = card.querySelector('.refutation-hint');
            const isHidden = body.classList.contains('hidden');
            body.classList.toggle('hidden');
            hint.textContent = isHidden ? 'Ocultar ↑' : 'Expandir ↓';
            if (isHidden) renderKaTeX(body);
        });
    });

    // Toggle Modo Lectura Claro / Oscuro
    const btnMode = document.getElementById('btn-toggle-paper-mode');
    const sheet = document.getElementById('paper-sheet');
    btnMode.addEventListener('click', () => {
        const isDark = sheet.classList.toggle('paper-dark');
        btnMode.textContent = isDark
            ? 'Modo Lectura: Oscuro (Cambiar a Claro)'
            : 'Modo Lectura: Claro (Cambiar a Oscuro)';
    });
}
