import { soundEngine } from './audio.js';

function escapeHtml(str) {
  return String(str)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

export class ChallengeManager {
  constructor(modalRoot, callbacks = {}) {
    this.root = modalRoot;
    this.callbacks = callbacks;
    this.activeMission = null;
    this.hintLevel = 0;
    this.attempts = 0;
    this.dragSelectedTokenId = null;
  }

  close() {
    this.root.classList.add('hidden');
    this.root.innerHTML = '';
    this.activeMission = null;
  }

  openWorkbench(worldDef, state) {
    const tools = Object.values(worldDef.toolCatalog || {});
    const inv = state.inventory || {};

    const toolsHtml = tools.map((tool) => {
      const owned = Boolean(state.tools?.[tool.id]);
      const recipeEntries = Object.entries(tool.recipe || {});
      const canCraft = recipeEntries.every(([itemId, qty]) => (inv[itemId] || 0) >= qty);

      const reqText = recipeEntries
        .map(([itemId, qty]) => {
          const have = inv[itemId] || 0;
          const label = itemId.replaceAll('_', ' ');
          const okClass = have >= qty ? 'text-ok' : 'text-muted';
          return `<span class="${okClass} tabular-nums">${escapeHtml(label)}: ${have}/${qty}</span>`;
        })
        .join(' <span aria-hidden="true">·</span> ');

      return `
        <div class="workbench-card">
          <div class="workbench-card-head">
            <div>
              <h3 class="card-title">${escapeHtml(tool.name)}</h3>
              <p class="card-sub">${escapeHtml(tool.description)}</p>
            </div>
            <span class="status-label ${owned ? 'status-ok' : 'status-neutral'}">
              ${owned ? 'Fabricada' : 'Pendiente'}
            </span>
          </div>
          <div class="workbench-recipe">${reqText}</div>
          <div class="workbench-actions">
            ${
              owned
                ? `<button type="button" class="btn btn-secondary" disabled>En inventario</button>`
                : `<button type="button" class="btn btn-primary" data-craft-tool="${escapeHtml(tool.id)}" ${
                    canCraft ? '' : 'disabled'
                  }>Fabricar herramienta</button>`
            }
          </div>
        </div>
      `;
    }).join('');

    this.root.innerHTML = `
      <div class="modal-backdrop" data-close-modal="1"></div>
      <div class="modal-dialog modal-lg" role="dialog" aria-modal="true" aria-labelledby="wb-title">
        <div class="modal-header">
          <div>
            <div class="meta-line">${escapeHtml(worldDef.name)} · Mesa de Crafteo</div>
            <h2 id="wb-title" class="modal-title">Taller de Herramientas Curriculares</h2>
          </div>
          <button type="button" class="btn btn-ghost" data-close-modal="1" aria-label="Cerrar">Cerrar</button>
        </div>
        <div class="modal-body">
          <p class="lead-note">Explora los cofres del terreno para reunir materiales y pistas. Luego fabrica la herramienta necesaria para desbloquear cada baliza de desafío.</p>
          <div class="workbench-grid">${toolsHtml}</div>
        </div>
      </div>
    `;
    this.root.classList.remove('hidden');

    this.root.querySelectorAll('[data-close-modal]').forEach((el) => {
      el.addEventListener('click', () => this.close());
    });

    this.root.querySelectorAll('[data-craft-tool]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const toolId = btn.getAttribute('data-craft-tool');
        const tool = worldDef.toolCatalog[toolId];
        if (!tool) return;
        soundEngine.playCraft();
        this.callbacks.onCraftTool?.(tool);
        this.openWorkbench(worldDef, this.callbacks.getState());
      });
    });
  }

  openChestNote(entry) {
    this.root.innerHTML = `
      <div class="modal-backdrop" data-close-modal="1"></div>
      <div class="modal-dialog modal-sm" role="dialog" aria-modal="true" aria-labelledby="chest-title">
        <div class="modal-header">
          <div>
            <div class="meta-line">Exploración · Material y Pista</div>
            <h2 id="chest-title" class="modal-title">${escapeHtml(entry.label)}</h2>
          </div>
          <button type="button" class="btn btn-ghost" data-close-modal="1">Cerrar</button>
        </div>
        <div class="modal-body">
          <p class="clue-box">${escapeHtml(entry.clue)}</p>
          <p class="muted-note">Se guardó este recurso en tu mochila y la pista quedó registrada para tu desafío.</p>
        </div>
        <div class="modal-footer">
          <button type="button" class="btn btn-primary" data-close-modal="1">Continuar explorando</button>
        </div>
      </div>
    `;
    this.root.classList.remove('hidden');
    this.root.querySelectorAll('[data-close-modal]').forEach((el) => {
      el.addEventListener('click', () => this.close());
    });
  }

  openMission(mission, worldDef, state, blueprintProgress) {
    this.activeMission = mission;
    this.hintLevel = 0;
    this.attempts = 0;

    const toolDef = worldDef.toolCatalog?.[mission.requiredTool];
    const hasTool = !mission.requiredTool || Boolean(state.tools?.[mission.requiredTool]);
    const alreadySolved = Boolean(state.missions?.[mission.id]?.completed);
    const needsBuild = Boolean(mission.requiresVoxelBuild);
    const buildDone = !needsBuild || alreadySolved || (blueprintProgress.filled >= blueprintProgress.total && blueprintProgress.total > 0);

    // Gate check: encourage exploration & crafting first!
    if (!hasTool || !buildDone) {
      const missingParts = [];
      if (!hasTool && toolDef) {
        missingParts.push(`<li><strong>Herramienta requerida:</strong> ${escapeHtml(toolDef.name)} — reúne los recursos en los cofres del mapa y fabrícala en la Mesa de Crafteo.</li>`);
      }
      if (!buildDone) {
        missingParts.push(`<li><strong>Construcción en el mundo 3D:</strong> Coloca los bloques en la estructura guía del puente (<span class="tabular-nums">${blueprintProgress.filled}/${blueprintProgress.total}</span> completados).</li>`);
      }

      this.root.innerHTML = `
        <div class="modal-backdrop" data-close-modal="1"></div>
        <div class="modal-dialog modal-md" role="dialog" aria-modal="true" aria-labelledby="gate-title">
          <div class="modal-header">
            <div>
              <div class="meta-line">${escapeHtml(worldDef.name)} · ${escapeHtml(mission.eje)} · ${escapeHtml(mission.ap)}</div>
              <h2 id="gate-title" class="modal-title">${escapeHtml(mission.title)}</h2>
            </div>
            <button type="button" class="btn btn-ghost" data-close-modal="1">Cerrar</button>
          </div>
          <div class="modal-body">
            <p class="lead-note">${escapeHtml(mission.narrative)}</p>
            <div class="callout-box">
              <div class="callout-title">Requisitos previos en el mundo</div>
              <ul class="req-list">${missingParts.join('')}</ul>
            </div>
          </div>
          <div class="modal-footer">
            ${!hasTool ? `<button type="button" class="btn btn-secondary" id="open-wb-shortcut">Ir a Mesa de Crafteo</button>` : ''}
            <button type="button" class="btn btn-primary" data-close-modal="1">Volver al mundo 3D</button>
          </div>
        </div>
      `;
      this.root.classList.remove('hidden');
      this.root.querySelectorAll('[data-close-modal]').forEach((el) => {
        el.addEventListener('click', () => this.close());
      });
      this.root.querySelector('#open-wb-shortcut')?.addEventListener('click', () => {
        this.openWorkbench(worldDef, state);
      });
      return;
    }

    // Build interactive challenge body
    const bodyHtml = this.renderChallengeBody(mission);

    this.root.innerHTML = `
      <div class="modal-backdrop" data-close-modal="1"></div>
      <div class="modal-dialog modal-xl" role="dialog" aria-modal="true" aria-labelledby="chal-title">
        <div class="modal-header">
          <div>
            <div class="meta-line">${escapeHtml(worldDef.name)} · ${escapeHtml(mission.eje)} · ${escapeHtml(mission.ap)} · ${escapeHtml(mission.pci)}</div>
            <h2 id="chal-title" class="modal-title">${escapeHtml(mission.title)}</h2>
          </div>
          <button type="button" class="btn btn-ghost" data-close-modal="1">Cerrar</button>
        </div>

        <div class="modal-body">
          <p class="lead-note">${escapeHtml(mission.narrative)}</p>
          ${alreadySolved ? `<div class="status-banner status-ok">Desafío ya completado. Puedes repasarlo y volver a probar tus estrategias sin límite.</div>` : ''}
          <div id="challenge-interactive-area">${bodyHtml}</div>
          <div id="challenge-hint-area" class="hint-area hidden"></div>
          <div id="challenge-feedback" class="feedback-area hidden" aria-live="polite"></div>
        </div>

        <div class="modal-footer">
          <button type="button" class="btn btn-secondary" id="btn-show-hint">Pedir pista (${mission.hints?.length || 0} disponibles)</button>
          <button type="button" class="btn btn-primary" id="btn-verify-challenge">Verificar solución</button>
        </div>
      </div>
    `;

    this.root.classList.remove('hidden');
    this.wireChallengeInteractions(mission, worldDef);
  }

  renderChallengeBody(mission) {
    const d = mission.data;
    switch (mission.challengeType) {
      case 'number_mechanism': {
        const dialsHtml = d.dials.map((dial) => `
          <div class="mech-control">
            <div class="mech-head">
              <label for="dial-${dial.id}">${escapeHtml(dial.label)}</label>
              <strong id="dial-val-${dial.id}" class="tabular-nums">${dial.initial}${escapeHtml(dial.unit)}</strong>
            </div>
            <input type="range" id="dial-${dial.id}" min="${dial.min}" max="${dial.max}" step="${dial.step}" value="${dial.initial}" data-dial-id="${dial.id}" />
            <div class="range-bounds tabular-nums"><span>${dial.min}</span><span>${dial.max}</span></div>
          </div>
        `).join('');

        return `
          <div class="challenge-section">
            <h3 class="section-subtitle">1. Sincronización de engranajes numéricos</h3>
            <div class="mech-grid">${dialsHtml}</div>
          </div>
          <div class="challenge-section">
            <h3 class="section-subtitle">${escapeHtml(d.numberLineTitle || '2. Recta numérica (racionales positivos)')}</h3>
            <p class="field-prompt">${escapeHtml(d.numberLine.prompt)}</p>
            <div class="numberline-box">
              <div class="numberline-ticks tabular-nums">
                <span>0</span><span>0,25</span><span>0,50</span><span>0,75</span><span>1,00</span>
              </div>
              <input type="range" id="numline-input" min="0" max="1" step="0.05" value="0.25" />
              <div class="numberline-readout">Posición seleccionada: <strong id="numline-val" class="tabular-nums">0,25</strong></div>
            </div>
          </div>
          <div class="challenge-section">
            <h3 class="section-subtitle">${escapeHtml(d.scientificPickTitle || '3. Escritura en millones')}</h3>
            <p class="field-prompt">${escapeHtml(d.scientificPick.prompt)}</p>
            <div class="option-grid">
              ${d.scientificPick.options.map((opt, idx) => `
                <label class="option-card">
                  <input type="radio" name="sci-pick" value="${idx}" />
                  <span class="tabular-nums">${escapeHtml(opt)}</span>
                </label>
              `).join('')}
            </div>
          </div>
        `;
      }

      case 'geometry_simela': {
        const lenLabel = `Largo: ${d.tank?.lengthM ?? 4} m`;
        const widLabel = d.tank?.widthLabel || `Ancho: ${d.tank?.widthM ?? 2.5} m`;
        const hgtLabel = d.tank?.heightLabel || `${d.tank?.heightCm ?? 200} cm`;
        return `
          <div class="challenge-split">
            <div class="diagram-panel">
              <h3 class="section-subtitle">${escapeHtml(d.diagramTitle || 'Esquema del depósito prismático')}</h3>
              <svg viewBox="0 0 320 200" class="geo-svg" aria-label="Esquema geométrico tridimensional">
                <polygon points="60,60 200,60 260,30 120,30" fill="rgba(217,119,6,0.18)" stroke="#d97706" stroke-width="2" />
                <polygon points="60,60 200,60 200,150 60,150" fill="rgba(59,130,246,0.16)" stroke="#2563eb" stroke-width="2" />
                <polygon points="200,60 260,30 260,120 200,150" fill="rgba(37,99,235,0.28)" stroke="#1d4ed8" stroke-width="2" />
                <text x="130" y="172" text-anchor="middle" fill="#0f172a" font-size="13" font-family="JetBrains Mono, monospace">${escapeHtml(lenLabel)}</text>
                <text x="242" y="150" text-anchor="start" fill="#0f172a" font-size="12" font-family="JetBrains Mono, monospace">${escapeHtml(widLabel)}</text>
                <text x="48" y="110" text-anchor="end" fill="#b45309" font-size="12" font-family="JetBrains Mono, monospace">${escapeHtml(hgtLabel)}</text>
              </svg>
              <p class="muted-note">Puente 3D en el cañón: verificado y construido.</p>
            </div>
            <div>
              <h3 class="section-subtitle">1. Cálculos de medidas, figuras y unidades</h3>
              <div class="inputs-stack">
                ${d.questions.map((q) => `
                  <div class="input-row">
                    <label for="geo-${q.id}">${escapeHtml(q.label)}</label>
                    <div class="input-unit-wrap">
                      <input type="number" step="any" id="geo-${q.id}" class="text-input tabular-nums" placeholder="0" />
                      <span class="unit-tag">${escapeHtml(q.unit)}</span>
                    </div>
                  </div>
                `).join('')}
              </div>
              <h3 class="section-subtitle" style="margin-top: 16px;">2. Clasificación de cuerpos 3D</h3>
              <p class="field-prompt">${escapeHtml(d.solidClassify.prompt)}</p>
              <div class="option-grid">
                ${d.solidClassify.options.map((opt, idx) => `
                  <label class="option-card">
                    <input type="radio" name="solid-pick" value="${idx}" />
                    <span>${escapeHtml(opt)}</span>
                  </label>
                `).join('')}
              </div>
            </div>
          </div>
        `;
      }

      case 'stats_lab': {
        const maxVal = Math.max(...d.dataset.map((x) => x.value), 10);
        const barsSvg = d.dataset.map((pt, idx) => {
          const barH = Math.round((pt.value / maxVal) * 110);
          const x = 24 + idx * 46;
          const y = 135 - barH;
          return `
            <g>
              <rect x="${x}" y="${y}" width="30" height="${barH}" rx="4" fill="#d97706" />
              <text x="${x + 15}" y="${y - 6}" text-anchor="middle" font-size="12" font-weight="600" fill="#0f172a" font-family="JetBrains Mono, monospace">${pt.value}</text>
              <text x="${x + 15}" y="154" text-anchor="middle" font-size="11" fill="#475569">${escapeHtml(pt.label)}</text>
            </g>
          `;
        }).join('');

        return `
          <div class="challenge-split">
            <div class="diagram-panel">
              <h3 class="section-subtitle">${escapeHtml(d.diagramTitle || 'Gráfico de barras · Caudal registrado')}</h3>
              <svg viewBox="0 0 360 170" class="geo-svg" aria-label="Gráfico de barras de datos">
                <line x1="16" y1="135" x2="348" y2="135" stroke="#94a3b8" stroke-width="1.5" />
                ${barsSvg}
              </svg>
            </div>
            <div>
              <h3 class="section-subtitle">1. Medidas centrales</h3>
              <div class="inputs-stack">
                <div class="input-row">
                  <label for="stat-moda">Moda del conjunto de datos</label>
                  <input type="number" step="any" id="stat-moda" class="text-input tabular-nums" placeholder="Valor más frecuente" />
                </div>
                ${
                  d.medianaAnswer !== undefined
                    ? `<div class="input-row">
                        <label for="stat-mediana">Mediana (valor central ordenado)</label>
                        <input type="number" step="any" id="stat-mediana" class="text-input tabular-nums" placeholder="Dato central" />
                      </div>`
                    : ''
                }
                <div class="input-row">
                  <label for="stat-media">Media aritmética (promedio)</label>
                  <input type="number" step="any" id="stat-media" class="text-input tabular-nums" placeholder="Suma ÷ cantidad" />
                </div>
              </div>
              <h3 class="section-subtitle" style="margin-top: 16px;">2. Estimación de sucesos</h3>
              <div class="inputs-stack">
                ${d.events.map((ev) => `
                  <div class="classify-row">
                    <span>${escapeHtml(ev.text)}</span>
                    <select class="text-select" data-stat-event="${ev.id}">
                      <option value="">Elegir...</option>
                      ${d.categories.map((cat) => `<option value="${escapeHtml(cat)}">${escapeHtml(cat)}</option>`).join('')}
                    </select>
                  </div>
                `).join('')}
              </div>
            </div>
          </div>
        `;
      }

      case 'proportion_table': {
        const renderTable = (tbl, key) => `
          <div class="table-card">
            <h3 class="section-subtitle">${escapeHtml(tbl.title)}</h3>
            <table class="data-table">
              <thead>
                <tr>
                  <th>${escapeHtml(tbl.xLabel)}</th>
                  <th>${escapeHtml(tbl.yLabel)}</th>
                </tr>
              </thead>
              <tbody>
                ${tbl.rows.map((r, i) => `
                  <tr>
                    <td class="tabular-nums">${r.x}</td>
                    <td class="tabular-nums">
                      ${r.editable
                        ? `<input type="number" class="table-input tabular-nums" data-prop-table="${key}" data-row-idx="${i}" placeholder="?" />`
                        : `<strong>${r.y}</strong>`}
                    </td>
                  </tr>
                `).join('')}
              </tbody>
            </table>
          </div>
        `;

        return `
          <div class="tables-grid">
            ${renderTable(d.directTable, 'direct')}
            ${renderTable(d.inverseTable, 'inverse')}
          </div>
          <div class="challenge-section">
            <h3 class="section-subtitle">Detector de relación no proporcional</h3>
            <p class="field-prompt">${escapeHtml(d.nonProportionalPick.prompt)}</p>
            <div class="option-grid">
              ${d.nonProportionalPick.options.map((opt, idx) => `
                <label class="option-card">
                  <input type="radio" name="nonprop-pick" value="${idx}" />
                  <span>${escapeHtml(opt)}</span>
                </label>
              `).join('')}
            </div>
          </div>
        `;
      }

      case 'evidence_argument': {
        return `
          <div class="passage-box">${escapeHtml(d.passage)}</div>
          <div class="challenge-section">
            <h3 class="section-subtitle">1. Evidencia y fundamentación</h3>
            <p class="field-prompt">${escapeHtml(d.literalPrompt)}</p>
            <div class="option-grid">
              ${d.evidenceOptions.map((opt, idx) => `
                <label class="option-card">
                  <input type="radio" name="ev-lit" value="${idx}" />
                  <span>${escapeHtml(opt)}</span>
                </label>
              `).join('')}
            </div>
          </div>
          <div class="challenge-section">
            <h3 class="section-subtitle">2. Interpretación y conclusión</h3>
            <p class="field-prompt">${escapeHtml(d.inferentialPrompt)}</p>
            <div class="option-grid">
              ${d.inferentialOptions.map((opt, idx) => `
                <label class="option-card">
                  <input type="radio" name="ev-inf" value="${idx}" />
                  <span>${escapeHtml(opt)}</span>
                </label>
              `).join('')}
            </div>
          </div>
        `;
      }

      case 'classifier_buckets': {
        return `
          <p class="field-prompt">${escapeHtml(d.instruction)}</p>
          <div class="inputs-stack">
            ${d.items.map((item) => `
              <div class="classify-row">
                <span class="classify-label">${escapeHtml(item.text)}</span>
                <select class="text-select" data-classify-id="${escapeHtml(item.id)}">
                  <option value="">Seleccionar categoría...</option>
                  ${d.categories.map((cat) => `<option value="${escapeHtml(cat)}">${escapeHtml(cat)}</option>`).join('')}
                </select>
              </div>
            `).join('')}
          </div>
        `;
      }

      case 'sequence_order': {
        // Shuffle deterministically for display
        const shuffled = [...d.steps].reverse();
        return `
          <p class="field-prompt">${escapeHtml(d.instruction)}</p>
          <div class="inputs-stack">
            ${shuffled.map((st) => `
              <div class="classify-row">
                <span class="classify-label">${escapeHtml(st.text)}</span>
                <select class="text-select tabular-nums" data-seq-id="${escapeHtml(st.id)}">
                  <option value="">Orden...</option>
                  ${d.steps.map((_, idx) => `<option value="${idx + 1}">Paso ${idx + 1}</option>`).join('')}
                </select>
              </div>
            `).join('')}
          </div>
        `;
      }

      case 'multi_calc': {
        return `
          <div class="challenge-section">
            <h3 class="section-subtitle">1. Cálculos y equivalencias</h3>
            <div class="inputs-stack">
              ${d.inputs.map((inp) => `
                <div class="input-row">
                  <label for="mcalc-${escapeHtml(inp.id)}">${escapeHtml(inp.label)}</label>
                  <div class="input-unit-wrap">
                    <input type="number" step="any" id="mcalc-${escapeHtml(inp.id)}" class="text-input tabular-nums" placeholder="0" />
                    ${inp.unit ? `<span class="unit-tag">${escapeHtml(inp.unit)}</span>` : ''}
                  </div>
                </div>
              `).join('')}
            </div>
          </div>
          ${
            d.pick
              ? `<div class="challenge-section">
                  <h3 class="section-subtitle">2. Verificación conceptual</h3>
                  <p class="field-prompt">${escapeHtml(d.pick.prompt)}</p>
                  <div class="option-grid">
                    ${d.pick.options.map((opt, idx) => `
                      <label class="option-card">
                        <input type="radio" name="mcalc-pick" value="${idx}" />
                        <span class="tabular-nums">${escapeHtml(opt)}</span>
                      </label>
                    `).join('')}
                  </div>
                </div>`
              : ''
          }
        `;
      }

      case 'true_false': {
        const statements = d.statements || [];
        return `
          ${d.passage ? `<div class="passage-box">${escapeHtml(d.passage)}</div>` : ''}
          ${d.instruction ? `<p class="field-prompt">${escapeHtml(d.instruction)}</p>` : ''}
          <div class="inputs-stack">
            ${statements.map((st, idx) => `
              <div class="tf-row">
                <div class="tf-statement"><strong>${idx + 1}.</strong> ${escapeHtml(st.text)}</div>
                <div class="tf-toggle-group" role="radiogroup" aria-label="Afirmación ${idx + 1}">
                  <label class="tf-choice">
                    <input type="radio" name="tf-${escapeHtml(st.id || idx)}" value="true" />
                    <span>Verdadero</span>
                  </label>
                  <label class="tf-choice">
                    <input type="radio" name="tf-${escapeHtml(st.id || idx)}" value="false" />
                    <span>Falso</span>
                  </label>
                </div>
              </div>
            `).join('')}
          </div>
        `;
      }

      case 'multiple_choice': {
        const questions = d.questions || [];
        return `
          ${d.passage ? `<div class="passage-box">${escapeHtml(d.passage)}</div>` : ''}
          <div class="inputs-stack">
            ${questions.map((q, qIdx) => `
              <div class="challenge-section" style="${qIdx === 0 && !d.passage ? 'border-top:none;padding-top:0;' : ''}">
                <h3 class="section-subtitle">${questions.length > 1 ? `Pregunta ${qIdx + 1}` : 'Consigna de opción múltiple'}</h3>
                <p class="field-prompt">${escapeHtml(q.prompt)}</p>
                <div class="option-grid">
                  ${(q.options || []).map((opt, oIdx) => `
                    <label class="option-card">
                      <input type="radio" name="mc-${escapeHtml(q.id || qIdx)}" value="${oIdx}" />
                      <span>${escapeHtml(opt)}</span>
                    </label>
                  `).join('')}
                </div>
              </div>
            `).join('')}
          </div>
        `;
      }

      case 'fill_blanks': {
        const items = d.items || [];
        return `
          ${d.passage ? `<div class="passage-box">${escapeHtml(d.passage)}</div>` : ''}
          ${d.instruction ? `<p class="field-prompt">${escapeHtml(d.instruction)}</p>` : ''}
          <div class="inputs-stack">
            ${items.map((it, idx) => `
              <div class="blank-sentence">
                <span class="blank-num tabular-nums">${idx + 1}.</span>
                <span>${escapeHtml(it.before || '')}</span>
                <input
                  type="text"
                  class="text-input blank-input"
                  data-blank-id="${escapeHtml(it.id || idx)}"
                  placeholder="Completa..."
                  autocomplete="off"
                />
                <span>${escapeHtml(it.after || '')}</span>
              </div>
            `).join('')}
          </div>
        `;
      }

      case 'match_pairs': {
        const pairs = d.pairs || [];
        // Deterministically scramble right-side choices so they don't align 1-to-1 by default
        const rightChoices = [...pairs]
          .map((p) => p.right)
          .sort((a, b) => a.localeCompare(b, 'es'));
        if (rightChoices.length > 1 && pairs.every((p, i) => p.right === rightChoices[i])) {
          rightChoices.push(rightChoices.shift());
        }
        return `
          ${d.instruction ? `<p class="field-prompt">${escapeHtml(d.instruction)}</p>` : ''}
          <div class="inputs-stack">
            ${pairs.map((p, idx) => `
              <div class="classify-row match-row">
                <span class="classify-label"><strong>${idx + 1}.</strong> ${escapeHtml(p.left)}</span>
                <select class="text-select" data-match-id="${escapeHtml(p.id || idx)}">
                  <option value="">Asociar con...</option>
                  ${rightChoices.map((rc) => `<option value="${escapeHtml(rc)}">${escapeHtml(rc)}</option>`).join('')}
                </select>
              </div>
            `).join('')}
          </div>
        `;
      }

      case 'drag_drop': {
        const zones = d.zones || [];
        const tokens = [...(d.tokens || [])].sort((a, b) => String(a.text).localeCompare(String(b.text), 'es'));
        return `
          ${d.instruction ? `<p class="field-prompt">${escapeHtml(d.instruction)}</p>` : ''}
          <p class="muted-note">Arrastra cada ficha hacia su zona correspondiente, o haz clic en una ficha y luego clic en la zona destino.</p>
          <div class="drag-pool" data-drop-zone="__pool__">
            <div class="drag-pool-label">Fichas disponibles (suelta aquí para quitar de una zona)</div>
            <div class="drag-chips-wrap" data-zone-container="__pool__">
              ${tokens.map((tk) => `
                <button
                  type="button"
                  class="drag-chip"
                  draggable="true"
                  data-token-id="${escapeHtml(tk.id)}"
                >${escapeHtml(tk.text)}</button>
              `).join('')}
            </div>
          </div>
          <div class="drop-zones-grid">
            ${zones.map((z) => `
              <div class="drop-zone" data-drop-zone="${escapeHtml(z.id)}">
                <div class="drop-zone-head">${escapeHtml(z.label)}</div>
                <div class="drag-chips-wrap drop-zone-items" data-zone-container="${escapeHtml(z.id)}"></div>
              </div>
            `).join('')}
          </div>
        `;
      }

      default:
        return '<p>Desafío listo.</p>';
    }
  }

  wireChallengeInteractions(mission, worldDef) {
    this.root.querySelectorAll('[data-close-modal]').forEach((el) => {
      el.addEventListener('click', () => this.close());
    });

    // Live slider readouts
    this.root.querySelectorAll('[data-dial-id]').forEach((input) => {
      input.addEventListener('input', () => {
        const id = input.getAttribute('data-dial-id');
        const out = this.root.querySelector(`#dial-val-${id}`);
        if (out) out.textContent = input.value;
      });
    });

    const numLine = this.root.querySelector('#numline-input');
    if (numLine) {
      numLine.addEventListener('input', () => {
        const out = this.root.querySelector('#numline-val');
        if (out) out.textContent = Number(numLine.value).toFixed(2).replace('.', ',');
      });
    }

    // Drag-and-drop + accessible click-to-place wiring
    this.dragSelectedTokenId = null;
    const moveTokenToZone = (tokenId, zoneId) => {
      if (!tokenId || !zoneId) return;
      const chip = this.root.querySelector(`[data-token-id="${CSS.escape(tokenId)}"]`);
      const container = this.root.querySelector(`[data-zone-container="${CSS.escape(zoneId)}"]`);
      if (!chip || !container) return;
      container.appendChild(chip);
      chip.classList.remove('is-selected');
      this.dragSelectedTokenId = null;
    };

    this.root.querySelectorAll('[data-token-id]').forEach((chip) => {
      chip.addEventListener('dragstart', (e) => {
        const tid = chip.getAttribute('data-token-id');
        e.dataTransfer?.setData('text/plain', tid || '');
        chip.classList.add('is-dragging');
      });
      chip.addEventListener('dragend', () => {
        chip.classList.remove('is-dragging');
      });
      chip.addEventListener('click', (e) => {
        e.stopPropagation();
        const tid = chip.getAttribute('data-token-id');
        if (this.dragSelectedTokenId === tid) {
          chip.classList.remove('is-selected');
          this.dragSelectedTokenId = null;
          return;
        }
        this.root.querySelectorAll('[data-token-id].is-selected').forEach((el) => el.classList.remove('is-selected'));
        this.dragSelectedTokenId = tid;
        chip.classList.add('is-selected');
      });
    });

    this.root.querySelectorAll('[data-drop-zone]').forEach((zoneEl) => {
      zoneEl.addEventListener('dragover', (e) => {
        e.preventDefault();
        zoneEl.classList.add('is-drag-over');
      });
      zoneEl.addEventListener('dragleave', () => {
        zoneEl.classList.remove('is-drag-over');
      });
      zoneEl.addEventListener('drop', (e) => {
        e.preventDefault();
        zoneEl.classList.remove('is-drag-over');
        const tid = e.dataTransfer?.getData('text/plain') || this.dragSelectedTokenId;
        const zid = zoneEl.getAttribute('data-drop-zone');
        moveTokenToZone(tid, zid);
      });
      zoneEl.addEventListener('click', () => {
        if (!this.dragSelectedTokenId) return;
        const zid = zoneEl.getAttribute('data-drop-zone');
        moveTokenToZone(this.dragSelectedTokenId, zid);
      });
    });

    // Graduated hints without penalty
    const btnHint = this.root.querySelector('#btn-show-hint');
    const hintBox = this.root.querySelector('#challenge-hint-area');
    btnHint?.addEventListener('click', () => {
      const hints = mission.hints || [];
      if (hints.length === 0) return;
      const idx = Math.min(this.hintLevel, hints.length - 1);
      this.hintLevel++;
      soundEngine.playHint();
      hintBox.classList.remove('hidden');
      hintBox.innerHTML = `<strong>Pista ${idx + 1} de ${hints.length}:</strong> ${escapeHtml(hints[idx])}`;
      this.callbacks.onHintUsed?.(mission);
    });

    // Verify challenge
    this.root.querySelector('#btn-verify-challenge')?.addEventListener('click', () => {
      this.attempts++;
      const result = this.evaluateSubmission(mission);
      const fb = this.root.querySelector('#challenge-feedback');
      fb.classList.remove('hidden', 'feedback-ok', 'feedback-warn');

      if (result.ok) {
        soundEngine.playSuccess();
        fb.classList.add('feedback-ok');
        fb.innerHTML = `
          <div><strong>¡Desafío resuelto!</strong> ${escapeHtml(mission.unlockMessage)} (+${mission.rewardXp} XP)</div>
          <button type="button" class="btn btn-primary btn-sm" id="btn-finish-mission">Guardar y continuar</button>
        `;
        this.callbacks.onMissionSolved?.(mission, {
          attempts: this.attempts,
          hintsUsed: this.hintLevel
        });
        fb.querySelector('#btn-finish-mission')?.addEventListener('click', () => this.close());
      } else {
        soundEngine.playError();
        fb.classList.add('feedback-warn');
        fb.innerHTML = `<strong>Revisa un detalle (sin penalización):</strong> ${escapeHtml(result.message)}`;
      }
    });
  }

  evaluateSubmission(mission) {
    const d = mission.data;
    switch (mission.challengeType) {
      case 'number_mechanism': {
        for (const dial of d.dials) {
          const val = Number(this.root.querySelector(`#dial-${dial.id}`)?.value);
          if (val !== dial.answer) {
            return { ok: false, message: `Verifica el dial "${dial.label}". Prueba con otra estrategia o solicita una pista.` };
          }
        }
        const nlVal = Number(this.root.querySelector('#numline-input')?.value);
        if (Math.abs(nlVal - d.numberLine.answer) > d.numberLine.tolerance) {
          return { ok: false, message: 'Revisa la ubicación seleccionada en la recta numérica.' };
        }
        const sci = this.root.querySelector('input[name="sci-pick"]:checked')?.value;
        if (Number(sci) !== d.scientificPick.answerIndex) {
          return { ok: false, message: `Revisa la respuesta seleccionada en: "${d.scientificPick.prompt}".` };
        }
        return { ok: true };
      }

      case 'geometry_simela': {
        for (const q of d.questions) {
          const val = Number(this.root.querySelector(`#geo-${q.id}`)?.value);
          if (Math.abs(val - q.answer) > 0.05) {
            return { ok: false, message: `Revisa "${q.label}". Recuerda verificar unidades y fórmulas.` };
          }
        }
        const solid = this.root.querySelector('input[name="solid-pick"]:checked')?.value;
        if (Number(solid) !== d.solidClassify.answerIndex) {
          return { ok: false, message: `Verifica la clasificación del cuerpo geométrico: "${d.solidClassify.prompt}".` };
        }
        return { ok: true };
      }

      case 'stats_lab': {
        const moda = Number(this.root.querySelector('#stat-moda')?.value);
        const media = Number(this.root.querySelector('#stat-media')?.value);
        if (moda !== d.modaAnswer) {
          return { ok: false, message: 'La moda es el dato que aparece más veces en el gráfico de barras.' };
        }
        if (d.medianaAnswer !== undefined) {
          const mediana = Number(this.root.querySelector('#stat-mediana')?.value);
          if (Math.abs(mediana - d.medianaAnswer) > 0.05) {
            return { ok: false, message: 'Para calcular la mediana, ordena los datos de menor a mayor y toma el valor central.' };
          }
        }
        if (Math.abs(media - d.mediaAnswer) > 0.05) {
          return { ok: false, message: `Para la media aritmética, suma los ${d.dataset.length} valores y divide por ${d.dataset.length}.` };
        }
        for (const ev of d.events) {
          const val = this.root.querySelector(`[data-stat-event="${ev.id}"]`)?.value;
          if (val !== ev.answer) {
            return { ok: false, message: `Revisa la clasificación de probabilidad para: "${ev.text}".` };
          }
        }
        return { ok: true };
      }

      case 'proportion_table': {
        const checkTable = (tbl, key) => {
          for (let i = 0; i < tbl.rows.length; i++) {
            const row = tbl.rows[i];
            if (!row.editable) continue;
            const input = this.root.querySelector(`[data-prop-table="${key}"][data-row-idx="${i}"]`);
            if (Number(input?.value) !== row.answer) {
              return `Revisa el valor para ${tbl.xLabel} = ${row.x} en "${tbl.title}".`;
            }
          }
          return null;
        };
        const errDirect = checkTable(d.directTable, 'direct');
        if (errDirect) return { ok: false, message: errDirect };
        const errInv = checkTable(d.inverseTable, 'inverse');
        if (errInv) return { ok: false, message: errInv };

        const nonProp = this.root.querySelector('input[name="nonprop-pick"]:checked')?.value;
        if (Number(nonProp) !== d.nonProportionalPick.answerIndex) {
          return { ok: false, message: 'Identifica cuál de las reglas incluye un cargo fijo inicial y por eso no es proporcional.' };
        }
        return { ok: true };
      }

      case 'evidence_argument': {
        const lit = this.root.querySelector('input[name="ev-lit"]:checked')?.value;
        const inf = this.root.querySelector('input[name="ev-inf"]:checked')?.value;
        if (Number(lit) !== d.literalAnswerIndex) {
          return { ok: false, message: 'Revisa el primer punto: busca la cita o acción que responde directamente con evidencia.' };
        }
        if (Number(inf) !== d.inferentialAnswerIndex) {
          return { ok: false, message: 'Revisa la conclusión o interpretación global del segundo punto.' };
        }
        return { ok: true };
      }

      case 'classifier_buckets': {
        for (const item of d.items) {
          const val = this.root.querySelector(`[data-classify-id="${item.id}"]`)?.value;
          if (val !== item.answer) {
            return { ok: false, message: `Revisa la clasificación asignada a "${item.text}".` };
          }
        }
        return { ok: true };
      }

      case 'sequence_order': {
        for (const st of d.steps) {
          const val = Number(this.root.querySelector(`[data-seq-id="${st.id}"]`)?.value);
          if (val !== st.correctOrder) {
            return { ok: false, message: `Verifica la posición cronológica de "${st.text}".` };
          }
        }
        return { ok: true };
      }

      case 'multi_calc': {
        for (const inp of d.inputs) {
          const raw = this.root.querySelector(`#mcalc-${inp.id}`)?.value;
          const val = Number(String(raw ?? '').replace(',', '.'));
          if (raw === '' || Number.isNaN(val) || Math.abs(val - inp.answer) > 0.05) {
            return { ok: false, message: `Revisa el cálculo "${inp.label}". Puedes solicitar una pista sin penalización.` };
          }
        }
        if (d.pick) {
          const picked = this.root.querySelector('input[name="mcalc-pick"]:checked')?.value;
          if (Number(picked) !== d.pick.answerIndex) {
            return { ok: false, message: `Revisa la selección conceptual: "${d.pick.prompt}".` };
          }
        }
        return { ok: true };
      }

      case 'true_false': {
        const statements = d.statements || [];
        for (let i = 0; i < statements.length; i++) {
          const st = statements[i];
          const val = this.root.querySelector(`input[name="tf-${CSS.escape(String(st.id ?? i))}"]:checked`)?.value;
          if (val === undefined) {
            return { ok: false, message: `Selecciona Verdadero o Falso en la afirmación ${i + 1}.` };
          }
          if ((val === 'true') !== Boolean(st.answer)) {
            return { ok: false, message: `Revisa la afirmación ${i + 1}: "${st.text}".` };
          }
        }
        return { ok: true };
      }

      case 'multiple_choice': {
        const questions = d.questions || [];
        for (let i = 0; i < questions.length; i++) {
          const q = questions[i];
          const picked = this.root.querySelector(`input[name="mc-${CSS.escape(String(q.id ?? i))}"]:checked`)?.value;
          if (picked === undefined) {
            return { ok: false, message: `Elige una opción en "${q.prompt}".` };
          }
          if (Number(picked) !== Number(q.answerIndex)) {
            return { ok: false, message: `Revisa tu elección en: "${q.prompt}".` };
          }
        }
        return { ok: true };
      }

      case 'fill_blanks': {
        const normText = (s) => String(s ?? '')
          .trim()
          .toLowerCase()
          .normalize('NFD')
          .replace(/[\u0300-\u036f]/g, '')
          .replace(/\s+/g, ' ');
        const items = d.items || [];
        for (let i = 0; i < items.length; i++) {
          const it = items[i];
          const raw = this.root.querySelector(`[data-blank-id="${CSS.escape(String(it.id ?? i))}"]`)?.value ?? '';
          if (!String(raw).trim()) {
            return { ok: false, message: `Completa el espacio en blanco ${i + 1}.` };
          }
          const expectedRaw = String(it.answer ?? '').trim();
          const numExpected = Number(expectedRaw.replace(',', '.'));
          const numUser = Number(String(raw).trim().replace(',', '.'));
          const isNumericTarget = expectedRaw !== '' && !Number.isNaN(numExpected);
          if (isNumericTarget) {
            if (Number.isNaN(numUser) || Math.abs(numUser - numExpected) > 0.02) {
              return { ok: false, message: `Revisa el valor ingresado en el punto ${i + 1}.` };
            }
          } else if (normText(raw) !== normText(expectedRaw)) {
            return { ok: false, message: `Revisa la respuesta escrita en el punto ${i + 1}.` };
          }
        }
        return { ok: true };
      }

      case 'match_pairs': {
        const pairs = d.pairs || [];
        for (let i = 0; i < pairs.length; i++) {
          const p = pairs[i];
          const val = this.root.querySelector(`[data-match-id="${CSS.escape(String(p.id ?? i))}"]`)?.value;
          if (!val) {
            return { ok: false, message: `Selecciona una pareja para "${p.left}".` };
          }
          if (val !== p.right) {
            return { ok: false, message: `Revisa la asociación elegida para "${p.left}".` };
          }
        }
        return { ok: true };
      }

      case 'drag_drop': {
        const tokens = d.tokens || [];
        for (const tk of tokens) {
          const chip = this.root.querySelector(`[data-token-id="${CSS.escape(String(tk.id))}"]`);
          const container = chip?.closest('[data-zone-container]');
          const currentZone = container?.getAttribute('data-zone-container');
          if (!currentZone || currentZone === '__pool__') {
            return { ok: false, message: `Ubica la ficha "${tk.text}" en una de las zonas destino.` };
          }
          if (currentZone !== tk.targetZoneId) {
            return { ok: false, message: `Revisa en qué zona colocaste la ficha "${tk.text}".` };
          }
        }
        return { ok: true };
      }

      default:
        return { ok: true };
    }
  }
}
