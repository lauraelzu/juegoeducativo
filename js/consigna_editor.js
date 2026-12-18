import { ACTIVITY_TYPE_DEFS, createDefaultChallengeData, getActivityTypeLabel } from './activity_types.js';
import { GRADES, getGradeLabel, getWorldsForGrade } from './curriculum.js';
import { storage } from './storage.js';

function escapeHtml(str) {
  return String(str ?? '')
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

function renderRadioOptionsEditor(prefix, title, prompt, options = [], answerIndex = 0, allowMutate = false, qIdx = 0) {
  const safeOpts = options.length ? options : ['Opción 1', 'Opción 2'];
  return `
    <div class="callout-box editor-subcard">
      <div class="editor-subcard-head">
        <div class="callout-title">${escapeHtml(title)}</div>
        ${allowMutate ? `<button type="button" class="btn btn-sm btn-ghost" data-ed-action="remove-question" data-q-idx="${qIdx}">Quitar pregunta</button>` : ''}
      </div>
      <label class="editor-field" style="margin-bottom:0.6rem;">
        <span>Pregunta / Consigna</span>
        <input type="text" class="text-input" id="${prefix}-prompt" data-radio-prompt="${prefix}" value="${escapeHtml(prompt || '')}" />
      </label>
      <div class="inputs-stack">
        ${safeOpts.map((opt, idx) => `
          <div class="classify-row editor-item-row" style="gap:0.6rem;">
            <label style="display:flex;align-items:center;gap:0.35rem;white-space:nowrap;font-weight:600;">
              <input type="radio" name="${prefix}-ans" value="${idx}" ${idx === Number(answerIndex) ? 'checked' : ''} />
              Correcta
            </label>
            <input type="text" class="text-input" data-${prefix}-opt="${idx}" value="${escapeHtml(opt)}" style="flex:1;" />
            ${allowMutate && safeOpts.length > 2 ? `<button type="button" class="btn btn-sm btn-ghost" data-ed-action="remove-opt" data-prefix="${prefix}" data-q-idx="${qIdx}" data-opt-idx="${idx}">Quitar</button>` : ''}
          </div>
        `).join('')}
      </div>
      ${allowMutate ? `<button type="button" class="btn btn-sm btn-secondary" style="margin-top:0.55rem;" data-ed-action="add-opt" data-prefix="${prefix}" data-q-idx="${qIdx}">+ Agregar opción</button>` : ''}
    </div>
  `;
}

function renderSpecificChallengeFields(challengeType, d = {}) {
  switch (challengeType) {
    case 'true_false': {
      const statements = Array.isArray(d.statements) && d.statements.length
        ? d.statements
        : createDefaultChallengeData('true_false').statements;
      return `
        <label class="editor-field">
          <span>Texto o contexto previo (opcional)</span>
          <textarea id="ed-tf-passage" class="text-input" rows="2" placeholder="Puedes agregar un caso, regla o fragmento de lectura...">${escapeHtml(d.passage || '')}</textarea>
        </label>
        <label class="editor-field">
          <span>Consigna para el estudiante</span>
          <input type="text" id="ed-tf-inst" class="text-input" value="${escapeHtml(d.instruction || 'Indica si cada afirmación es Verdadera o Falsa:')}" />
        </label>
        <div class="editor-list-head">
          <strong>Afirmaciones</strong>
          <button type="button" class="btn btn-sm btn-secondary" data-ed-action="add-tf">+ Agregar afirmación</button>
        </div>
        <div class="inputs-stack">
          ${statements.map((st, idx) => `
            <div class="classify-row editor-item-row">
              <span class="tabular-nums" style="font-weight:600;min-width:22px;">${idx + 1}.</span>
              <input type="text" class="text-input" data-tf-text="${idx}" value="${escapeHtml(st.text)}" style="flex:1;" placeholder="Escribe la afirmación..." />
              <select class="text-select" data-tf-ans="${idx}" style="width:140px;">
                <option value="true" ${st.answer ? 'selected' : ''}>Verdadero</option>
                <option value="false" ${!st.answer ? 'selected' : ''}>Falso</option>
              </select>
              ${statements.length > 1 ? `<button type="button" class="btn btn-sm btn-ghost" data-ed-action="remove-tf" data-idx="${idx}">Quitar</button>` : ''}
            </div>
          `).join('')}
        </div>
      `;
    }

    case 'multiple_choice': {
      const questions = Array.isArray(d.questions) && d.questions.length
        ? d.questions
        : createDefaultChallengeData('multiple_choice').questions;
      return `
        <label class="editor-field">
          <span>Texto o contexto previo (opcional)</span>
          <textarea id="ed-mc-passage" class="text-input" rows="2" placeholder="Opcional: fragmento, caso o situación problemática...">${escapeHtml(d.passage || '')}</textarea>
        </label>
        <div class="editor-list-head">
          <strong>Preguntas de opción múltiple (${questions.length})</strong>
          <button type="button" class="btn btn-sm btn-secondary" data-ed-action="add-mc-question">+ Agregar pregunta</button>
        </div>
        <div class="inputs-stack">
          ${questions.map((q, qIdx) => renderRadioOptionsEditor(
            `ed-mcq-${qIdx}`,
            `Pregunta ${qIdx + 1}`,
            q.prompt,
            q.options || [],
            q.answerIndex ?? 0,
            questions.length > 1 || true,
            qIdx
          )).join('')}
        </div>
      `;
    }

    case 'drag_drop': {
      const zones = Array.isArray(d.zones) && d.zones.length
        ? d.zones
        : createDefaultChallengeData('drag_drop').zones;
      const tokens = Array.isArray(d.tokens) && d.tokens.length
        ? d.tokens
        : createDefaultChallengeData('drag_drop').tokens;
      return `
        <label class="editor-field">
          <span>Consigna de arrastrar y soltar</span>
          <input type="text" id="ed-dd-inst" class="text-input" value="${escapeHtml(d.instruction || 'Arrastra cada ficha a su zona correcta:')}" />
        </label>
        <div class="callout-box editor-subcard">
          <div class="editor-list-head" style="margin-bottom:0.5rem;">
            <strong>1. Zonas o contenedores destino (${zones.length})</strong>
            <button type="button" class="btn btn-sm btn-secondary" data-ed-action="add-dd-zone">+ Agregar zona</button>
          </div>
          <div class="inputs-stack">
            ${zones.map((z, idx) => `
              <div class="classify-row editor-item-row">
                <span class="tabular-nums" style="font-weight:600;min-width:22px;">${idx + 1}.</span>
                <input type="text" class="text-input" data-dd-zone-label="${idx}" data-dd-zone-id="${escapeHtml(z.id)}" value="${escapeHtml(z.label)}" style="flex:1;" placeholder="Nombre de la zona destino..." />
                ${zones.length > 2 ? `<button type="button" class="btn btn-sm btn-ghost" data-ed-action="remove-dd-zone" data-idx="${idx}">Quitar</button>` : ''}
              </div>
            `).join('')}
          </div>
        </div>
        <div class="callout-box editor-subcard">
          <div class="editor-list-head" style="margin-bottom:0.5rem;">
            <strong>2. Fichas arrastrables (${tokens.length})</strong>
            <button type="button" class="btn btn-sm btn-secondary" data-ed-action="add-dd-token">+ Agregar ficha</button>
          </div>
          <div class="inputs-stack">
            ${tokens.map((tk, idx) => `
              <div class="classify-row editor-item-row">
                <input type="text" class="text-input" data-dd-token-text="${idx}" value="${escapeHtml(tk.text)}" style="flex:1;" placeholder="Texto de la ficha..." />
                <select class="text-select" data-dd-token-zone="${idx}" style="width:190px;">
                  ${zones.map((z) => `<option value="${escapeHtml(z.id)}" ${z.id === tk.targetZoneId ? 'selected' : ''}>${escapeHtml(z.label)}</option>`).join('')}
                </select>
                ${tokens.length > 1 ? `<button type="button" class="btn btn-sm btn-ghost" data-ed-action="remove-dd-token" data-idx="${idx}">Quitar</button>` : ''}
              </div>
            `).join('')}
          </div>
        </div>
      `;
    }

    case 'fill_blanks': {
      const items = Array.isArray(d.items) && d.items.length
        ? d.items
        : createDefaultChallengeData('fill_blanks').items;
      return `
        <label class="editor-field">
          <span>Texto o contexto previo (opcional)</span>
          <textarea id="ed-fb-passage" class="text-input" rows="2" placeholder="Opcional: texto de apoyo...">${escapeHtml(d.passage || '')}</textarea>
        </label>
        <label class="editor-field">
          <span>Consigna</span>
          <input type="text" id="ed-fb-inst" class="text-input" value="${escapeHtml(d.instruction || 'Completa cada espacio en blanco:')}" />
        </label>
        <div class="editor-list-head">
          <strong>Oraciones con espacio en blanco (${items.length})</strong>
          <button type="button" class="btn btn-sm btn-secondary" data-ed-action="add-fb">+ Agregar oración</button>
        </div>
        <div class="inputs-stack">
          ${items.map((it, idx) => `
            <div class="classify-row editor-item-row editor-blank-row">
              <span class="tabular-nums" style="font-weight:600;">${idx + 1}.</span>
              <input type="text" class="text-input" data-fb-before="${idx}" value="${escapeHtml(it.before || '')}" placeholder="Texto antes del espacio" style="flex:1.2;" />
              <input type="text" class="text-input" data-fb-ans="${idx}" value="${escapeHtml(it.answer || '')}" placeholder="Respuesta correcta" style="flex:0.8;border-color:var(--accent);" />
              <input type="text" class="text-input" data-fb-after="${idx}" value="${escapeHtml(it.after || '')}" placeholder="Texto después (opcional)" style="flex:1;" />
              ${items.length > 1 ? `<button type="button" class="btn btn-sm btn-ghost" data-ed-action="remove-fb" data-idx="${idx}">Quitar</button>` : ''}
            </div>
          `).join('')}
        </div>
      `;
    }

    case 'match_pairs': {
      const pairs = Array.isArray(d.pairs) && d.pairs.length
        ? d.pairs
        : createDefaultChallengeData('match_pairs').pairs;
      return `
        <label class="editor-field">
          <span>Consigna de asociación</span>
          <input type="text" id="ed-mp-inst" class="text-input" value="${escapeHtml(d.instruction || 'Asocia cada elemento de la izquierda con su pareja correcta:')}" />
        </label>
        <div class="editor-list-head">
          <strong>Pares para asociar (${pairs.length})</strong>
          <button type="button" class="btn btn-sm btn-secondary" data-ed-action="add-mp">+ Agregar par</button>
        </div>
        <div class="inputs-stack">
          ${pairs.map((p, idx) => `
            <div class="classify-row editor-item-row">
              <span class="tabular-nums" style="font-weight:600;">${idx + 1}.</span>
              <input type="text" class="text-input" data-mp-left="${idx}" value="${escapeHtml(p.left)}" placeholder="Concepto / Izquierda" style="flex:1;" />
              <span aria-hidden="true">↔</span>
              <input type="text" class="text-input" data-mp-right="${idx}" value="${escapeHtml(p.right)}" placeholder="Pareja correcta / Derecha" style="flex:1;" />
              ${pairs.length > 2 ? `<button type="button" class="btn btn-sm btn-ghost" data-ed-action="remove-mp" data-idx="${idx}">Quitar</button>` : ''}
            </div>
          `).join('')}
        </div>
      `;
    }

    case 'evidence_argument': {
      const fallback = createDefaultChallengeData('evidence_argument');
      return `
        <label class="editor-field">
          <span>Texto / Documento / Caso de lectura</span>
          <textarea id="ed-ev-passage" class="text-input" rows="4">${escapeHtml(d.passage ?? fallback.passage)}</textarea>
        </label>
        ${renderRadioOptionsEditor('ed-lit', '1. Pregunta de evidencia / literal', d.literalPrompt ?? fallback.literalPrompt, d.evidenceOptions || fallback.evidenceOptions, d.literalAnswerIndex || 0, false)}
        ${renderRadioOptionsEditor('ed-inf', '2. Pregunta de inferencia / conclusión', d.inferentialPrompt ?? fallback.inferentialPrompt, d.inferentialOptions || fallback.inferentialOptions, d.inferentialAnswerIndex || 0, false)}
      `;
    }

    case 'classifier_buckets': {
      const cats = Array.isArray(d.categories) && d.categories.length ? d.categories : ['Categoría 1', 'Categoría 2'];
      const items = Array.isArray(d.items) && d.items.length ? d.items : createDefaultChallengeData('classifier_buckets').items;
      return `
        <label class="editor-field">
          <span>Consigna de clasificación</span>
          <input type="text" id="ed-cb-inst" class="text-input" value="${escapeHtml(d.instruction || '')}" />
        </label>
        <label class="editor-field">
          <span>Categorías disponibles (separadas por coma)</span>
          <input type="text" id="ed-cb-cats" class="text-input" value="${escapeHtml(cats.join(', '))}" />
        </label>
        <div class="editor-list-head">
          <strong>Elementos a clasificar (${items.length})</strong>
          <button type="button" class="btn btn-sm btn-secondary" data-ed-action="add-cb">+ Agregar elemento</button>
        </div>
        <div class="inputs-stack">
          ${items.map((it, idx) => `
            <div class="classify-row editor-item-row">
              <input type="text" class="text-input" data-cb-item-text="${idx}" value="${escapeHtml(it.text)}" style="flex:1;" />
              <select class="text-select" data-cb-item-ans="${idx}">
                ${cats.map((cat) => `<option value="${escapeHtml(cat)}" ${cat === it.answer ? 'selected' : ''}>${escapeHtml(cat)}</option>`).join('')}
              </select>
              ${items.length > 1 ? `<button type="button" class="btn btn-sm btn-ghost" data-ed-action="remove-cb" data-idx="${idx}">Quitar</button>` : ''}
            </div>
          `).join('')}
        </div>
      `;
    }

    case 'sequence_order': {
      const steps = Array.isArray(d.steps) && d.steps.length ? d.steps : createDefaultChallengeData('sequence_order').steps;
      return `
        <label class="editor-field">
          <span>Consigna de ordenamiento</span>
          <input type="text" id="ed-seq-inst" class="text-input" value="${escapeHtml(d.instruction || '')}" />
        </label>
        <div class="editor-list-head">
          <strong>Pasos de la secuencia (${steps.length})</strong>
          <button type="button" class="btn btn-sm btn-secondary" data-ed-action="add-seq">+ Agregar paso</button>
        </div>
        <div class="inputs-stack">
          ${steps.map((st, idx) => `
            <div class="classify-row editor-item-row">
              <input type="text" class="text-input" data-seq-text="${idx}" value="${escapeHtml(st.text)}" style="flex:1;" />
              <label style="display:flex;align-items:center;gap:0.4rem;white-space:nowrap;">
                Orden:
                <input type="number" min="1" max="${Math.max(1, steps.length)}" class="text-input tabular-nums" style="width:72px;" data-seq-order="${idx}" value="${Number(st.correctOrder || idx + 1)}" />
              </label>
              ${steps.length > 2 ? `<button type="button" class="btn btn-sm btn-ghost" data-ed-action="remove-seq" data-idx="${idx}">Quitar</button>` : ''}
            </div>
          `).join('')}
        </div>
      `;
    }

    case 'multi_calc': {
      const inputs = Array.isArray(d.inputs) && d.inputs.length ? d.inputs : createDefaultChallengeData('multi_calc').inputs;
      return `
        <div class="editor-list-head">
          <strong>Cálculos numéricos (${inputs.length})</strong>
          <button type="button" class="btn btn-sm btn-secondary" data-ed-action="add-mc">+ Agregar cálculo</button>
        </div>
        <div class="inputs-stack">
          ${inputs.map((inp, idx) => `
            <div class="classify-row editor-item-row">
              <input type="text" class="text-input" data-mc-label="${idx}" value="${escapeHtml(inp.label)}" placeholder="Enunciado del cálculo" style="flex:1;" />
              <input type="text" class="text-input" data-mc-unit="${idx}" value="${escapeHtml(inp.unit || '')}" placeholder="Unidad" style="width:84px;" />
              <input type="number" step="any" class="text-input tabular-nums" data-mc-ans="${idx}" value="${Number(inp.answer ?? 0)}" style="width:110px;" />
              ${inputs.length > 1 ? `<button type="button" class="btn btn-sm btn-ghost" data-ed-action="remove-mc" data-idx="${idx}">Quitar</button>` : ''}
            </div>
          `).join('')}
        </div>
        <label style="display:flex;align-items:center;gap:0.5rem;margin-top:0.5rem;font-size:0.86rem;font-weight:600;">
          <input type="checkbox" id="ed-mc-has-pick" ${d.pick ? 'checked' : ''} />
          Incluir pregunta de verificación conceptual al final
        </label>
        ${d.pick ? renderRadioOptionsEditor('ed-mc-pick', '2. Verificación conceptual', d.pick.prompt, d.pick.options || [], d.pick.answerIndex || 0, false) : ''}
      `;
    }

    case 'number_mechanism': {
      const fallback = createDefaultChallengeData('number_mechanism');
      const dials = d.dials || fallback.dials;
      const numberLine = d.numberLine || fallback.numberLine;
      const sciPick = d.scientificPick || fallback.scientificPick;
      return `
        <div class="inputs-stack">
          ${dials.map((dial, idx) => `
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
          <label class="editor-field" style="margin-bottom:0.5rem;">
            <span>Consigna</span>
            <input type="text" id="ed-nm-nl-prompt" class="text-input" value="${escapeHtml(numberLine.prompt || '')}" />
          </label>
          <label style="display:flex;align-items:center;gap:0.5rem;">
            <span>Valor correcto (0 a 1):</span>
            <input type="number" step="0.01" id="ed-nm-nl-ans" class="text-input tabular-nums" style="width:110px;" value="${Number(numberLine.answer ?? 0.5)}" />
          </label>
        </div>
        ${renderRadioOptionsEditor('ed-nm-sci', d.scientificPickTitle || '3. Pregunta de selección', sciPick.prompt, sciPick.options || [], sciPick.answerIndex || 0)}
      `;
    }

    case 'geometry_simela': {
      const fallback = createDefaultChallengeData('geometry_simela');
      const questions = d.questions || fallback.questions;
      const solidClassify = d.solidClassify || fallback.solidClassify;
      return `
        <div class="inputs-stack">
          ${questions.map((q, idx) => `
            <div class="classify-row">
              <input type="text" class="text-input" data-geo-label="${idx}" value="${escapeHtml(q.label)}" style="flex:1;" />
              <input type="text" class="text-input" data-geo-unit="${idx}" value="${escapeHtml(q.unit || '')}" placeholder="Unidad" style="width:84px;" />
              <input type="number" step="any" class="text-input tabular-nums" data-geo-ans="${idx}" value="${Number(q.answer)}" style="width:110px;" />
            </div>
          `).join('')}
        </div>
        ${renderRadioOptionsEditor('ed-geo-solid', '2. Clasificación geométrica', solidClassify.prompt, solidClassify.options || [], solidClassify.answerIndex || 0)}
      `;
    }

    case 'stats_lab': {
      const fallback = createDefaultChallengeData('stats_lab');
      const events = d.events || fallback.events;
      const cats = d.categories || fallback.categories;
      return `
        <div class="split-dashboard">
          <label class="editor-field">
            <span>Moda correcta</span>
            <input type="number" step="any" id="ed-st-moda" class="text-input tabular-nums" value="${Number(d.modaAnswer ?? 0)}" />
          </label>
          <label class="editor-field">
            <span>Media correcta</span>
            <input type="number" step="any" id="ed-st-media" class="text-input tabular-nums" value="${Number(d.mediaAnswer ?? 0)}" />
          </label>
          ${d.medianaAnswer !== undefined ? `
            <label class="editor-field">
              <span>Mediana correcta</span>
              <input type="number" step="any" id="ed-st-mediana" class="text-input tabular-nums" value="${Number(d.medianaAnswer)}" />
            </label>
          ` : ''}
        </div>
        <div class="inputs-stack">
          ${events.map((ev, idx) => `
            <div class="classify-row">
              <input type="text" class="text-input" data-st-ev-text="${idx}" value="${escapeHtml(ev.text)}" style="flex:1;" />
              <select class="text-select" data-st-ev-ans="${idx}">
                ${cats.map((cat) => `<option value="${escapeHtml(cat)}" ${cat === ev.answer ? 'selected' : ''}>${escapeHtml(cat)}</option>`).join('')}
              </select>
            </div>
          `).join('')}
        </div>
      `;
    }

    case 'proportion_table': {
      const fallback = createDefaultChallengeData('proportion_table');
      const directTable = d.directTable || fallback.directTable;
      const inverseTable = d.inverseTable || fallback.inverseTable;
      const nonProp = d.nonProportionalPick || fallback.nonProportionalPick;
      return `
        <div class="callout-box">
          <div class="callout-title">${escapeHtml(directTable.title || 'Tabla 1')}</div>
          <div class="inputs-stack">
            ${(directTable.rows || []).map((r, idx) => r.editable ? `
              <div class="classify-row">
                <span>${escapeHtml(directTable.xLabel)} = ${r.x}</span>
                <input type="number" step="any" class="text-input tabular-nums" style="width:120px;" data-pt-direct="${idx}" value="${Number(r.answer)}" />
              </div>
            ` : '').join('')}
          </div>
        </div>
        <div class="callout-box">
          <div class="callout-title">${escapeHtml(inverseTable.title || 'Tabla 2')}</div>
          <div class="inputs-stack">
            ${(inverseTable.rows || []).map((r, idx) => r.editable ? `
              <div class="classify-row">
                <span>${escapeHtml(inverseTable.xLabel)} = ${r.x}</span>
                <input type="number" step="any" class="text-input tabular-nums" style="width:120px;" data-pt-inverse="${idx}" value="${Number(r.answer)}" />
              </div>
            ` : '').join('')}
          </div>
        </div>
        ${renderRadioOptionsEditor('ed-pt-nonprop', 'Detector de relación no proporcional', nonProp.prompt, nonProp.options || [], nonProp.answerIndex || 0)}
      `;
    }

    default:
      return '';
  }
}

export function openConsignaEditorModal(modalRoot, mission, { mode = 'edit', gradeId = '1ro', areaId = 'matematica', onSaved, onDeleted } = {}) {
  if (!modalRoot) return;
  const isCreate = mode === 'create' || !mission;

  const initialGrade = mission?.gradeId || gradeId || '1ro';
  const initialWorlds = getWorldsForGrade(initialGrade);
  const initialArea = mission?.areaId || (initialWorlds.some((w) => w.id === areaId) ? areaId : initialWorlds[0]?.id || 'matematica');
  const initialWorld = initialWorlds.find((w) => w.id === initialArea) || initialWorlds[0];

  const nextOrderDefault = initialWorld
    ? initialWorld.missions.reduce((mx, m) => Math.max(mx, Number(m.order || 0)), 0) + 1
    : 1;

  const workingMission = isCreate
    ? {
        id: '',
        gradeId: initialGrade,
        areaId: initialArea,
        areaName: initialWorld?.name || initialArea,
        order: nextOrderDefault,
        eje: 'Nuevo eje o contenido',
        ap: 'AP 2026',
        pci: 'PCI institucional',
        title: `${nextOrderDefault}. Nueva consigna de ${initialWorld?.name || initialArea}`,
        narrative: 'Explora la baliza del escenario y resuelve el desafío propuesto.',
        requiredTool: '',
        hints: ['Lee con atención la consigna antes de verificar tu respuesta.'],
        unlockMessage: '¡Excelente trabajo! Completaste la consigna.',
        rewardXp: 150,
        challengeType: 'true_false',
        data: createDefaultChallengeData('true_false')
      }
    : structuredClone(mission);

  let currentGrade = initialGrade;
  let currentArea = initialArea;
  let currentType = workingMission.challengeType || 'true_false';
  const draftDataByType = {
    [currentType]: structuredClone(workingMission.data || createDefaultChallengeData(currentType))
  };

  const renderAreaOptions = (gId, selectedAreaId) => {
    const worlds = getWorldsForGrade(gId);
    return worlds.map((w) => `<option value="${escapeHtml(w.id)}" ${w.id === selectedAreaId ? 'selected' : ''}>${escapeHtml(w.name)}</option>`).join('');
  };

  const renderToolOptions = (gId, aId, selectedToolId) => {
    const world = getWorldsForGrade(gId).find((w) => w.id === aId);
    const tools = Object.values(world?.toolCatalog || {});
    return `
      <option value="" ${!selectedToolId ? 'selected' : ''}>Ninguna (acceso directo en baliza)</option>
      ${tools.map((t) => `<option value="${escapeHtml(t.id)}" ${t.id === selectedToolId ? 'selected' : ''}>${escapeHtml(t.name)}</option>`).join('')}
    `;
  };

  const hints = workingMission.hints || [];

  modalRoot.innerHTML = `
    <div class="modal-backdrop" data-close-editor="1"></div>
    <div class="modal-dialog modal-xl" role="dialog" aria-modal="true" aria-labelledby="ed-title">
      <div class="modal-header">
        <div>
          <div class="meta-line" id="ed-meta-line">
            ${isCreate ? 'Nueva Consigna' : 'Editor de Consigna'} · ${escapeHtml(getGradeLabel(currentGrade))} · ${escapeHtml(initialWorld?.name || currentArea)}
          </div>
          <h2 id="ed-title" class="modal-title">${isCreate ? 'Agregar nueva consigna curricular' : `Editar: ${escapeHtml(workingMission.title)}`}</h2>
        </div>
        <button type="button" class="btn btn-ghost" data-close-editor="1">Cerrar</button>
      </div>

      <form id="form-consigna-editor" class="modal-body">
        ${isCreate ? `
          <div class="split-dashboard">
            <label class="editor-field">
              <span>Grado escolar</span>
              <select id="ed-m-grade" class="text-select">
                ${GRADES.map((g) => `<option value="${escapeHtml(g.id)}" ${g.id === currentGrade ? 'selected' : ''}>${escapeHtml(g.name)}</option>`).join('')}
              </select>
            </label>
            <label class="editor-field">
              <span>Área curricular</span>
              <select id="ed-m-area" class="text-select">
                ${renderAreaOptions(currentGrade, currentArea)}
              </select>
            </label>
          </div>
        ` : ''}

        <div class="split-dashboard">
          <label class="editor-field">
            <span>Título de la misión</span>
            <input type="text" id="ed-m-title" class="text-input" value="${escapeHtml(workingMission.title)}" required />
          </label>
          <label class="editor-field">
            <span>Eje / Bloque</span>
            <input type="text" id="ed-m-eje" class="text-input" value="${escapeHtml(workingMission.eje)}" required />
          </label>
          <label class="editor-field">
            <span>Aprendizaje Prioritario (AP)</span>
            <input type="text" id="ed-m-ap" class="text-input" value="${escapeHtml(workingMission.ap)}" />
          </label>
          <label class="editor-field">
            <span>Referencia PCI</span>
            <input type="text" id="ed-m-pci" class="text-input" value="${escapeHtml(workingMission.pci)}" />
          </label>
        </div>

        <label class="editor-field">
          <span>Narrativa / Consigna introductoria</span>
          <textarea id="ed-m-narrative" class="text-input" rows="2" required>${escapeHtml(workingMission.narrative)}</textarea>
        </label>

        <div class="split-dashboard">
          <label class="editor-field">
            <span>Tipo de actividad interactiva</span>
            <select id="ed-m-type" class="text-select">
              ${ACTIVITY_TYPE_DEFS.map((t) => `<option value="${escapeHtml(t.id)}" ${t.id === currentType ? 'selected' : ''}>${escapeHtml(t.label)}</option>`).join('')}
            </select>
          </label>
          <label class="editor-field">
            <span>Herramienta previa requerida</span>
            <select id="ed-m-tool" class="text-select">
              ${renderToolOptions(currentGrade, currentArea, workingMission.requiredTool || '')}
            </select>
          </label>
          <label class="editor-field">
            <span>Mensaje al completar</span>
            <input type="text" id="ed-m-unlock" class="text-input" value="${escapeHtml(workingMission.unlockMessage || '')}" />
          </label>
          <div style="display:grid;grid-template-columns:1fr 1fr;gap:0.75rem;">
            <label class="editor-field">
              <span>Orden</span>
              <input type="number" id="ed-m-order" min="1" max="99" class="text-input tabular-nums" value="${Number(workingMission.order || 1)}" />
            </label>
            <label class="editor-field">
              <span>Recompensa XP</span>
              <input type="number" id="ed-m-xp" min="10" max="1000" step="10" class="text-input tabular-nums" value="${Number(workingMission.rewardXp || 150)}" />
            </label>
          </div>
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
        <div class="editor-list-head">
          <h3 class="section-subtitle" id="ed-challenge-heading">Contenido de la actividad · ${escapeHtml(getActivityTypeLabel(currentType))}</h3>
          <span class="muted-note" id="ed-type-summary">${escapeHtml(ACTIVITY_TYPE_DEFS.find((t) => t.id === currentType)?.summary || '')}</span>
        </div>
        <div id="ed-challenge-fields">
          ${renderSpecificChallengeFields(currentType, draftDataByType[currentType])}
        </div>

        <div id="ed-error" class="feedback-warn hidden" role="alert"></div>
      </form>

      <div class="modal-footer" style="justify-content:space-between;">
        <div>
          ${!isCreate && onDeleted ? `<button type="button" class="btn btn-danger-outline" id="btn-ed-delete-consigna">Eliminar consigna</button>` : ''}
        </div>
        <div class="row-actions">
          <button type="button" class="btn btn-secondary" data-close-editor="1">Cancelar</button>
          <button type="submit" form="form-consigna-editor" class="btn btn-primary">${isCreate ? 'Crear consigna y sincronizar' : 'Guardar y sincronizar'}</button>
        </div>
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

  const readRadioBlock = (prefix, fallbackPrompt = '', fallbackOpts = [], fallbackIdx = 0) => {
    const prompt = modalRoot.querySelector(`#${prefix}-prompt`)?.value?.trim() || fallbackPrompt;
    const opts = Array.from(modalRoot.querySelectorAll(`[data-${prefix}-opt]`)).map((el) => el.value.trim());
    const checked = modalRoot.querySelector(`input[name="${prefix}-ans"]:checked`)?.value;
    return {
      prompt,
      options: opts.length ? opts : fallbackOpts,
      answerIndex: checked !== undefined ? Number(checked) : fallbackIdx
    };
  };

  const readCurrentChallengeData = (type, baseDraft = {}) => {
    const updatedData = structuredClone(baseDraft || {});
    switch (type) {
      case 'true_false': {
        updatedData.passage = modalRoot.querySelector('#ed-tf-passage')?.value?.trim() || '';
        updatedData.instruction = modalRoot.querySelector('#ed-tf-inst')?.value?.trim() || '';
        const textEls = modalRoot.querySelectorAll('[data-tf-text]');
        updatedData.statements = Array.from(textEls).map((el, idx) => ({
          id: updatedData.statements?.[idx]?.id || `tf_${idx + 1}`,
          text: el.value.trim(),
          answer: modalRoot.querySelector(`[data-tf-ans="${idx}"]`)?.value === 'true'
        }));
        break;
      }

      case 'multiple_choice': {
        updatedData.passage = modalRoot.querySelector('#ed-mc-passage')?.value?.trim() || '';
        const existingQs = updatedData.questions || [];
        const promptEls = modalRoot.querySelectorAll('[data-radio-prompt^="ed-mcq-"]');
        updatedData.questions = Array.from(promptEls).map((el, qIdx) => {
          const prefix = `ed-mcq-${qIdx}`;
          const prev = existingQs[qIdx] || {};
          const blk = readRadioBlock(prefix, prev.prompt, prev.options, prev.answerIndex ?? 0);
          return {
            id: prev.id || `mc_${qIdx + 1}`,
            prompt: blk.prompt,
            options: blk.options,
            answerIndex: blk.answerIndex
          };
        });
        break;
      }

      case 'drag_drop': {
        updatedData.instruction = modalRoot.querySelector('#ed-dd-inst')?.value?.trim() || '';
        const zoneEls = modalRoot.querySelectorAll('[data-dd-zone-label]');
        updatedData.zones = Array.from(zoneEls).map((el, idx) => ({
          id: el.getAttribute('data-dd-zone-id') || `z_${idx + 1}`,
          label: el.value.trim() || `Zona ${idx + 1}`
        }));
        const tokenEls = modalRoot.querySelectorAll('[data-dd-token-text]');
        const firstZoneId = updatedData.zones[0]?.id || 'z1';
        updatedData.tokens = Array.from(tokenEls).map((el, idx) => {
          const selectedZone = modalRoot.querySelector(`[data-dd-token-zone="${idx}"]`)?.value;
          const validZone = updatedData.zones.some((z) => z.id === selectedZone) ? selectedZone : firstZoneId;
          return {
            id: updatedData.tokens?.[idx]?.id || `tk_${idx + 1}`,
            text: el.value.trim(),
            targetZoneId: validZone
          };
        });
        break;
      }

      case 'fill_blanks': {
        updatedData.passage = modalRoot.querySelector('#ed-fb-passage')?.value?.trim() || '';
        updatedData.instruction = modalRoot.querySelector('#ed-fb-inst')?.value?.trim() || '';
        const beforeEls = modalRoot.querySelectorAll('[data-fb-before]');
        updatedData.items = Array.from(beforeEls).map((el, idx) => ({
          id: updatedData.items?.[idx]?.id || `fb_${idx + 1}`,
          before: el.value,
          answer: modalRoot.querySelector(`[data-fb-ans="${idx}"]`)?.value?.trim() || '',
          after: modalRoot.querySelector(`[data-fb-after="${idx}"]`)?.value || ''
        }));
        break;
      }

      case 'match_pairs': {
        updatedData.instruction = modalRoot.querySelector('#ed-mp-inst')?.value?.trim() || '';
        const leftEls = modalRoot.querySelectorAll('[data-mp-left]');
        updatedData.pairs = Array.from(leftEls).map((el, idx) => ({
          id: updatedData.pairs?.[idx]?.id || `mp_${idx + 1}`,
          left: el.value.trim(),
          right: modalRoot.querySelector(`[data-mp-right="${idx}"]`)?.value?.trim() || ''
        }));
        break;
      }

      case 'evidence_argument': {
        updatedData.passage = modalRoot.querySelector('#ed-ev-passage')?.value?.trim() || '';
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
        updatedData.instruction = modalRoot.querySelector('#ed-cb-inst')?.value?.trim() || '';
        const cats = (modalRoot.querySelector('#ed-cb-cats')?.value || '')
          .split(',')
          .map((c) => c.trim())
          .filter(Boolean);
        if (cats.length > 0) updatedData.categories = cats;
        const itemEls = modalRoot.querySelectorAll('[data-cb-item-text]');
        updatedData.items = Array.from(itemEls).map((el, idx) => {
          const picked = modalRoot.querySelector(`[data-cb-item-ans="${idx}"]`)?.value;
          const validAns = (updatedData.categories || []).includes(picked) ? picked : (updatedData.categories?.[0] || picked || '');
          return {
            id: updatedData.items?.[idx]?.id || `cb_${idx + 1}`,
            text: el.value.trim(),
            answer: validAns
          };
        });
        break;
      }

      case 'sequence_order': {
        updatedData.instruction = modalRoot.querySelector('#ed-seq-inst')?.value?.trim() || '';
        const stepEls = modalRoot.querySelectorAll('[data-seq-text]');
        updatedData.steps = Array.from(stepEls).map((el, idx) => ({
          id: updatedData.steps?.[idx]?.id || `seq_${idx + 1}`,
          text: el.value.trim(),
          correctOrder: Number(modalRoot.querySelector(`[data-seq-order="${idx}"]`)?.value || idx + 1)
        }));
        break;
      }

      case 'multi_calc': {
        const labelEls = modalRoot.querySelectorAll('[data-mc-label]');
        updatedData.inputs = Array.from(labelEls).map((el, idx) => ({
          id: updatedData.inputs?.[idx]?.id || `mc_${idx + 1}`,
          label: el.value.trim(),
          unit: modalRoot.querySelector(`[data-mc-unit="${idx}"]`)?.value?.trim() ?? '',
          answer: Number(modalRoot.querySelector(`[data-mc-ans="${idx}"]`)?.value ?? 0)
        }));
        const hasPick = modalRoot.querySelector('#ed-mc-has-pick')?.checked;
        if (hasPick) {
          const fallbackPick = createDefaultChallengeData('multi_calc').pick;
          const prevPick = updatedData.pick || fallbackPick;
          updatedData.pick = readRadioBlock('ed-mc-pick', prevPick.prompt, prevPick.options, prevPick.answerIndex ?? 0);
        } else {
          delete updatedData.pick;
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
          ...(updatedData.numberLine || {}),
          prompt: modalRoot.querySelector('#ed-nm-nl-prompt')?.value?.trim() || updatedData.numberLine?.prompt || '',
          answer: Number(modalRoot.querySelector('#ed-nm-nl-ans')?.value ?? updatedData.numberLine?.answer ?? 0.5)
        };
        updatedData.scientificPick = readRadioBlock(
          'ed-nm-sci',
          updatedData.scientificPick?.prompt,
          updatedData.scientificPick?.options,
          updatedData.scientificPick?.answerIndex ?? 0
        );
        break;
      }

      case 'geometry_simela': {
        updatedData.questions = (updatedData.questions || []).map((q, idx) => ({
          ...q,
          label: modalRoot.querySelector(`[data-geo-label="${idx}"]`)?.value?.trim() || q.label,
          unit: modalRoot.querySelector(`[data-geo-unit="${idx}"]`)?.value?.trim() ?? q.unit,
          answer: Number(modalRoot.querySelector(`[data-geo-ans="${idx}"]`)?.value ?? q.answer)
        }));
        updatedData.solidClassify = readRadioBlock(
          'ed-geo-solid',
          updatedData.solidClassify?.prompt,
          updatedData.solidClassify?.options,
          updatedData.solidClassify?.answerIndex ?? 0
        );
        break;
      }

      case 'stats_lab': {
        updatedData.modaAnswer = Number(modalRoot.querySelector('#ed-st-moda')?.value ?? updatedData.modaAnswer ?? 0);
        updatedData.mediaAnswer = Number(modalRoot.querySelector('#ed-st-media')?.value ?? updatedData.mediaAnswer ?? 0);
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
        if (updatedData.directTable?.rows) {
          updatedData.directTable.rows = updatedData.directTable.rows.map((r, idx) => (
            r.editable ? { ...r, answer: Number(modalRoot.querySelector(`[data-pt-direct="${idx}"]`)?.value ?? r.answer) } : r
          ));
        }
        if (updatedData.inverseTable?.rows) {
          updatedData.inverseTable.rows = updatedData.inverseTable.rows.map((r, idx) => (
            r.editable ? { ...r, answer: Number(modalRoot.querySelector(`[data-pt-inverse="${idx}"]`)?.value ?? r.answer) } : r
          ));
        }
        updatedData.nonProportionalPick = readRadioBlock(
          'ed-pt-nonprop',
          updatedData.nonProportionalPick?.prompt,
          updatedData.nonProportionalPick?.options,
          updatedData.nonProportionalPick?.answerIndex ?? 0
        );
        break;
      }
    }
    return updatedData;
  };

  const fieldsContainer = modalRoot.querySelector('#ed-challenge-fields');

  const refreshChallengeFields = () => {
    const heading = modalRoot.querySelector('#ed-challenge-heading');
    const summary = modalRoot.querySelector('#ed-type-summary');
    if (heading) heading.textContent = `Contenido de la actividad · ${getActivityTypeLabel(currentType)}`;
    if (summary) summary.textContent = ACTIVITY_TYPE_DEFS.find((t) => t.id === currentType)?.summary || '';
    fieldsContainer.innerHTML = renderSpecificChallengeFields(currentType, draftDataByType[currentType]);
    wireDynamicBuilderActions();
  };

  const wireDynamicBuilderActions = () => {
    // Re-sync multi_calc checkbox toggle
    modalRoot.querySelector('#ed-mc-has-pick')?.addEventListener('change', (e) => {
      const data = readCurrentChallengeData(currentType, draftDataByType[currentType]);
      if (e.currentTarget.checked && !data.pick) {
        data.pick = createDefaultChallengeData('multi_calc').pick;
      } else if (!e.currentTarget.checked) {
        delete data.pick;
      }
      draftDataByType[currentType] = data;
      refreshChallengeFields();
    });

    // Live-sync classifier category selects when categories change
    modalRoot.querySelector('#ed-cb-cats')?.addEventListener('change', () => {
      draftDataByType[currentType] = readCurrentChallengeData(currentType, draftDataByType[currentType]);
      refreshChallengeFields();
    });

    // Live-sync drag_drop zone labels into token target dropdowns
    modalRoot.querySelectorAll('[data-dd-zone-label]').forEach((input) => {
      input.addEventListener('change', () => {
        draftDataByType[currentType] = readCurrentChallengeData(currentType, draftDataByType[currentType]);
        refreshChallengeFields();
      });
    });

    modalRoot.querySelectorAll('[data-ed-action]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const action = btn.getAttribute('data-ed-action');
        const idx = Number(btn.getAttribute('data-idx'));
        const data = readCurrentChallengeData(currentType, draftDataByType[currentType]);

        switch (action) {
          case 'add-tf':
            data.statements = [...(data.statements || []), { id: `tf_${Date.now().toString(36)}`, text: '', answer: true }];
            break;
          case 'remove-tf':
            data.statements = (data.statements || []).filter((_, i) => i !== idx);
            break;

          case 'add-mc-question':
            data.questions = [
              ...(data.questions || []),
              { id: `mc_${Date.now().toString(36)}`, prompt: 'Nueva pregunta', options: ['Opción correcta', 'Distractor'], answerIndex: 0 }
            ];
            break;
          case 'remove-question': {
            const qIdx = Number(btn.getAttribute('data-q-idx'));
            if ((data.questions || []).length > 1) {
              data.questions = data.questions.filter((_, i) => i !== qIdx);
            }
            break;
          }
          case 'add-opt': {
            const qIdx = Number(btn.getAttribute('data-q-idx'));
            const q = data.questions?.[qIdx];
            if (q) q.options = [...(q.options || []), `Opción ${(q.options?.length || 0) + 1}`];
            break;
          }
          case 'remove-opt': {
            const qIdx = Number(btn.getAttribute('data-q-idx'));
            const oIdx = Number(btn.getAttribute('data-opt-idx'));
            const q = data.questions?.[qIdx];
            if (q && (q.options?.length || 0) > 2) {
              q.options = q.options.filter((_, i) => i !== oIdx);
              if (q.answerIndex >= q.options.length) q.answerIndex = 0;
            }
            break;
          }

          case 'add-dd-zone':
            data.zones = [...(data.zones || []), { id: `z_${Date.now().toString(36)}`, label: `Zona ${(data.zones?.length || 0) + 1}` }];
            break;
          case 'remove-dd-zone': {
            if ((data.zones || []).length > 2) {
              const removed = data.zones[idx];
              data.zones = data.zones.filter((_, i) => i !== idx);
              const fallbackId = data.zones[0]?.id || 'z1';
              data.tokens = (data.tokens || []).map((tk) => (tk.targetZoneId === removed?.id ? { ...tk, targetZoneId: fallbackId } : tk));
            }
            break;
          }
          case 'add-dd-token':
            data.tokens = [...(data.tokens || []), { id: `tk_${Date.now().toString(36)}`, text: '', targetZoneId: data.zones?.[0]?.id || 'z1' }];
            break;
          case 'remove-dd-token':
            data.tokens = (data.tokens || []).filter((_, i) => i !== idx);
            break;

          case 'add-fb':
            data.items = [...(data.items || []), { id: `fb_${Date.now().toString(36)}`, before: '', answer: '', after: '' }];
            break;
          case 'remove-fb':
            data.items = (data.items || []).filter((_, i) => i !== idx);
            break;

          case 'add-mp':
            data.pairs = [...(data.pairs || []), { id: `mp_${Date.now().toString(36)}`, left: '', right: '' }];
            break;
          case 'remove-mp':
            data.pairs = (data.pairs || []).filter((_, i) => i !== idx);
            break;

          case 'add-cb':
            data.items = [...(data.items || []), { id: `cb_${Date.now().toString(36)}`, text: '', answer: data.categories?.[0] || '' }];
            break;
          case 'remove-cb':
            data.items = (data.items || []).filter((_, i) => i !== idx);
            break;

          case 'add-seq':
            data.steps = [...(data.steps || []), { id: `seq_${Date.now().toString(36)}`, text: '', correctOrder: (data.steps?.length || 0) + 1 }];
            break;
          case 'remove-seq':
            data.steps = (data.steps || []).filter((_, i) => i !== idx);
            break;

          case 'add-mc':
            data.inputs = [...(data.inputs || []), { id: `mc_${Date.now().toString(36)}`, label: '', unit: '', answer: 0 }];
            break;
          case 'remove-mc':
            data.inputs = (data.inputs || []).filter((_, i) => i !== idx);
            break;
        }

        draftDataByType[currentType] = data;
        refreshChallengeFields();
      });
    });
  };

  wireDynamicBuilderActions();

  // Handle activity type switch
  modalRoot.querySelector('#ed-m-type')?.addEventListener('change', (e) => {
    draftDataByType[currentType] = readCurrentChallengeData(currentType, draftDataByType[currentType]);
    currentType = e.currentTarget.value;
    if (!draftDataByType[currentType]) {
      draftDataByType[currentType] = createDefaultChallengeData(currentType, draftDataByType[workingMission.challengeType]);
    }
    refreshChallengeFields();
  });

  // Handle grade / area switches in Create mode
  const syncMetaAndTools = () => {
    const world = getWorldsForGrade(currentGrade).find((w) => w.id === currentArea);
    const metaEl = modalRoot.querySelector('#ed-meta-line');
    if (metaEl) {
      metaEl.textContent = `${isCreate ? 'Nueva Consigna' : 'Editor de Consigna'} · ${getGradeLabel(currentGrade)} · ${world?.name || currentArea}`;
    }
    const toolEl = modalRoot.querySelector('#ed-m-tool');
    if (toolEl) {
      toolEl.innerHTML = renderToolOptions(currentGrade, currentArea, toolEl.value);
    }
    if (isCreate && world) {
      const orderInput = modalRoot.querySelector('#ed-m-order');
      const nextOrd = world.missions.reduce((mx, m) => Math.max(mx, Number(m.order || 0)), 0) + 1;
      if (orderInput) orderInput.value = String(nextOrd);
    }
  };

  modalRoot.querySelector('#ed-m-grade')?.addEventListener('change', (e) => {
    currentGrade = e.currentTarget.value;
    const worlds = getWorldsForGrade(currentGrade);
    if (!worlds.some((w) => w.id === currentArea)) {
      currentArea = worlds[0]?.id || 'matematica';
    }
    const areaSel = modalRoot.querySelector('#ed-m-area');
    if (areaSel) areaSel.innerHTML = renderAreaOptions(currentGrade, currentArea);
    syncMetaAndTools();
  });

  modalRoot.querySelector('#ed-m-area')?.addEventListener('change', (e) => {
    currentArea = e.currentTarget.value;
    syncMetaAndTools();
  });

  // Two-click safe in-modal delete (avoids window.confirm inside iframe)
  let deleteArmed = false;
  modalRoot.querySelector('#btn-ed-delete-consigna')?.addEventListener('click', (e) => {
    const btn = e.currentTarget;
    if (!deleteArmed) {
      deleteArmed = true;
      btn.textContent = 'Confirmar eliminación';
      btn.classList.add('is-armed');
      return;
    }
    closeModal();
    onDeleted?.(workingMission);
  });

  modalRoot.querySelector('#form-consigna-editor')?.addEventListener('submit', (e) => {
    e.preventDefault();
    const errEl = modalRoot.querySelector('#ed-error');
    const showErr = (msg) => {
      if (!errEl) return;
      errEl.textContent = msg;
      errEl.classList.remove('hidden');
    };

    const finalData = readCurrentChallengeData(currentType, draftDataByType[currentType]);
    // Basic validation per activity type
    if (currentType === 'true_false' && !(finalData.statements || []).every((s) => s.text)) {
      return showErr('Completa el texto de todas las afirmaciones de Verdadero o Falso.');
    }
    if (currentType === 'multiple_choice' && !(finalData.questions || []).every((q) => q.prompt && q.options?.every(Boolean))) {
      return showErr('Completa la pregunta y todas las opciones en Opción múltiple.');
    }
    if (currentType === 'drag_drop' && (!(finalData.tokens || []).every((tk) => tk.text) || (finalData.zones || []).length < 2)) {
      return showErr('Define al menos 2 zonas destino y completa el texto de todas las fichas.');
    }
    if (currentType === 'fill_blanks' && !(finalData.items || []).every((it) => it.answer)) {
      return showErr('Cada oración debe tener una respuesta correcta para completar.');
    }
    if (currentType === 'match_pairs' && !(finalData.pairs || []).every((p) => p.left && p.right)) {
      return showErr('Completa ambos lados de cada par para asociar.');
    }

    const hintsArr = [
      modalRoot.querySelector('#ed-m-hint1')?.value?.trim(),
      modalRoot.querySelector('#ed-m-hint2')?.value?.trim(),
      modalRoot.querySelector('#ed-m-hint3')?.value?.trim()
    ].filter(Boolean);

    const payload = {
      id: workingMission.id,
      order: Number(modalRoot.querySelector('#ed-m-order')?.value || workingMission.order || 1),
      eje: modalRoot.querySelector('#ed-m-eje').value.trim(),
      ap: modalRoot.querySelector('#ed-m-ap').value.trim(),
      pci: modalRoot.querySelector('#ed-m-pci').value.trim(),
      title: modalRoot.querySelector('#ed-m-title').value.trim(),
      narrative: modalRoot.querySelector('#ed-m-narrative').value.trim(),
      requiredTool: modalRoot.querySelector('#ed-m-tool')?.value ?? '',
      hints: hintsArr.length ? hintsArr : workingMission.hints,
      unlockMessage: modalRoot.querySelector('#ed-m-unlock').value.trim(),
      rewardXp: Number(modalRoot.querySelector('#ed-m-xp').value || workingMission.rewardXp || 150),
      challengeType: currentType,
      data: finalData
    };

    const savedRecord = isCreate
      ? storage.addCustomConsigna(currentGrade, currentArea, payload)
      : storage.saveMissionOverride(currentGrade, currentArea, payload);

    closeModal();
    onSaved?.(savedRecord || payload, { isCreate, gradeId: currentGrade, areaId: currentArea });
  });
}
