/** Renderiza fórmulas matemáticas KaTeX en un nodo evitando re-escaneos */
function renderKaTeX(targetEl, force) {
    if (!targetEl) return;
    if (!force && targetEl.dataset.katexDone === '1') return;

    try {
        if (typeof renderMathInElement === 'function') {
            renderMathInElement(targetEl, {
                delimiters: [
                    { left: '$$', right: '$$', display: true },
                    { left: '$', right: '$', display: false }
                ],
                throwOnError: false
            });
            targetEl.dataset.katexDone = '1';
        }
    } catch (err) {
        console.warn('Error al renderizar KaTeX:', err);
    }
}

/** Reemplaza fórmulas sueltas si el CDN de KaTeX no llegó a cargar */
function applyKaTeXFallbackIfUnavailable() {
    if (typeof renderMathInElement === 'function') return;
    const debreu = document.getElementById('debreu-formula');
    if (debreu && debreu.textContent.includes('$')) {
        debreu.textContent = 'S(x) = ∑ wᵢ vᵢ(x)';
    }
}

function fmt(num) {
    return Number.isInteger(num) ? String(num) : num.toFixed(1).replace(/\.0$/, '');
}
