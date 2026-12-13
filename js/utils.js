/** Renderiza fórmulas matemáticas KaTeX en un nodo o en todo el paper */
function renderKaTeX(targetEl) {
    try {
        if (typeof renderMathInElement === 'function' && targetEl) {
            renderMathInElement(targetEl, {
                delimiters: [
                    { left: '$$', right: '$$', display: true },
                    { left: '$', right: '$', display: false }
                ],
                throwOnError: false
            });
        }
    } catch (err) {
        console.warn('Error al renderizar KaTeX:', err);
    }
}

function fmt(num) {
    return Number.isInteger(num) ? String(num) : num.toFixed(1).replace(/\.0$/, '');
}
