/** Static content of the academic paper (rendered with KaTeX). */
document.getElementById('paper-sheet').innerHTML = String.raw`
                <!-- Encabezado Académico -->
                <header class="text-center space-y-4 border-b pb-8 p-heading">
                    <h2 class="text-2xl sm:text-3xl font-bold leading-snug">
                        Formalización axiomática de la grandeza futbolística: refutación de falacias de sustitución y modelado estadístico de jerarquías en el fútbol argentino
                    </h2>
                </header>

                <!-- Resumen -->
                <section class="p-box border rounded-2xl p-5 sm:p-6 space-y-3">
                    <h3 class="font-sans text-xs font-bold uppercase tracking-widest text-sky-600 dark:text-sky-400">Resumen</h3>
                    <p class="text-sm sm:text-base">
                        Comparación formal entre el Club Atlético Boca Juniors ($\text{CABJ}$) y el Club Atlético River Plate ($\text{CARP}$) a partir de nueve axiomas, doce teoremas y la refutación de ocho objeciones frecuentes. Incluye un simulador de pesos sincronizado con los resultados.
                    </p>
                </section>

                <!-- SECCIÓN 1: SISTEMA AXIOMÁTICO -->
                <section class="space-y-4">
                    <h3 class="text-xl sm:text-2xl font-bold border-b pb-2 p-heading">
                        1. Sistema Axiomático
                    </h3>
                    <div class="grid grid-cols-1 md:grid-cols-3 gap-4 font-sans text-xs sm:text-sm">
                        <div class="p-box border rounded-xl p-4 space-y-2.5">
                            <div class="font-mono text-xs font-bold uppercase text-sky-600">Bloque I • Orden de Competencias y Completitud</div>
                            <p><strong>A1. Orden de Competencias:</strong> $\text{MdC} \gtrsim \text{Int} > \text{Lib} > \text{Sud} > \text{Liga} > \text{Copa Nac.}$</p>
                            <p><strong>A2. Completitud Temporal:</strong> Evaluar el dominio oficial completo AFA (amateurismo + profesionalismo). Truncar en 1931 es <em>cherry-picking</em>.</p>
                            <p><strong>A3. Elemento Máximo Global:</strong> $\forall x \in C \setminus \{\text{RM}\}, \; \text{RM} > x$.</p>
                        </div>
                        <div class="p-box border rounded-xl p-4 space-y-2.5">
                            <div class="font-mono text-xs font-bold uppercase text-rose-600">Bloque II • Penalizaciones y Función de Costo</div>
                            <p><strong>A4. Monotonicidad de Descensos:</strong> La grandeza es estrictamente decreciente respecto a $\text{Desc}(x)$.</p>
                            <p><strong>A5. Asimetría de la Derrota (1ra vs 2da):</strong> Si $\text{Cat}(y_1)=1$ y $\text{Cat}(y_2)=2$, el costo reputacional cumple $P(x, y_2) > P(x, y_1)$.</p>
                        </div>
                        <div class="p-box border rounded-xl p-4 space-y-2.5">
                            <div class="font-mono text-xs font-bold uppercase text-amber-600">Bloque III • Dominio Directo, Masa y Ruido</div>
                            <p><strong>A6. Historial Directo:</strong> $H(x, y) > 0$ expresa dominio empírico directo.</p>
                            <p><strong>A7. Mano a Mano Ponderado:</strong> Minimizar derrotas eliminatorias ponderadas por jerarquía (A1).</p>
                            <p><strong>A8. Masa Crítica:</strong> Relevancia proporcional a la base poblacional $|U(x)|$.</p>
                            <p><strong>A9. Principio de Parsimonia (Filtro de Ruido):</strong> Variables exógenas secundarias tienen peso $\epsilon \to 0$.</p>
                        </div>
                    </div>
                </section>

                <!-- SECCIÓN 2: TEOREMAS FUNDAMENTALES -->
                <section class="space-y-6">
                    <h3 class="text-xl sm:text-2xl font-bold border-b pb-2 p-heading">
                        2. Teoremas Fundamentales
                    </h3>

                    <!-- Teorema 1 -->
                    <div class="p-box border-l-4 border-l-sky-500 border rounded-r-2xl p-5 space-y-3" data-proof>
                        <div class="flex flex-wrap items-center justify-between gap-2">
                            <h4 class="font-sans font-bold text-base">Teorema 1: Teorema del Techo y Falacia de Sustitución</h4>
                            <div class="proof-controls flex gap-1.5 font-sans">
                                <button type="button" class="proof-next px-2.5 py-1 rounded-lg bg-sky-600 text-white text-xs font-semibold hover:bg-sky-500 transition">Siguiente paso</button>
                                <button type="button" class="proof-all px-2.5 py-1 rounded-lg bg-slate-700 text-white text-xs font-semibold hover:bg-slate-600 transition">Ver completa</button>
                            </div>
                        </div>
                        <div class="space-y-2 text-sm">
                            <div class="proof-step p-step border rounded-xl p-3">
                                <strong>Paso 1:</strong> Sea $E: C \to \mathbb{R}_{\ge 0}$ una métrica exógena (p. ej., rating histórico Elo/IFFHS), restringida a finales internacionales oficiales ($F_{\text{int}}$):
                                $$T(x) = \arg\max_{y \in C} \Big\{ E(y) \;\Big|\; (x, y) \in F_{\text{int}} \land \text{Gana}(x, y) \Big\}$$
                            </div>
                            <div class="proof-step hidden p-step border rounded-xl p-3">
                                <strong>Paso 2:</strong> Dado que $\forall x \in C, \; E(T(x)) \ge E(x)$, inferir $T(\text{CARP}) = \text{CABJ} \land T(\text{CABJ}) = k \implies T(\text{CARP}) = k$ confunde un elemento con su imagen. Aplicando el operador $T$ a ambos miembros de la premisa rival:
                                $$T\bigl(T(\text{CARP})\bigr) = T(\text{CABJ})$$
                            </div>
                            <div class="proof-step hidden p-step border rounded-xl p-3">
                                <strong>Paso 3:</strong> Dadas las finales internacionales $T(\text{CABJ}) = \text{RM}$ (Intercontinental 2000) y $T(\text{CARP}) = \text{CABJ}$ (Libertadores 2018), por instanciación universal de A3 ($E(\text{RM}) > E(\text{CABJ})$) y sustitución de iguales:
                                $$E\bigl(T(\text{CABJ})\bigr) = E(\text{RM}) > E(\text{CABJ}) = E\bigl(T(\text{CARP})\bigr) \quad \blacksquare$$
                            </div>
                        </div>
                    </div>

                    <!-- Teorema 2: Continuidad de Categoría + Gráfico SVG -->
                    <div class="p-box border-l-4 border-l-rose-500 border rounded-r-2xl p-5 space-y-4" data-proof>
                        <div class="flex flex-wrap items-center justify-between gap-2">
                            <h4 class="font-sans font-bold text-base">Teorema 2: Continuidad de Categoría</h4>
                            <div class="proof-controls flex gap-1.5 font-sans">
                                <button type="button" class="proof-next px-2.5 py-1 rounded-lg bg-sky-600 text-white text-xs font-semibold hover:bg-sky-500 transition">Siguiente paso</button>
                                <button type="button" class="proof-all px-2.5 py-1 rounded-lg bg-slate-700 text-white text-xs font-semibold hover:bg-slate-600 transition">Ver completa</button>
                            </div>
                        </div>
                        <div class="space-y-2 text-sm">
                            <div class="proof-step p-step border rounded-xl p-3">
                                <strong>Paso 1:</strong> Sea $D(x, t) \in \{1, 2\}$ la división en el año $t \ge 1931$. Para Boca Juniors se verifica $\forall t \ge 1931, \; D(\text{CABJ}, t) = 1$, constituyendo una función constante y continua en todo su dominio profesional.
                            </div>
                            <div class="proof-step hidden p-step border rounded-xl p-3">
                                <strong>Paso 2:</strong> Para River Plate existe $t_0 = 2011$ tal que $\lim_{t \to t_0^-} D(\text{CARP}, t) = 1 \neq D(\text{CARP}, t_0) = 2$, evidenciando una <strong>discontinuidad de salto</strong> irreversible $\blacksquare$.
                            </div>
                        </div>
                        <!-- Gráfico SVG Responsivo -->
                        <svg viewBox="0 0 600 170" class="w-full h-auto rounded-xl border border-slate-300 dark:border-slate-700" role="img" aria-label="Continuidad de categoría CABJ vs discontinuidad de salto CARP en 2011">
                            <rect x="0" y="0" width="600" height="170" class="p-svg-bg"/>
                            <line x1="70" y1="45" x2="560" y2="45" class="p-svg-grid" stroke-dasharray="4 4"/>
                            <line x1="70" y1="120" x2="560" y2="120" class="p-svg-grid" stroke-dasharray="4 4"/>
                            <line x1="70" y1="20" x2="70" y2="140" class="p-svg-grid"/>
                            <line x1="70" y1="140" x2="560" y2="140" class="p-svg-grid"/>
                            <text x="60" y="49" text-anchor="end" font-size="11" font-family="monospace" class="p-svg-text">1ra (1)</text>
                            <text x="60" y="124" text-anchor="end" font-size="11" font-family="monospace" class="p-svg-text">2da (2)</text>
                            <text x="75" y="156" font-size="10" font-family="monospace" class="p-svg-text">1931</text>
                            <text x="455" y="156" text-anchor="middle" font-size="10" font-family="monospace" fill="#D91E2A" font-weight="bold">t₀ = 2011</text>
                            <text x="555" y="156" text-anchor="end" font-size="10" font-family="monospace" class="p-svg-text">Actual</text>
                            <line x1="75" y1="40" x2="555" y2="40" stroke="#0038A8" stroke-width="3"/>
                            <text x="85" y="31" font-size="10" font-family="monospace" fill="#0038A8" font-weight="bold">D(CABJ, t) = 1 (Continua)</text>
                            <line x1="75" y1="50" x2="450" y2="50" stroke="#D91E2A" stroke-width="2.5"/>
                            <circle cx="450" cy="50" r="4" fill="#ffffff" stroke="#D91E2A" stroke-width="2"/>
                            <line x1="450" y1="120" x2="468" y2="120" stroke="#D91E2A" stroke-width="3"/>
                            <circle cx="450" cy="120" r="4" fill="#D91E2A"/>
                            <circle cx="468" cy="120" r="4" fill="#ffffff" stroke="#D91E2A" stroke-width="2"/>
                            <line x1="468" y1="50" x2="555" y2="50" stroke="#D91E2A" stroke-width="2.5"/>
                            <circle cx="468" cy="50" r="3.5" fill="#D91E2A"/>
                            <text x="459" y="108" text-anchor="middle" font-size="9.5" font-family="monospace" fill="#D91E2A">Salto (B Nac.)</text>
                        </svg>
                    </div>

                    <!-- Teorema 3 -->
                    <div class="p-box border-l-4 border-l-emerald-500 border rounded-r-2xl p-5 space-y-3" data-proof>
                        <div class="flex flex-wrap items-center justify-between gap-2">
                            <h4 class="font-sans font-bold text-base">Teorema 3: Lema de la Repetibilidad del Techo</h4>
                            <div class="proof-controls flex gap-1.5 font-sans">
                                <button type="button" class="proof-next px-2.5 py-1 rounded-lg bg-sky-600 text-white text-xs font-semibold hover:bg-sky-500 transition">Siguiente paso</button>
                                <button type="button" class="proof-all px-2.5 py-1 rounded-lg bg-slate-700 text-white text-xs font-semibold hover:bg-slate-600 transition">Ver completa</button>
                            </div>
                        </div>
                        <div class="space-y-2 text-sm">
                            <div class="proof-step p-step border rounded-xl p-3">
                                <strong>Paso 1:</strong> Sea $H(x)$ el conjunto de títulos mundiales obtenidos frente a campeones de Europa: $|H(\text{CABJ})| = 3$ (Borussia Mönchengladbach 1977, Real Madrid 2000, Milan 2003) frente a $|H(\text{CARP})| = 1$ (Steaua Bucarest 1986).
                            </div>
                            <div class="proof-step hidden p-step border rounded-xl p-3">
                                <strong>Conclusión:</strong> $|H(\text{CABJ})| > |H(\text{CARP})|$ descarta la hipótesis de varianza positiva aislada y confirma la reproducibilidad experimental del techo mundial $\blacksquare$.
                            </div>
                        </div>
                    </div>

                    <!-- Teorema 4 -->
                    <div class="p-box border-l-4 border-l-indigo-500 border rounded-r-2xl p-5 space-y-3" data-proof>
                        <div class="flex flex-wrap items-center justify-between gap-2">
                            <h4 class="font-sans font-bold text-base">Teorema 4: Jerarquía Lexicográfica</h4>
                            <div class="proof-controls flex gap-1.5 font-sans">
                                <button type="button" class="proof-next px-2.5 py-1 rounded-lg bg-sky-600 text-white text-xs font-semibold hover:bg-sky-500 transition">Siguiente paso</button>
                                <button type="button" class="proof-all px-2.5 py-1 rounded-lg bg-slate-700 text-white text-xs font-semibold hover:bg-slate-600 transition">Ver completa</button>
                            </div>
                        </div>
                        <div class="space-y-2 text-sm">
                            <div class="proof-step p-step border rounded-xl p-3">
                                <strong>Paso 1:</strong> Definimos el vector $V(x) = (\text{Int}(x), \text{Loc}(x)) \in \mathbb{N}^2$. Que $\text{Int}(\text{CABJ}) > \text{Int}(\text{CARP})$ y $\text{Loc}(\text{CARP}) > \text{Loc}(\text{CABJ})$ no implica contradicción: son coordenadas ortogonales distintas.
                            </div>
                            <div class="proof-step hidden p-step border rounded-xl p-3">
                                <strong>Paso 2:</strong> Bajo el axioma $\text{Int} \succ \text{Loc}$, el orden lexicográfico $\succ_{\text{lex}}$ se resuelve en la primera componente:
                                $$V(\text{CABJ}) \succ_{\text{lex}} V(\text{CARP})$$
                                Afirmar que la ventaja local se propaga al superconjunto internacional incurre en una <em>falacia de composición</em> $\blacksquare$.
                            </div>
                        </div>
                    </div>

                    <!-- Teorema 5 -->
                    <div class="p-box border-l-4 border-l-purple-500 border rounded-r-2xl p-5 space-y-3" data-proof>
                        <div class="flex flex-wrap items-center justify-between gap-2">
                            <h4 class="font-sans font-bold text-base">Teorema 5: Refutación del «Nacimiento en los 2000»</h4>
                            <div class="proof-controls flex gap-1.5 font-sans">
                                <button type="button" class="proof-next px-2.5 py-1 rounded-lg bg-sky-600 text-white text-xs font-semibold hover:bg-sky-500 transition">Siguiente paso</button>
                                <button type="button" class="proof-all px-2.5 py-1 rounded-lg bg-slate-700 text-white text-xs font-semibold hover:bg-slate-600 transition">Ver completa</button>
                            </div>
                        </div>
                        <div class="space-y-2 text-sm">
                            <div class="proof-step p-step border rounded-xl p-3">
                                <strong>Paso 1:</strong> Al 31/12/1999 ambos estaban empatados en Libertadores ($2$ vs $2$) e Intercontinentales ($1$ vs $1$), y Boca sumaba Supercopa (1989), Recopa (1990), Master (1992) y Copa de Oro (1993).
                            </div>
                            <div class="proof-step hidden p-step border rounded-xl p-3">
                                <strong>Paso 2:</strong> Conceder que Boca nació en el 2000 implica con $E(x) = \frac{\text{Títulos}_{\text{int}}(x)}{\text{Años}(x)}$ que superó a un rival con 99 años de ventaja con una eficiencia 5 veces superior.
                            </div>
                            <div class="proof-step hidden p-step border rounded-xl p-3">
                                <strong>Paso 3:</strong> Los picos de títulos en las décadas del 30, 60, 70 y 2000 demuestran una tendencia estructural sostenida $\blacksquare$.
                            </div>
                        </div>
                    </div>

                    <!-- Teorema 6 -->
                    <div class="p-box border-l-4 border-l-amber-500 border rounded-r-2xl p-5 space-y-3" data-proof>
                        <div class="flex flex-wrap items-center justify-between gap-2">
                            <h4 class="font-sans font-bold text-base">Teorema 6: Robustez ante Remoción del Máximo</h4>
                            <div class="proof-controls flex gap-1.5 font-sans">
                                <button type="button" class="proof-next px-2.5 py-1 rounded-lg bg-sky-600 text-white text-xs font-semibold hover:bg-sky-500 transition">Siguiente paso</button>
                                <button type="button" class="proof-all px-2.5 py-1 rounded-lg bg-slate-700 text-white text-xs font-semibold hover:bg-slate-600 transition">Ver completa</button>
                            </div>
                        </div>
                        <div class="space-y-2 text-sm">
                            <div class="proof-step p-step border rounded-xl p-3">
                                <strong>Paso 1:</strong> Se remueve el año de mayor rendimiento de cada club (estimador recortado).
                            </div>
                            <div class="proof-step hidden p-step border rounded-xl p-3">
                                <strong>Paso 2:</strong> Al remover el año máximo de cada club, $\text{CABJ} \setminus \{2000\}$ conserva 5 Libertadores, 2 Intercontinentales (incluyendo Milan 2003), 0 descensos y ventaja en el historial; mientras $\text{CARP} \setminus \{2018\}$ queda con 3 Libertadores, 1 Intercontinental y 1 descenso:
                                $$\text{CABJ} \setminus \{2000\} > \text{CARP} \setminus \{2018\} \quad \blacksquare$$
                            </div>
                        </div>
                    </div>
                </section>

                <!-- SECCIÓN 3: TEOREMAS COMPLEMENTARIOS -->
                <section class="space-y-6">
                    <h3 class="text-xl sm:text-2xl font-bold border-b pb-2 p-heading">
                        3. Teoremas Complementarios
                    </h3>

                    <!-- Teorema 7 -->
                    <div class="p-box border-l-4 border-l-rose-600 border rounded-r-2xl p-5 space-y-3" data-proof>
                        <div class="flex flex-wrap items-center justify-between gap-2">
                            <h4 class="font-sans font-bold text-base">Teorema 7: Teorema del Ínfimo Estricto (Piso Histórico)</h4>
                            <div class="proof-controls flex gap-1.5 font-sans">
                                <button type="button" class="proof-next px-2.5 py-1 rounded-lg bg-sky-600 text-white text-xs font-semibold hover:bg-sky-500 transition">Siguiente paso</button>
                                <button type="button" class="proof-all px-2.5 py-1 rounded-lg bg-slate-700 text-white text-xs font-semibold hover:bg-slate-600 transition">Ver completa</button>
                            </div>
                        </div>
                        <div class="space-y-2 text-sm">
                            <div class="proof-step p-step border rounded-xl p-3">
                                <strong>Paso 1:</strong> El piso de una función institucional $S(x, t)$ se mide por su ínfimo ($\inf$). Incluso en sus peores crisis (1949 o la crisis de 1984 jugando con camisetas pintadas con fibrón), Boca jamás perforó la frontera de la categoría: $\inf S(\text{CABJ}) \ge 1\text{ra División}$.
                            </div>
                            <div class="proof-step hidden p-step border rounded-xl p-3">
                                <strong>Paso 2:</strong> River sí perforó su cota inferior estructural al descender en 2011 ($\inf S(\text{CARP}) = \text{B Nacional}$). Por lo tanto:
                                $$\inf S(\text{CABJ}) > \inf S(\text{CARP}) \quad \blacksquare$$
                            </div>
                        </div>
                    </div>

                    <!-- Teorema 8 -->
                    <div class="p-box border-l-4 border-l-sky-500 border rounded-r-2xl p-5 space-y-3" data-proof>
                        <div class="flex flex-wrap items-center justify-between gap-2">
                            <h4 class="font-sans font-bold text-base">Teorema 8: Teorema de Eficiencia de Conversión en Libertadores</h4>
                            <div class="proof-controls flex gap-1.5 font-sans">
                                <button type="button" class="proof-next px-2.5 py-1 rounded-lg bg-sky-600 text-white text-xs font-semibold hover:bg-sky-500 transition">Siguiente paso</button>
                                <button type="button" class="proof-all px-2.5 py-1 rounded-lg bg-slate-700 text-white text-xs font-semibold hover:bg-slate-600 transition">Ver completa</button>
                            </div>
                        </div>
                        <div class="space-y-2 text-sm">
                            <div class="proof-step p-step border rounded-xl p-3">
                                <strong>Paso 1:</strong> Definimos la probabilidad empírica de consagrarse campeón dado que el club clasificó a la Copa Libertadores:
                                $$P(\text{Título} \mid \text{Participación}) = \frac{\text{Títulos Lib.}}{\text{Participaciones}}$$
                            </div>
                            <div class="proof-step hidden p-step border rounded-xl p-3">
                                <strong>Paso 2:</strong> Boca registra $\frac{6}{32} \approx 18{,}75\%$ (casi 1 título cada 5 participaciones), frente a River con $\frac{4}{41} \approx 9{,}75\%$ (más de 10 participaciones por copa). Boca casi duplica la tasa de conversión continental $\blacksquare$.
                            </div>
                        </div>
                    </div>

                    <!-- Teorema 9 -->
                    <div class="p-box border-l-4 border-l-amber-500 border rounded-r-2xl p-5 space-y-3" data-proof>
                        <div class="flex flex-wrap items-center justify-between gap-2">
                            <h4 class="font-sans font-bold text-base">Teorema 9: Teorema del Máximo Drawdown Temporal</h4>
                            <div class="proof-controls flex gap-1.5 font-sans">
                                <button type="button" class="proof-next px-2.5 py-1 rounded-lg bg-sky-600 text-white text-xs font-semibold hover:bg-sky-500 transition">Siguiente paso</button>
                                <button type="button" class="proof-all px-2.5 py-1 rounded-lg bg-slate-700 text-white text-xs font-semibold hover:bg-slate-600 transition">Ver completa</button>
                            </div>
                        </div>
                        <div class="space-y-2 text-sm">
                            <div class="proof-step p-step border rounded-xl p-3">
                                <strong>Paso 1:</strong> Sea $\max \Delta t_{\text{sequía}}$ el intervalo más largo sin títulos oficiales.
                            </div>
                            <div class="proof-step hidden p-step border rounded-xl p-3">
                                <strong>Paso 2:</strong> River registra $\max \Delta t_{\text{sequía}}(\text{CARP}) = 18\text{ años}$ (1957–1975), mientras Boca registra $\max \Delta t_{\text{sequía}}(\text{CABJ}) = 8\text{ años}$ en títulos oficiales (1981–1989). A menor drawdown, mayor consistencia histórica $\blacksquare$.
                            </div>
                        </div>
                    </div>

                    <!-- Teorema 10 -->
                    <div class="p-box border-l-4 border-l-emerald-500 border rounded-r-2xl p-5 space-y-3" data-proof>
                        <div class="flex flex-wrap items-center justify-between gap-2">
                            <h4 class="font-sans font-bold text-base">Teorema 10: Lema de Precedencia Continental</h4>
                            <div class="proof-controls flex gap-1.5 font-sans">
                                <button type="button" class="proof-next px-2.5 py-1 rounded-lg bg-sky-600 text-white text-xs font-semibold hover:bg-sky-500 transition">Siguiente paso</button>
                                <button type="button" class="proof-all px-2.5 py-1 rounded-lg bg-slate-700 text-white text-xs font-semibold hover:bg-slate-600 transition">Ver completa</button>
                            </div>
                        </div>
                        <div class="space-y-2 text-sm">
                            <div class="proof-step p-step border rounded-xl p-3">
                                <strong>Paso 1:</strong> Sea $t_0(x)$ el año de la primera conquista de América:
                                $$t_0(\text{CABJ}) = 1977 < t_0(\text{CARP}) = 1986$$
                            </div>
                            <div class="proof-step hidden p-step border rounded-xl p-3">
                                <strong>Conclusión:</strong> Boca alcanzó la cima continental 9 años antes; cuando River levantó su primera Libertadores, Boca ya era bicampeón de América y campeón del mundo $\blacksquare$.
                            </div>
                        </div>
                    </div>

                    <!-- Teorema 11 -->
                    <div class="p-box border-l-4 border-l-indigo-500 border rounded-r-2xl p-5 space-y-3" data-proof>
                        <div class="flex flex-wrap items-center justify-between gap-2">
                            <h4 class="font-sans font-bold text-base">Teorema 11: Teorema de la Asimetría de Extremos</h4>
                            <div class="proof-controls flex gap-1.5 font-sans">
                                <button type="button" class="proof-next px-2.5 py-1 rounded-lg bg-sky-600 text-white text-xs font-semibold hover:bg-sky-500 transition">Siguiente paso</button>
                                <button type="button" class="proof-all px-2.5 py-1 rounded-lg bg-slate-700 text-white text-xs font-semibold hover:bg-slate-600 transition">Ver completa</button>
                            </div>
                        </div>
                        <div class="space-y-2 text-sm">
                            <div class="proof-step p-step border rounded-xl p-3">
                                <strong>Paso 1:</strong> Evaluando la diferencia máxima de goles $\Delta G$ en el historial oficial del Superclásico: $\max \Delta G(\text{CABJ}) = +6$ (Boca 6–0 River, 1928) frente a $\max \Delta G(\text{CARP}) = +4$ (River 5–1 Boca, 1941).
                            </div>
                            <div class="proof-step hidden p-step border rounded-xl p-3">
                                <strong>Conclusión:</strong> El extremo superior de la distribución de goleadas favorece a $\text{CABJ}$ por un margen de dos goles $\blacksquare$.
                            </div>
                        </div>
                    </div>

                    <!-- Teorema 12 -->
                    <div class="p-box border-l-4 border-l-purple-500 border rounded-r-2xl p-5 space-y-3" data-proof>
                        <div class="flex flex-wrap items-center justify-between gap-2">
                            <h4 class="font-sans font-bold text-base">Teorema 12: Teorema de Resistencia bajo Estrés Externo (Stress Test)</h4>
                            <div class="proof-controls flex gap-1.5 font-sans">
                                <button type="button" class="proof-next px-2.5 py-1 rounded-lg bg-sky-600 text-white text-xs font-semibold hover:bg-sky-500 transition">Siguiente paso</button>
                                <button type="button" class="proof-all px-2.5 py-1 rounded-lg bg-slate-700 text-white text-xs font-semibold hover:bg-slate-600 transition">Ver completa</button>
                            </div>
                        </div>
                        <div class="space-y-2 text-sm">
                            <div class="proof-step p-step border rounded-xl p-3">
                                <strong>Paso 1:</strong> El entorno más competitivo de CONMEBOL son los clubes brasileños.
                            </div>
                            <div class="proof-step hidden p-step border rounded-xl p-3">
                                <strong>Conclusión:</strong> Boca mantiene un porcentaje superior de victorias y series eliminatorias ganadas ante clubes de Brasil en instancias decisivas, demostrando mayor resistencia bajo carga máxima $\blacksquare$.
                            </div>
                        </div>
                    </div>
                </section>

                <!-- SECCIÓN 4: REFUTACIÓN DE OBJECIONES -->
                <section class="space-y-4">
                    <h3 class="text-xl sm:text-2xl font-bold border-b pb-2 p-heading">
                        4. Refutación de Objeciones
                    </h3>
                    <div class="grid grid-cols-1 md:grid-cols-2 gap-4 font-sans">
                        <!-- 1 -->
                        <div class="refutation-card p-box border rounded-xl p-4 cursor-pointer space-y-2">
                            <div class="flex justify-between items-start gap-2">
                                <h4 class="font-bold text-sm">1. Objeción del Ciclo 2014–2019</h4>
                                <span class="refutation-hint text-xs font-mono text-sky-600 shrink-0">Expandir ↓</span>
                            </div>
                            <div class="refutation-body hidden pt-2 border-t border-slate-300 dark:border-slate-700 text-xs sm:text-sm p-muted">
                                <strong>Cherry-Picking / Ventana Arbitraria:</strong> Recortar $I = [2014, 2019] \subset T$ a posteriori introduce sesgo de selección; un modelo válido debe evaluarse sobre el dominio histórico completo $T$.
                            </div>
                        </div>

                        <!-- 2 -->
                        <div class="refutation-card p-box border rounded-xl p-4 cursor-pointer space-y-2">
                            <div class="flex justify-between items-start gap-2">
                                <h4 class="font-bold text-sm">2. Objeción del Peso Infinito de Madrid 2018</h4>
                                <span class="refutation-hint text-xs font-mono text-sky-600 shrink-0">Expandir ↓</span>
                            </div>
                            <div class="refutation-body hidden pt-2 border-t border-slate-300 dark:border-slate-700 text-xs sm:text-sm p-muted">
                                <strong>Petición de Principio y Overfitting ($n=1$):</strong> Afirmar que vencer a $\text{CABJ}$ supera a vencer al $\text{RM}$ implica por absurdo $\text{CABJ} > \text{RM}$, además de sobreajustar toda la muestra a un único <em>outlier</em>.
                            </div>
                        </div>

                        <!-- 3 -->
                        <div class="refutation-card p-box border rounded-xl p-4 cursor-pointer space-y-2">
                            <div class="flex justify-between items-start gap-2">
                                <h4 class="font-bold text-sm">3. Objeción de los Títulos Locales del Profesionalismo</h4>
                                <span class="refutation-hint text-xs font-mono text-sky-600 shrink-0">Expandir ↓</span>
                            </div>
                            <div class="refutation-body hidden pt-2 border-t border-slate-300 dark:border-slate-700 text-xs sm:text-sm p-muted">
                                <strong>Falacia de la Submuestra y Jerarquía de Conjuntos:</strong> Evaluar únicamente $L_{\text{prof}} \subset U$ ignora la continuidad oficial AFA (era amateur) y las variables de mayor peso internacional ($C_{\text{int}}$).
                            </div>
                        </div>

                        <!-- 4 -->
                        <div class="refutation-card p-box border rounded-xl p-4 cursor-pointer space-y-2">
                            <div class="flex justify-between items-start gap-2">
                                <h4 class="font-bold text-sm">4. Objeción de la Resiliencia Post-2011</h4>
                                <span class="refutation-hint text-xs font-mono text-sky-600 shrink-0">Expandir ↓</span>
                            </div>
                            <div class="refutation-body hidden pt-2 border-t border-slate-300 dark:border-slate-700 text-xs sm:text-sm p-muted">
                                <strong>Confusión entre Derivada $f'(t)$ y Valor Absoluto $f(t)$:</strong> Una pendiente positiva pronunciada tras caer a un mínimo absoluto (B Nacional) indica recuperación, no superioridad estructural frente a quien nunca perdió la categoría.
                            </div>
                        </div>

                        <!-- 5 -->
                        <div class="refutation-card p-box border rounded-xl p-4 cursor-pointer space-y-2">
                            <div class="flex justify-between items-start gap-2">
                                <h4 class="font-bold text-sm">5. Falacia de la Equivalencia de Instancias</h4>
                                <span class="refutation-hint text-xs font-mono text-sky-600 shrink-0">Expandir ↓</span>
                            </div>
                            <div class="refutation-body hidden pt-2 border-t border-slate-300 dark:border-slate-700 text-xs sm:text-sm p-muted space-y-2">
                                <p><strong>Objeción:</strong> Sostener que si $T(\text{CABJ}) = \text{RM}$ por un partido, cualquier club doméstico que haya vencido al Real Madrid en liga regular tendría el mismo techo.</p>
                                <ul class="list-disc pl-5 space-y-1">
                                    <li><strong>Restricción al dominio $F_{\text{int}}$:</strong> Enfrentar al campeón de Europa en final mundial exige ganar la Libertadores; un cruce obligatorio de fixture regular queda fuera del dominio.</li>
                                    <li><strong>Varianza vs. instancia única:</strong> Ganar un pequeño porcentaje a lo largo de decenas de partidos de liga es ruido estadístico; Boca registra $100\%$ de efectividad en final oficial ante el $\text{RM}$ (2000) y replicó ante el Milan (2003).</li>
                                    <li><strong>Destrucción Mutua Asimétrica:</strong> Rechazar el criterio de instancia única invalida Tokio 2000 pero destruye automáticamente Madrid 2018, devolviendo el debate al modelo agregado donde $\text{CABJ}$ lidera.</li>
                                </ul>
                            </div>
                        </div>

                        <!-- 6 -->
                        <div class="refutation-card p-box border rounded-xl p-4 cursor-pointer space-y-2">
                            <div class="flex justify-between items-start gap-2">
                                <h4 class="font-bold text-sm">6. Falacia del Estado Transitorio y Gerrymandering Temporal</h4>
                                <span class="refutation-hint text-xs font-mono text-sky-600 shrink-0">Expandir ↓</span>
                            </div>
                            <div class="refutation-body hidden pt-2 border-t border-slate-300 dark:border-slate-700 text-xs sm:text-sm p-muted space-y-2">
                                <p><strong>Objeción:</strong> Afirmar que $\text{CARP}$ estuvo más tiempo arriba en el historial, lideró más años en títulos y dominó casi todas las décadas.</p>
                                <ul class="list-disc pl-5 space-y-1">
                                    <li><strong>Auditoría empírica:</strong> La premisa del historial es falsa: $\text{CABJ}$ lideró ~75 años contra 36 de $\text{CARP}$ y hoy lidera el total oficial $77$ a $72$.</li>
                                    <li><strong>Estado Transitorio:</strong> En procesos acumulativos $F(t)$, la jerarquía se evalúa en $t_{\text{actual}}$, no en fotos parciales intermedias.</li>
                                    <li><strong>Gerrymandering Temporal:</strong> Discretizar en bloques de 10 años oculta la integral acumulada y la jerarquía (ganar los 2000 con 4 Libertadores y 2 Intercontinentales supera décadas locales ajustadas).</li>
                                </ul>
                            </div>
                        </div>

                        <!-- 7 -->
                        <div class="refutation-card p-box border rounded-xl p-4 cursor-pointer space-y-2">
                            <div class="flex justify-between items-start gap-2">
                                <h4 class="font-bold text-sm">7. Objeción de Inferiores, Selección y Venta Más Cara — Teorema de la Función Objetivo Exógena</h4>
                                <span class="refutation-hint text-xs font-mono text-sky-600 shrink-0">Expandir ↓</span>
                            </div>
                            <div class="refutation-body hidden pt-2 border-t border-slate-300 dark:border-slate-700 text-xs sm:text-sm p-muted space-y-2">
                                <p><strong>Dato:</strong> River lidera en venta récord de inferiores (Franco Mastantuono ~60M totales / 45M cláusula; Enzo Fernández y Saviola 28M vs. Fernando Gago 27,8M y Aaron Anselmino 21M) y en aporte histórico de jugadores formados a planteles mundialistas de la Selección.</p>
                                <ul class="list-disc pl-5 space-y-1">
                                    <li><strong>Principio de Parsimonia (Axioma A9) y Error de Variable Objetivo:</strong> Un club grande no es un fondo de inversión ni una academia exportadora; su función objetivo es maximizar títulos $S(x)$, no el margen de reventa (bajo ese criterio, Ajax, Benfica o Argentinos Juniors superarían al Real Madrid o Bayern Múnich).</li>
                                    <li><strong>Variable instrumental (<em>input</em>) vs. resultado final (<em>output</em>):</strong> Transformar menores ingresos por ventas en más títulos totales ($77$ vs $72$), más Libertadores ($6$ vs $4$) y más Mundiales ($3$ vs $1$) demuestra mayor eficiencia institucional.</li>
                                </ul>
                            </div>
                        </div>

                        <!-- 8 -->
                        <div class="refutation-card p-box border rounded-xl p-4 cursor-pointer space-y-2">
                            <div class="flex justify-between items-start gap-2">
                                <h4 class="font-bold text-sm">8. Objeción del Padrón de Socios vs. Hinchas — Teorema de la Demanda Censurada</h4>
                                <span class="refutation-hint text-xs font-mono text-sky-600 shrink-0">Expandir ↓</span>
                            </div>
                            <div class="refutation-body hidden pt-2 border-t border-slate-300 dark:border-slate-700 text-xs sm:text-sm p-muted space-y-2">
                                <p><strong>Datos:</strong> El Informe AFA 2025 (publicado en enero 2026) registra $352.712$ socios de River vs. $282.644$ de Boca; sin embargo, en encuestas nacionales históricas Boca ganó $12$ de $13$ mediciones y en el Censo de Hinchadas 2026 (~90.000 participaciones) lideró en $23$ de los $24$ distritos del país.</p>
                                <ul class="list-disc pl-5 space-y-1">
                                    <li><strong>(A) Heterogeneidad de la Unidad de Medida (Sesgo de Precio):</strong> Incluir abonos de fidelización de bajo costo (~$\frac{1}{3}$ del adherente de Boca) reduce la barrera económica $P$ e infla $Q(P)$, rompiendo la equivalencia muestral.</li>
                                    <li><strong>(B) Censura por Restricción de Oferta (<em>Right-Censoring</em>):</strong> Ante capacidad física saturada $K$ en La Bombonera, freno al ingreso de activos y restricciones ajenas de aforo, el padrón observado mide el techo de oferta y no la demanda real:
                                    $$\text{Socios}_{\text{obs}}(x) = \min\big(D(x), \; K(x)\big)$$</li>
                                    <li><strong>(C) Dominancia Poblacional y Proyección Global:</strong> La masa crítica $U(x)$ se mide sobre población total y proyección cultural mundial, no sobre un subconjunto censurado de carnets.</li>
                                </ul>
                            </div>
                        </div>
                    </div>
                </section>

                <!-- SECCIÓN 5: RESULTADOS DEL SIMULADOR -->
                <section class="space-y-4">
                    <h3 class="text-xl sm:text-2xl font-bold border-b pb-2 p-heading">
                        5. Resultados del Simulador
                    </h3>
                    <p class="text-xs sm:text-sm font-sans p-muted">
                        Puntajes con los pesos actuales del simulador: $S(x) = \sum w_i v_i(x)$.
                    </p>
                    <div class="p-box border rounded-2xl p-5 font-sans grid grid-cols-1 sm:grid-cols-3 gap-4 text-center">
                        <div class="p-step border rounded-xl p-3">
                            <div class="text-xs font-mono uppercase text-bocaBlue font-bold">CABJ (Boca Juniors)</div>
                            <div id="paper-live-boca" class="text-2xl font-extrabold font-mono mt-1">0 pts</div>
                            <div class="text-xs font-mono p-muted mt-1">Títulos: <strong id="paper-titles-boca">77</strong></div>
                        </div>
                        <div class="p-step border rounded-xl p-3 flex flex-col justify-center">
                            <div id="paper-live-verdict" class="text-sm font-bold">—</div>
                            <div id="paper-live-delta" class="text-xs font-mono p-muted mt-1">&Delta; = 0 pts</div>
                            <div id="paper-live-audit" class="text-xs font-mono mt-1 font-semibold">Auditoría: —</div>
                        </div>
                        <div class="p-step border rounded-xl p-3">
                            <div class="text-xs font-mono uppercase text-riverRed font-bold">CARP (River Plate)</div>
                            <div id="paper-live-river" class="text-2xl font-extrabold font-mono mt-1">0 pts</div>
                            <div class="text-xs font-mono p-muted mt-1">Títulos: <strong id="paper-titles-river">72</strong></div>
                        </div>
                    </div>
                </section>
`;
