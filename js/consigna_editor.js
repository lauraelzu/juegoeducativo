import { getGradeLabel } from './curriculum.js';
import { storage } from './storage.js';

function escapeHtml(str) {
  return String(str ?? '')
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

function renderRadioOptionsEditor(prefix, title, prompt, options = [], answerIndex = 0) {
  return `
    <div class="callout-box" style="margin-top: 0.75rem;">
      <div class="callout-title">${escapeHtml(title)}</div>
      <label class="stack-label" style="display:grid;gap:0.3rem;margin-bottom:0.6rem;">
        <span>Pregunta / Consigna</span>
        <input type="text" class="text-input" id="${prefix}-prompt" value="${escapeHtml(prompt || '')}" />
      </label>
      <div class="inputs-stack">
        ${options.map((opt, idx) => `
          <div class="classify-row" style="gap:0.65rem;">
            <label style="display:flex;align-items:center;gap:0.4rem;white-space:nowrap;font-weight:600;">
              <input type="radio" name="${prefix}-ans" value="${idx}" ${idx === answerIndex ? 'checked' : ''} />
              Correcta
            </label>
            <input type="text" class="text-input" data-${prefix}-opt="${idx}" value="${escapeHtml(opt)}" style="flex:1;" />
          </div>
        `).join('')}
      </div>
    </div>
  `;
}

function renderSpecificChallengeFields(mission) {
  const d = mission.data || {};
  switch (mission.challengeType) {
    case 'evidence_argument':
      return `
        <label style="display:grid;gap:0.3rem;">
          <span>Texto / Documento / Caso de lectura</span>
          <textarea id="ed-ev-passage" class="text-input" rows="4">${escapeHtml(d.passage || '')}</textarea>
        </label>
        ${renderRadioOptionsEditor('ed-lit', '1. Pregunta de evidencia / literal', d.literalPrompt, d.evidenceOptions || [], d.literalAnswerIndex || 0)}
        ${renderRadioOptionsEditor('ed-inf', '2. Pregunta de inferencia / conclusión', d.inferentialPrompt, d.inferentialOptions || [], d.inferentialAnswerIndex || 0)}
      `;

    case 'classifier_buckets':
      return `
        <label style="display:grid;gap:0.3rem;">
          <span>Consigna de clasificación</span>
          <input type="text" id="ed-cb-inst" class="text-input" value="${escapeHtml(d.instruction || '')}" />
        </label>
        <label style="display:grid;gap:0.3rem;">
          <span>Categorías disponibles (separadas por coma)</span>
          <input type="text" id="ed-cb-cats" class="text-input" value="${escapeHtml((d.categories || []).join(', '))}" />
        </label>
        <div class="inputs-stack">
          ${(d.items || []).map((it, idx) => `
            <div class="classify-row">
              <input type="text" class="text-input" data-cb-item-text="${idx}" value="${escapeHtml(it.text)}" style="flex:1;" />
              <select class="text-select" data-cb-item-ans="${idx}">
                ${(d.categories || []).map((cat) => `<option value="${escapeHtml(cat)}" ${cat === it.answer ? 'selected' : ''}>${escapeHtml(cat)}</option>`).join('')}
              </select>
            </div>
          `).join('')}
        </div>
      `;

    case 'sequence_order':
      return `
        <label style="display:grid;gap:0.3rem;">
          <span>Consigna de ordenamiento</span>
          <input type="text" id="ed-seq-inst" class="text-input" value="${escapeHtml(d.instruction || '')}" />
        </label>
        <div class="inputs-stack">
          ${(d.steps || []).map((st, idx) => `
            <div class="classify-row">
              <input type="text" class="text-input" data-seq-text="${idx}" value="${escapeHtml(st.text)}" style="flex:1;" />
              <label style="display:flex;align-items:center;gap:0.4rem;white-space:nowrap;">
                Orden:
                <input type="number" min="1" max="${(d.steps || []).length}" class="text-input tabular-nums" style="width:72px;" data-seq-order="${idx}" value="${Number(st.correctOrder || idx + 1)}" />
              </label>
            </div>
          `).join('')}
        </div>
      `;

    case 'multi_calc':
      return `
        <div class="inputs-stack">
          ${(d.inputs || []).map((inp, idx) => `
            <div class="classify-row">
              <input type="text" class="text-input" data-mc-label="${idx}" value="${escapeHtml(inp.label)}" style="flex:1;" />
              <input type="text" class="text-input" data-mc-unit="${idx}" value="${escapeHtml(inp.unit || '')}" placeholder="Unidad" style="width:84px;" />
              <input type="number" step="any" class="text-input tabular-nums" data-mc-ans="${idx}" value="${Number(inp.answer)}" style="width:110px;" />
            </div>
          `).join('')}
        </div>
        ${d.pick ? renderRadioOptionsEditor('ed-mc-pick', '2. Verificación conceptual', d.pick.prompt, d.pick.options || [], d.pick.answerIndex || 0) : ''}
      `;

    case 'number_mechanism':
      return `
        <div class="inputs-stack">
          ${(d.dials || []).map((dial, idx) => `
            <div class="classify-row">
              <input type="text" class="text-input" data-nm-label="${idx}" value="${escapeHtml(dial.label)}" style="flex:1;" />
              <label style="display:flex;align-items:center;gap:0.4rem;white-space:nowrap;">
                Resp.:
                <input type="number" step="any" class="text-input tabular-nums" data-nm-ans="${idx}" value="${Number(dial.answer)}" style="width:110px;" />
              </label>
            </div>
          `).join('')}
        </div>
        <div class="callout-box">
          <div class="callout-title">Recta numérica</div>
          <label style="display:grid;gap:0.3rem;margin-bottom:0.5rem;">
            <span>Consigna</span>
            <input type="text" id="ed-nm-nl-prompt" class="text-input" value="${escapeHtml(d.numberLine?.prompt || '')}" />
          </label>
          <label style="display:flex;align-items:center;gap:0.5rem;">
            <span>Valor correcto (0 a 1):</span>
            <input type="number" step="0.01" id="ed-nm-nl-ans" class="text-input tabular-nums" style="width:110px;" value="${Number(d.numberLine?.answer ?? 0.5)}" />
          </label>
        </div>
        ${renderRadioOptionsEditor('ed-nm-sci', d.scientificPickTitle || '3. Pregunta de selección', d.scientificPick?.prompt, d.scientificPick?.options || [], d.scientificPick?.answerIndex || 0)}
      `;

    case 'geometry_simela':
      return `
        <div class="inputs-stack">
          ${(d.questions || []).map((q, idx) => `
            <div class="classify-row">
              <input type="text" class="text-input" data-geo-label="${idx}" value="${escapeHtml(q.label)}" style="flex:1;" />
              <input type="text" class="text-input" data-geo-unit="${idx}" value="${escapeHtml(q.unit || '')}" placeholder="Unidad" style="width:84px;" />
              <input type="number" step="any" class="text-input tabular-nums" data-geo-ans="${idx}" value="${Number(q.answer)}" style="width:110px;" />
            </div>
          `).join('')}
        </div>
        ${renderRadioOptionsEditor('ed-geo-solid', '2. Clasificación geométrica', d.solidClassify?.prompt, d.solidClassify?.options || [], d.solidClassify?.answerIndex || 0)}
      `;

    case 'stats_lab':
      return `
        <div class="split-dashboard">
          <label style="display:grid;gap:0.3rem;">
            <span>Moda correcta</span>
            <input type="number" step="any" id="ed-st-moda" class="text-input tabular-nums" value="${Number(d.modaAnswer ?? 0)}" />
          </label>
          <label style="display:grid;gap:0.3rem;">
            <span>Media correcta</span>
            <input type="number" step="any" id="ed-st-media" class="text-input tabular-nums" value="${Number(d.mediaAnswer ?? 0)}" />
          </label>
          ${d.medianaAnswer !== undefined ? `
            <label style="display:grid;gap:0.3rem;">
              <span>Mediana correcta</span>
              <input type="number" step="any" id="ed-st-mediana" class="text-input tabular-nums" value="${Number(d.medianaAnswer)}" />
            </label>
          ` : ''}
        </div>
        <div class="inputs-stack">
          ${(d.events || []).map((ev, idx) => `
            <div class="classify-row">
              <input type="text" class="text-input" data-st-ev-text="${idx}" value="${escapeHtml(ev.text)}" style="flex:1;" />
              <select class="text-select" data-st-ev-ans="${idx}">
                ${(d.categories || []).map((cat) => `<option value="${escapeHtml(cat)}" ${cat === ev.answer ? 'selected' : ''}>${escapeHtml(cat)}</option>`).join('')}
              </select>
            </div>
          `).join('')}
        </div>
      `;

    case 'proportion_table':
      return `
        <div class="callout-box">
          <div class="callout-title">${escapeHtml(d.directTable?.title || 'Tabla 1')}</div>
          <div class="inputs-stack">
            ${(d.directTable?.rows || []).map((r, idx) => r.editable ? `
              <div class="classify-row">
                <span>${escapeHtml(d.directTable.xLabel)} = ${r.x}</span>
                <input type="number" step="any" class="text-input tabular-nums" style="width:120px;" data-pt-direct="${idx}" value="${Number(r.answer)}" />
              </div>
            ` : '').join('')}
          </div>
        </div>
        <div class="callout-box">
          <div class="callout-title">${escapeHtml(d.inverseTable?.title || 'Tabla 2')}</div>
          <div class="inputs-stack">
            ${(d.inverseTable?.rows || []).map((r, idx) => r.editable ? `
              <div class="classify-row">
                <span>${escapeHtml(d.inverseTable.xLabel)} = ${r.x}</span>
                <input type="number" step="any" class="text-input tabular-nums" style="width:120px;" data-pt-inverse="${idx}" value="${Number(r.answer)}" />
              </div>
            ` : '').join('')}
          </div>
        </div>
        ${renderRadioOptionsEditor('ed-pt-nonprop', 'Detector de relación no proporcional', d.nonProportionalPick?.prompt, d.nonProportionalPick?.options || [], d.nonProportionalPick?.answerIndex || 0)}
      `;

    default:
      return '';
  }
}

export function openConsignaEditorModal(modalRoot, mission, { gradeId, onSaved }) {
  if (!modalRoot || !mission) return;

  const hints = mission.hints || [];
  const gradeLabel = getGradeLabel(gradeId);

  modalRoot.innerHTML = `
    <div class="modal-backdrop" data-close-editor="1"></div>
    <div class="modal-dialog modal-xl" role="dialog" aria-modal="true" aria-labelledby="ed-title">
      <div class="modal-header">
        <div>
          <div class="meta-line">Editor de Consigna · ${escapeHtml(gradeLabel)} · ${escapeHtml(mission.areaName || mission.areaId)} · Pestaña "${escapeHtml(gradeId)} - ${escapeHtml(mission.areaName || mission.areaId)}"</div>
          <h2 id="ed-title" class="modal-title">Editar: ${escapeHtml(mission.title)}</h2>
        </div>
        <button type="button" class="btn btn-ghost" data-close-editor="1">Cerrar</button>
      </div>

      <form id="form-consigna-editor" class="modal-body">
        <div class="split-dashboard">
          <label style="display:grid;gap:0.3rem;">
            <span>Título de la misión</span>
            <input type="text" id="ed-m-title" class="text-input" value="${escapeHtml(mission.title)}" required />
          </label>
          <label style="display:grid;gap:0.3rem;">
            <span>Eje / Bloque</span>
            <input type="text" id="ed-m-eje" class="text-input" value="${escapeHtml(mission.eje)}" required />
          </label>
          <label style="display:grid;gap:0.3rem;">
            <span>Aprendizaje Prioritario (AP)</span>
            <input type="text" id="ed-m-ap" class="text-input" value="${escapeHtml(mission.ap)}" />
          </label>
          <label style="display:grid;gap:0.3rem;">
            <span>Referencia PCI</span>
            <input type="text" id="ed-m-pci" class="text-input" value="${escapeHtml(mission.pci)}" />
          </label>
        </div>

        <label style="display:grid;gap:0.3rem;">
          <span>Narrativa / Consigna introductoria</span>
          <textarea id="ed-m-narrative" class="text-input" rows="2" required>${escapeHtml(mission.narrative)}</textarea>
        </label>

        <div class="split-dashboard">
          <label style="display:grid;gap:0.3rem;">
            <span>Mensaje al completar</span>
            <input type="text" id="ed-m-unlock" class="text-input" value="${escapeHtml(mission.unlockMessage || '')}" />
          </label>
          <label style="display:grid;gap:0.3rem;">
            <span>Recompensa XP</span>
            <input type="number" id="ed-m-xp" min="10" max="1000" step="10" class="text-input tabular-nums" value="${Number(mission.rewardXp || 150)}" />
          </label>
        </div>

        <div class="callout-box">
          <div class="callout-title">Pistas graduadas (sin penalización)</div>
          <div class="inputs-stack">
            <input type="text" id="ed-m-hint1" class="text-input" placeholder="Pista 1" value="${escapeHtml(hints[0] || '')}" />
            <input type="text" id="ed-m-hint2" class="text-input" placeholder="Pista 2 (opcional)" value="${escapeHtml(hints[1] || '')}" />
            <input type="text" id="ed-m-hint3" class="text-input" placeholder="Pista 3 (opcional)" value="${escapeHtml(hints[2] || '')}" />
          </div>
        </div>

        <hr class="hairline" />
        <h3 class="section-subtitle">Contenido específico del enigma (${escapeHtml(mission.challengeType.replaceAll('_', ' '))})</h3>
        ${renderSpecificChallengeFields(mission)}

        <div id="ed-error" class="feedback-warn hidden" role="alert"></div>
      </form>

      <div class="modal-footer">
        <button type="button" class="btn btn-secondary" data-close-editor="1">Cancelar</button>
        <button type="submit" form="form-consigna-editor" class="btn btn-primary">Guardar y sincronizar con Google Sheets</button>
      </div>
    </div>
  `;

  modalRoot.classList.remove('hidden');

  const closeModal = () => {
    modalRoot.classList.add('hidden');
    modalRoot.innerHTML = '';
  };

  modalRoot.querySelectorAll('[data-close-editor]').forEach((el) => {
    el.addEventListener('click', closeModal);
  });

  const readRadioBlock = (prefix, fallbackPrompt, fallbackOpts, fallbackIdx) => {
    const prompt = modalRoot.querySelector(`#${prefix}-prompt`)?.value?.trim() || fallbackPrompt;
    const opts = Array.from(modalRoot.querySelectorAll(`[data-${prefix}-opt]`)).map((el) => el.value.trim());
    const checked = modalRoot.querySelector(`input[name="${prefix}-ans"]:checked`)?.value;
    return {
      prompt,
      options: opts.length ? opts : fallbackOpts,
      answerIndex: checked !== undefined ? Number(checked) : fallbackIdx
    };
  };

  modalRoot.querySelector('#form-consigna-editor')?.addEventListener('submit', (e) => {
    e.preventDefault();

    const updatedData = structuredClone(mission.data || {});
    switch (mission.challengeType) {
      case 'evidence_argument': {
        updatedData.passage = modalRoot.querySelector('#ed-ev-passage').value.trim();
        const lit = readRadioBlock('ed-lit', updatedData.literalPrompt, updatedData.evidenceOptions, updatedData.literalAnswerIndex);
        updatedData.literalPrompt = lit.prompt;
        updatedData.evidenceOptions = lit.options;
        updatedData.literalAnswerIndex = lit.answerIndex;
        const inf = readRadioBlock('ed-inf', updatedData.inferentialPrompt, updatedData.inferentialOptions, updatedData.inferentialAnswerIndex);
        updatedData.inferentialPrompt = inf.prompt;
        updatedData.inferentialOptions = inf.options;
        updatedData.inferentialAnswerIndex = inf.answerIndex;
        break;
      }
      case 'classifier_buckets': {
        updatedData.instruction = modalRoot.querySelector('#ed-cb-inst').value.trim();
        const cats = modalRoot.querySelector('#ed-cb-cats').value
          .split(',')
          .map((c) => c.trim())
          .filter(Boolean);
        if (cats.length > 0) updatedData.categories = cats;
        updatedData.items = (updatedData.items || []).map((it, idx) => ({
          ...it,
          text: modalRoot.querySelector(`[data-cb-item-text="${idx}"]`)?.value?.trim() || it.text,
          answer: modalRoot.querySelector(`[data-cb-item-ans="${idx}"]`)?.value || it.answer
        }));
        break;
      }
      case 'sequence_order': {
        updatedData.instruction = modalRoot.querySelector('#ed-seq-inst').value.trim();
        updatedData.steps = (updatedData.steps || []).map((st, idx) => ({
          ...st,
          text: modalRoot.querySelector(`[data-seq-text="${idx}"]`)?.value?.trim() || st.text,
          correctOrder: Number(modalRoot.querySelector(`[data-seq-order="${idx}"]`)?.value || st.correctOrder)
        }));
        break;
      }
      case 'multi_calc': {
        updatedData.inputs = (updatedData.inputs || []).map((inp, idx) => ({
          ...inp,
          label: modalRoot.querySelector(`[data-mc-label="${idx}"]`)?.value?.trim() || inp.label,
          unit: modalRoot.querySelector(`[data-mc-unit="${idx}"]`)?.value?.trim() ?? inp.unit,
          answer: Number(modalRoot.querySelector(`[data-mc-ans="${idx}"]`)?.value ?? inp.answer)
        }));
        if (updatedData.pick) {
          updatedData.pick = readRadioBlock('ed-mc-pick', updatedData.pick.prompt, updatedData.pick.options, updatedData.pick.answerIndex);
        }
        break;
      }
      case 'number_mechanism': {
        updatedData.dials = (updatedData.dials || []).map((dial, idx) => ({
          ...dial,
          label: modalRoot.querySelector(`[data-nm-label="${idx}"]`)?.value?.trim() || dial.label,
          answer: Number(modalRoot.querySelector(`[data-nm-ans="${idx}"]`)?.value ?? dial.answer)
        }));
        updatedData.numberLine = {
          ...updatedData.numberLine,
          prompt: modalRoot.querySelector('#ed-nm-nl-prompt')?.value?.trim() || updatedData.numberLine.prompt,
          answer: Number(modalRoot.querySelector('#ed-nm-nl-ans')?.value ?? updatedData.numberLine.answer)
        };
        updatedData.scientificPick = readRadioBlock('ed-nm-sci', updatedData.scientificPick.prompt, updatedData.scientificPick.options, updatedData.scientificPick.answerIndex);
        break;
      }
      case 'geometry_simela': {
        updatedData.questions = (updatedData.questions || []).map((q, idx) => ({
          ...q,
          label: modalRoot.querySelector(`[data-geo-label="${idx}"]`)?.value?.trim() || q.label,
          unit: modalRoot.querySelector(`[data-geo-unit="${idx}"]`)?.value?.trim() ?? q.unit,
          answer: Number(modalRoot.querySelector(`[data-geo-ans="${idx}"]`)?.value ?? q.answer)
        }));
        updatedData.solidClassify = readRadioBlock('ed-geo-solid', updatedData.solidClassify.prompt, updatedData.solidClassify.options, updatedData.solidClassify.answerIndex);
        break;
      }
      case 'stats_lab': {
        updatedData.modaAnswer = Number(modalRoot.querySelector('#ed-st-moda')?.value ?? updatedData.modaAnswer);
        updatedData.mediaAnswer = Number(modalRoot.querySelector('#ed-st-media')?.value ?? updatedData.mediaAnswer);
        if (updatedData.medianaAnswer !== undefined) {
          updatedData.medianaAnswer = Number(modalRoot.querySelector('#ed-st-mediana')?.value ?? updatedData.medianaAnswer);
        }
        updatedData.events = (updatedData.events || []).map((ev, idx) => ({
          ...ev,
          text: modalRoot.querySelector(`[data-st-ev-text="${idx}"]`)?.value?.trim() || ev.text,
          answer: modalRoot.querySelector(`[data-st-ev-ans="${idx}"]`)?.value || ev.answer
        }));
        break;
      }
      case 'proportion_table': {
        updatedData.directTable.rows = (updatedData.directTable.rows || []).map((r, idx) => (
          r.editable ? { ...r, answer: Number(modalRoot.querySelector(`[data-pt-direct="${idx}"]`)?.value ?? r.answer) } : r
        ));
        updatedData.inverseTable.rows = (updatedData.inverseTable.rows || []).map((r, idx) => (
          r.editable ? { ...r, answer: Number(modalRoot.querySelector(`[data-pt-inverse="${idx}"]`)?.value ?? r.answer) } : r
        ));
        updatedData.nonProportionalPick = readRadioBlock('ed-pt-nonprop', updatedData.nonProportionalPick.prompt, updatedData.nonProportionalPick.options, updatedData.nonProportionalPick.answerIndex);
        break;
      }
    }

    const hintsArr = [
      modalRoot.querySelector('#ed-m-hint1')?.value?.trim(),
      modalRoot.querySelector('#ed-m-hint2')?.value?.trim(),
      modalRoot.querySelector('#ed-m-hint3')?.value?.trim()
    ].filter(Boolean);

    const patch = {
      id: mission.id,
      order: mission.order,
      eje: modalRoot.querySelector('#ed-m-eje').value.trim(),
      ap: modalRoot.querySelector('#ed-m-ap').value.trim(),
      pci: modalRoot.querySelector('#ed-m-pci').value.trim(),
      title: modalRoot.querySelector('#ed-m-title').value.trim(),
      narrative: modalRoot.querySelector('#ed-m-narrative').value.trim(),
      requiredTool: mission.requiredTool,
      hints: hintsArr.length ? hintsArr : mission.hints,
      unlockMessage: modalRoot.querySelector('#ed-m-unlock').value.trim(),
      rewardXp: Number(modalRoot.querySelector('#ed-m-xp').value || mission.rewardXp || 150),
      challengeType: mission.challengeType,
      data: updatedData
    };

    storage.saveMissionOverride(gradeId, mission.areaId, patch);
    closeModal();
    onSaved?.(patch);
  });
}
