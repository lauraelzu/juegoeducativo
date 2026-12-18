import { getActivityTypeLabel } from './activity_types.js';
import { GRADES, getGradeLabel, getWorldsForGrade, getAllMissionsFlat, isMissionOverridden, isCustomMission } from './curriculum.js';
import { openConsignaEditorModal } from './consigna_editor.js';
import { storage } from './storage.js';

function escapeHtml(str) {
  return String(str)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

const GAS_SCRIPT_PREVIEW = `// Copia completa disponible en /gas/Code.gs del repositorio GitHub
// 1. Crea un Google Sheet -> Extensiones -> Apps Script
// 2. Pega /gas/Code.gs -> Implementar -> Aplicación web -> Acceso: Cualquier usuario
// 3. Pega la URL /exec abajo y compártela con tus Chromebooks.`;

export class TeacherPanel {
  constructor(containerEl, onExit, onOpenGuide) {
    this.container = containerEl;
    this.onExit = onExit;
    this.onOpenGuide = onOpenGuide;
    this.activeTab = 'resumen';
    this.selectedGrade = '1ro';
    this.rosterGradeFilter = 'all';
    this.selectedArea = 'all';
    this.consignasGrade = 'all';
    this.consignasArea = 'all';
    this.armedDeleteId = null;
    this.statusMessage = '';
  }

  render() {
    const allStudents = storage.getStudents();
    const students = this.rosterGradeFilter === 'all'
      ? allStudents
      : allStudents.filter((s) => (s.gradeId || '7mo') === this.rosterGradeFilter);

    const kpiMetrics = students.reduce(
      (acc, st) => {
        const gMissions = getAllMissionsFlat(st.gradeId || '7mo');
        const gMath = gMissions.filter((m) => m.areaId === 'matematica');
        acc.totalPossible += gMissions.length;
        acc.totalDone += gMissions.filter((m) => st.missions?.[m.id]?.completed).length;
        acc.mathPossible += gMath.length;
        acc.mathDone += gMath.filter((m) => st.missions?.[m.id]?.completed).length;
        return acc;
      },
      { totalPossible: 0, totalDone: 0, mathPossible: 0, mathDone: 0 }
    );

    const avgPct = Math.round((kpiMetrics.totalDone / Math.max(1, kpiMetrics.totalPossible)) * 100);
    const mathPct = Math.round((kpiMetrics.mathDone / Math.max(1, kpiMetrics.mathPossible)) * 100);
    const mathDone = kpiMetrics.mathDone;
    const totalDone = kpiMetrics.totalDone;
    const mathPossible = kpiMetrics.mathPossible;

    const tabs = [
      { id: 'resumen', label: 'Resumen' },
      { id: 'matriz', label: 'Matriz Curricular' },
      { id: 'estudiantes', label: 'Estudiantes' },
      { id: 'sheets', label: 'Google Sheets (.gs)' }
    ];

    this.container.innerHTML = `
      <div class="teacher-shell">
        <header class="topbar">
          <a href="#top" class="brand-wordmark" id="teacher-brand">ICEICRAFT</a>
          <nav class="topbar-nav" aria-label="Secciones del panel docente">
            ${tabs.map((t) => `
              <button type="button" class="nav-link ${this.activeTab === t.id ? 'is-active' : ''}" data-teacher-tab="${t.id}">
                ${escapeHtml(t.label)}
              </button>
            `).join('')}
          </nav>
          <div class="topbar-actions">
            <button type="button" class="btn btn-primary" id="btn-teacher-back">Volver al Juego</button>
          </div>
        </header>

        <main class="teacher-main">
          <div class="teacher-head-row">
            <div>
              <div class="meta-line">Panel de Control Docente · 1.º a 7.º Grado · AP 2026 + PCI</div>
              <h1 class="page-title">Seguimiento Curricular y Gestión de Aula</h1>
            </div>
            <div class="head-actions row-actions">
              <div class="segmented-control" role="tablist" aria-label="Filtrar curso por grado">
                <button type="button" class="seg-btn ${this.rosterGradeFilter === 'all' ? 'is-active' : ''}" data-roster-grade="all">Todos</button>
                <button type="button" class="seg-btn ${this.rosterGradeFilter === '1ro' ? 'is-active' : ''}" data-roster-grade="1ro">1.º Grado</button>
                <button type="button" class="seg-btn ${this.rosterGradeFilter === '2do' ? 'is-active' : ''}" data-roster-grade="2do">2.º Grado</button>
                <button type="button" class="seg-btn ${this.rosterGradeFilter === '3ro' ? 'is-active' : ''}" data-roster-grade="3ro">3.º Grado</button>
                <button type="button" class="seg-btn ${this.rosterGradeFilter === '4to' ? 'is-active' : ''}" data-roster-grade="4to">4.º Grado</button>
                <button type="button" class="seg-btn ${this.rosterGradeFilter === '5to' ? 'is-active' : ''}" data-roster-grade="5to">5.º Grado</button>
                <button type="button" class="seg-btn ${this.rosterGradeFilter === '6to' ? 'is-active' : ''}" data-roster-grade="6to">6.º Grado</button>
                <button type="button" class="seg-btn ${this.rosterGradeFilter === '7mo' ? 'is-active' : ''}" data-roster-grade="7mo">7.º Grado</button>
              </div>
              <button type="button" class="btn btn-secondary" id="btn-teacher-guide">Instructivo</button>
              <button type="button" class="btn btn-secondary" id="btn-export-csv">Descargar CSV</button>
            </div>
          </div>

          ${this.statusMessage ? `<div class="status-banner status-ok">${escapeHtml(this.statusMessage)}</div>` : ''}

          <section class="kpi-strip" aria-label="Indicadores de la clase">
            <div class="kpi-card">
              <div class="kpi-label">Estudiantes activos</div>
              <div class="kpi-value tabular-nums">${students.length}</div>
              <div class="kpi-sub">Códigos institucionales sin datos sensibles</div>
            </div>
            <div class="kpi-card">
              <div class="kpi-label">Avance en Matemática</div>
              <div class="kpi-value tabular-nums">${mathPct}%</div>
              <div class="kpi-sub">${mathDone} de ${mathPossible} misiones resueltas</div>
            </div>
            <div class="kpi-card">
              <div class="kpi-label">Cobertura global 5 áreas</div>
              <div class="kpi-value tabular-nums">${avgPct}%</div>
              <div class="kpi-sub">${totalDone} misiones completadas en total</div>
            </div>
            <div class="kpi-card">
              <div class="kpi-label">Sincronización Google Sheets</div>
              <div class="kpi-value tabular-nums">${storage.getGasUrl() ? 'Activa' : 'Local'}</div>
              <div class="kpi-sub">${storage.store.lastSyncAt ? `Último envío: ${new Date(storage.store.lastSyncAt).toLocaleTimeString()}` : 'Modo sin conexión listo'}</div>
            </div>
          </section>

          <section class="teacher-content">
            ${this.renderActiveTab(students)}
          </section>
        </main>
      </div>
    `;

    this.wireEvents();
  }

  renderActiveTab(students) {
    const gradeLabelFilter = this.rosterGradeFilter === 'all'
      ? '1.º a 7.º Grado'
      : getGradeLabel(this.rosterGradeFilter);

    if (this.activeTab === 'resumen') {
      const refGrade = ['1ro', '2do', '3ro', '4to', '5to', '6to', '7mo'].includes(this.rosterGradeFilter) ? this.rosterGradeFilter : '7mo';
      const refWorlds = this.rosterGradeFilter === 'all'
        ? [...getWorldsForGrade('7mo'), getWorldsForGrade('3ro').find((x) => x.id === 'ambiente')].filter(Boolean)
        : getWorldsForGrade(refGrade);
      const areaRows = refWorlds.map((w) => {
        let totalM = 0;
        let solvedM = 0;
        students.forEach((s) => {
          const stWorld = getWorldsForGrade(s.gradeId || '7mo').find((x) => x.id === w.id);
          if (!stWorld) return;
          totalM += stWorld.missions.length;
          solvedM += stWorld.missions.filter((m) => s.missions?.[m.id]?.completed).length;
        });
        const pct = Math.round((solvedM / Math.max(1, totalM)) * 100);
        const subText = this.rosterGradeFilter === 'all'
          ? (w.id === 'ambiente' ? '10 misiones en 1.º, 2.º y 3.º Grado' : '10 misiones por grado')
          : `${w.worldTitle} · ${w.missions.length} misiones`;
        return `
          <div class="area-progress-row">
            <div class="area-progress-meta">
              <strong>${escapeHtml(w.name)}</strong>
              <span class="meta-line">${escapeHtml(subText)}</span>
            </div>
            <div class="progress-bar-wrap" aria-label="${pct}% completado">
              <div class="progress-bar-fill" style="width: ${pct}%; background-color: ${w.accent};"></div>
            </div>
            <div class="area-progress-pct tabular-nums">${pct}% (${solvedM}/${totalM})</div>
          </div>
        `;
      }).join('');

      return `
        <div class="panel-card">
          <h2 class="section-title">Cobertura por Área Curricular (${escapeHtml(gradeLabelFilter)})</h2>
          <div class="area-progress-list">${areaRows}</div>
        </div>
      `;
    }

    if (this.activeTab === 'matriz') {
      const gradeDef = GRADES.find((g) => g.id === this.selectedGrade);
      const gradeActive = Boolean(gradeDef?.active);
      const gradeWorlds = getWorldsForGrade(this.selectedGrade);
      const gradeMissions = gradeActive ? getAllMissionsFlat(this.selectedGrade) : [];
      const filteredMissions = this.selectedArea === 'all'
        ? gradeMissions
        : gradeMissions.filter((m) => m.areaId === this.selectedArea);

      const deletedIds = storage.getDeletedMissionIds();

      return `
        <div class="panel-card">
          <div class="toolbar-row">
            <div class="segmented-control" role="tablist" aria-label="Grado escolar">
              ${GRADES.map((g) => `
                <button type="button" class="seg-btn ${this.selectedGrade === g.id ? 'is-active' : ''}" data-grade-select="${g.id}">
                  ${escapeHtml(g.name)}
                </button>
              `).join('')}
            </div>
            <div class="row-actions">
              <div class="segmented-control" role="tablist" aria-label="Área curricular">
                <button type="button" class="seg-btn ${this.selectedArea === 'all' ? 'is-active' : ''}" data-area-filter="all">Todas</button>
                ${gradeWorlds.map((w) => `
                  <button type="button" class="seg-btn ${this.selectedArea === w.id ? 'is-active' : ''}" data-area-filter="${w.id}">
                    ${escapeHtml(w.name)}
                  </button>
                `).join('')}
              </div>
              <button type="button" class="btn btn-primary" id="btn-add-consigna">+ Nueva consigna</button>
            </div>
          </div>

          ${
            !gradeActive
              ? `<div class="empty-state">
                  <h3>Estructura preparada para ${escapeHtml(gradeDef?.name || '')}</h3>
                  <p>La arquitectura curricular permite incorporar las misiones de este grado reutilizando el motor vóxel 3D y los ejes AP/PCI institucionales.</p>
                </div>`
              : `<div class="table-wrap">
                  <table class="data-table">
                    <thead>
                      <tr>
                        <th>Área</th>
                        <th>Eje / Bloque</th>
                        <th>AP / PCI</th>
                        <th>Misión en ICEICRAFT (${escapeHtml(gradeDef?.name || '')})</th>
                        <th>Consigna</th>
                        <th>Estado en aula</th>
                      </tr>
                    </thead>
                    <tbody>
                      ${filteredMissions.map((m) => {
                        const enabled = storage.getMissionEnabled(m.id);
                        const customized = isMissionOverridden(m.id);
                        const isCustom = Boolean(m._custom || isCustomMission(m.id));
                        const isArmed = this.armedDeleteId === m.id;
                        return `
                          <tr>
                            <td><strong>${escapeHtml(m.areaName)}</strong></td>
                            <td>${escapeHtml(m.eje)}</td>
                            <td class="meta-cell">${escapeHtml(m.ap)} · ${escapeHtml(m.pci)}</td>
                            <td>
                              <div>${escapeHtml(m.title)}</div>
                              <div class="meta-line" style="margin-top:3px;">
                                ${escapeHtml(getActivityTypeLabel(m.challengeType))}
                                ${isCustom ? ` · <span class="status-label status-ok">Personalizada</span>` : (customized ? ` · <span class="status-label status-ok">Editada (${m._source === 'sheets' ? 'Sheets' : 'Local'})</span>` : '')}
                              </div>
                            </td>
                            <td>
                              <div class="row-actions">
                                <button type="button" class="btn btn-sm btn-secondary" data-edit-consigna="${escapeHtml(m.id)}">Editar</button>
                                ${!isCustom && customized ? `<button type="button" class="btn btn-sm btn-ghost" data-reset-consigna="${escapeHtml(m.id)}" data-reset-area="${escapeHtml(m.areaId)}">Restaurar</button>` : ''}
                                <button
                                  type="button"
                                  class="btn btn-sm btn-danger-outline ${isArmed ? 'is-armed' : ''}"
                                  data-delete-consigna="${escapeHtml(m.id)}"
                                  data-delete-area="${escapeHtml(m.areaId)}"
                                  data-delete-title="${escapeHtml(m.title)}"
                                >${isArmed ? 'Confirmar' : 'Eliminar'}</button>
                              </div>
                            </td>
                            <td>
                              <button type="button" class="btn btn-sm ${enabled ? 'btn-primary' : 'btn-secondary'}" data-toggle-mission="${escapeHtml(m.id)}">
                                ${enabled ? 'Habilitada' : 'Bloqueada'}
                              </button>
                            </td>
                          </tr>
                        `;
                      }).join('')}
                    </tbody>
                  </table>
                </div>`
          }

          ${
            deletedIds.length > 0
              ? `<div class="callout-box" style="margin-top:1rem;display:flex;align-items:center;justify-content:space-between;gap:1rem;flex-wrap:wrap;">
                  <span class="muted-note">Hay <strong class="tabular-nums">${deletedIds.length}</strong> consigna(s) curricular(es) base eliminada(s) u oculta(s).</span>
                  <button type="button" class="btn btn-sm btn-secondary" id="btn-restore-deleted">Restaurar consignas base</button>
                </div>`
              : ''
          }
        </div>
      `;
    }

    if (this.activeTab === 'estudiantes') {
      return `
        <div class="split-dashboard">
          <div class="panel-card">
            <h2 class="section-title">Progreso por Estudiante (${escapeHtml(gradeLabelFilter)})</h2>
            <div class="table-wrap">
              <table class="data-table">
                <thead>
                  <tr>
                    <th>Código</th>
                    <th>Alias</th>
                    <th>Grado / Sección</th>
                    <th>XP</th>
                    <th>Misiones</th>
                    <th>Última área</th>
                  </tr>
                </thead>
                <tbody>
                  ${students.map((s) => {
                    const stMissions = getAllMissionsFlat(s.gradeId || '7mo');
                    const done = stMissions.filter((m) => s.missions?.[m.id]?.completed).length;
                    return `
                      <tr>
                        <td class="mono-cell tabular-nums">${escapeHtml(s.code)}</td>
                        <td><strong>${escapeHtml(s.alias)}</strong></td>
                        <td>${escapeHtml(s.section)}</td>
                        <td class="tabular-nums">${s.xp || 0}</td>
                        <td class="tabular-nums">${done}/${stMissions.length}</td>
                        <td>${escapeHtml(s.lastArea || 'matematica')}</td>
                      </tr>
                    `;
                  }).join('')}
                </tbody>
              </table>
            </div>
          </div>

          <div class="panel-card">
            <h2 class="section-title">Alta / Edición de Estudiante</h2>
            <p class="lead-note">Por protección de datos (PCI / ESI), utiliza códigos escolares y alias sin apellidos completos ni correos personales.</p>
            <form id="form-add-student" class="stack-form">
              <label>
                <span>Grado escolar</span>
                <select id="st-grade" class="text-input">
                  <option value="1ro" ${this.rosterGradeFilter === '1ro' ? 'selected' : ''}>1.º Grado</option>
                  <option value="2do" ${this.rosterGradeFilter === '2do' ? 'selected' : ''}>2.º Grado</option>
                  <option value="3ro" ${this.rosterGradeFilter === '3ro' ? 'selected' : ''}>3.º Grado</option>
                  <option value="4to" ${this.rosterGradeFilter === '4to' ? 'selected' : ''}>4.º Grado</option>
                  <option value="5to" ${this.rosterGradeFilter === '5to' ? 'selected' : ''}>5.º Grado</option>
                  <option value="6to" ${this.rosterGradeFilter === '6to' ? 'selected' : ''}>6.º Grado</option>
                  <option value="7mo" ${!['1ro', '2do', '3ro', '4to', '5to', '6to'].includes(this.rosterGradeFilter) ? 'selected' : ''}>7.º Grado</option>
                </select>
              </label>
              <label>
                <span>Código escolar</span>
                <input type="text" id="st-code" class="text-input" placeholder="Ej. EST-1A-03, EST-2A-03 o EST-7A-04" required />
              </label>
              <label>
                <span>Alias / Nombre corto</span>
                <input type="text" id="st-alias" class="text-input" placeholder="Ej. Sofía L." required />
              </label>
              <label>
                <span>Sección</span>
                <input type="text" id="st-section" class="text-input" value="${this.rosterGradeFilter === '1ro' ? '1.º A' : this.rosterGradeFilter === '2do' ? '2.º A' : this.rosterGradeFilter === '3ro' ? '3.º A' : this.rosterGradeFilter === '4to' ? '4.º A' : this.rosterGradeFilter === '5to' ? '5.º A' : this.rosterGradeFilter === '6to' ? '6.º A' : '7.º A'}" required />
              </label>
              <label>
                <span>PIN numérico (4 dígitos)</span>
                <input type="text" id="st-pin" class="text-input tabular-nums" maxlength="6" placeholder="1234" required />
              </label>
              <button type="submit" class="btn btn-primary">Guardar estudiante</button>
            </form>

            <hr class="hairline" />
            <h3 class="section-subtitle">Actualizar PIN de Docente</h3>
            <form id="form-teacher-pin" class="stack-form">
              <label>
                <span>Nuevo PIN docente (mínimo 4 caracteres)</span>
                <input type="password" id="new-teacher-pin" class="text-input" placeholder="Nuevo PIN" required />
              </label>
              <button type="submit" class="btn btn-secondary">Cambiar PIN docente</button>
            </form>
          </div>
        </div>
      `;
    }

    // Tab: Google Sheets (.gs)
    const gasUrl = storage.getGasUrl();
    const consignasSheetId = storage.getConsignasSheetId();
    const shareUrl = gasUrl ? `${window.location.origin}${window.location.pathname}?api=${encodeURIComponent(gasUrl)}` : '';

    return `
      <div class="split-dashboard">
        <div class="panel-card">
          <h2 class="section-title">Conexión con Google Sheets (Google Apps Script)</h2>
          <p class="lead-note">Conecta el repositorio estático de GitHub Pages con tu planilla de Google Sheets usando el archivo <code>gas/Code.gs</code> incluido.</p>
          <form id="form-gas-url" class="stack-form">
            <label>
              <span>URL de la Aplicación Web (/exec)</span>
              <input type="url" id="gas-url-input" class="text-input" value="${escapeHtml(gasUrl)}" placeholder="https://script.google.com/macros/s/.../exec" />
            </label>
            <div class="row-actions">
              <button type="submit" class="btn btn-primary">Guardar URL</button>
              <button type="button" class="btn btn-secondary" id="btn-test-gas">Probar conexión</button>
              <button type="button" class="btn btn-secondary" id="btn-sync-gas">Sincronizar ahora</button>
            </div>
          </form>

          ${
            shareUrl
              ? `<div class="callout-box" style="margin-top: 16px;">
                  <div class="callout-title">Enlace directo para Chromebooks del aula</div>
                  <p class="muted-note">Comparte este enlace por Google Classroom para que cada Chromebook quede conectada automáticamente y cargue tus consignas desde Sheets:</p>
                  <input type="text" readonly class="text-input mono-cell" id="chromebook-share-url" value="${escapeHtml(shareUrl)}" />
                </div>`
              : ''
          }
        </div>

        <div class="panel-card">
          <h2 class="section-title">Guía de despliegue GitHub Pages + Apps Script</h2>
          <ol class="steps-list">
            <li>Crea una hoja de cálculo en Google Drive y abre <strong>Extensiones → Apps Script</strong>.</li>
            <li>Copia el contenido de <code>/gas/Code.gs</code> desde el botón inferior o tu repositorio.</li>
            <li>Haz clic en <strong>Implementar → Nueva implementación → Aplicación web</strong>, ejecuta como <em>Yo</em> y permite acceso a <em>Cualquier usuario</em>.</li>
            <li>Sube la carpeta del proyecto (<code>index.html</code>, <code>css/</code>, <code>js/</code>, <code>gas/</code>) directamente a <strong>GitHub Pages</strong> sin necesidad de compilación.</li>
          </ol>
          <div class="row-actions">
            <button type="button" class="btn btn-secondary" id="btn-download-gs">Descargar Code.gs</button>
          </div>
          <pre class="code-preview">${escapeHtml(GAS_SCRIPT_PREVIEW)}</pre>
        </div>
      </div>

      <div class="panel-card" style="margin-top: 1.25rem;">
        <h2 class="section-title">Banco de Consignas en Google Sheets (por Grado y Área)</h2>
        <p class="lead-note">
          Separa las consignas del código fuente: el script crea automáticamente pestañas por grado y área
          (<code>1ro - Lengua</code>, <code>2do - Matemática</code>, <code>3ro - Ambiente, Cultura y Tecnología</code>, …, <code>7mo - Ética</code>) para que puedas editar títulos, narrativas, pistas, preguntas y respuestas desde Google Sheets o desde el editor visual en <strong>Matriz Curricular</strong>.
        </p>

        <div class="toolbar-row">
          <div class="row-actions">
            <select id="consignas-grade-select" class="text-select" aria-label="Filtrar grado para consignas">
              <option value="all" ${this.consignasGrade === 'all' ? 'selected' : ''}>Todos los grados (1.º a 7.º)</option>
              <option value="1ro" ${this.consignasGrade === '1ro' ? 'selected' : ''}>1.º Grado</option>
              <option value="2do" ${this.consignasGrade === '2do' ? 'selected' : ''}>2.º Grado</option>
              <option value="3ro" ${this.consignasGrade === '3ro' ? 'selected' : ''}>3.º Grado</option>
              <option value="4to" ${this.consignasGrade === '4to' ? 'selected' : ''}>4.º Grado</option>
              <option value="5to" ${this.consignasGrade === '5to' ? 'selected' : ''}>5.º Grado</option>
              <option value="6to" ${this.consignasGrade === '6to' ? 'selected' : ''}>6.º Grado</option>
              <option value="7mo" ${this.consignasGrade === '7mo' ? 'selected' : ''}>7.º Grado</option>
            </select>
            <select id="consignas-area-select" class="text-select" aria-label="Filtrar área para consignas">
              <option value="all" ${this.consignasArea === 'all' ? 'selected' : ''}>Todas las áreas</option>
              <option value="matematica" ${this.consignasArea === 'matematica' ? 'selected' : ''}>Matemática</option>
              <option value="lengua" ${this.consignasArea === 'lengua' ? 'selected' : ''}>Lengua</option>
              <option value="ambiente" ${this.consignasArea === 'ambiente' ? 'selected' : ''}>Ambiente, Cultura y Tecnología (1.º–3.º)</option>
              <option value="naturales" ${this.consignasArea === 'naturales' ? 'selected' : ''}>Ciencias Naturales (4.º–7.º)</option>
              <option value="sociales" ${this.consignasArea === 'sociales' ? 'selected' : ''}>Ciencias Sociales (4.º–7.º)</option>
              <option value="etica" ${this.consignasArea === 'etica' ? 'selected' : ''}>Formación Ética y Ciudadana (4.º–7.º)</option>
            </select>
          </div>
          <div class="row-actions">
            <button type="button" class="btn btn-primary" id="btn-seed-consignas">Poblar pestañas en Sheets</button>
            <button type="button" class="btn btn-secondary" id="btn-pull-consignas">Traer consignas desde Sheets</button>
            <button type="button" class="btn btn-secondary" id="btn-overwrite-consignas">Sobrescribir Sheets con la app</button>
            <button type="button" class="btn btn-secondary" id="btn-export-consignas-csv">Descargar CSV (Grado / Área)</button>
          </div>
        </div>

        <hr class="hairline" />

        <form id="form-consignas-sheet-id" class="row-actions" style="align-items:flex-end;">
          <label style="flex:1;min-width:260px;display:grid;gap:0.35rem;">
            <span>ID de planilla externa exclusiva para Consignas (opcional — déjalo vacío para usar pestañas en la planilla principal)</span>
            <input type="text" id="consignas-sheet-id-input" class="text-input mono-cell" value="${escapeHtml(consignasSheetId)}" placeholder="Ej. 1AbCDeFgHiJkLmNoPqRsTuVwXyZ..." />
          </label>
          <button type="submit" class="btn btn-secondary">Vincular planilla externa</button>
        </form>
      </div>
    `;
  }

  wireEvents() {
    this.container.querySelector('#btn-teacher-back')?.addEventListener('click', () => this.onExit?.());
    this.container.querySelector('#btn-teacher-guide')?.addEventListener('click', () => this.onOpenGuide?.());
    this.container.querySelector('#teacher-brand')?.addEventListener('click', (e) => {
      e.preventDefault();
      this.onExit?.();
    });

    this.container.querySelectorAll('[data-teacher-tab]').forEach((btn) => {
      btn.addEventListener('click', () => {
        this.activeTab = btn.getAttribute('data-teacher-tab');
        this.statusMessage = '';
        this.render();
      });
    });

    this.container.querySelectorAll('[data-roster-grade]').forEach((btn) => {
      btn.addEventListener('click', () => {
        this.rosterGradeFilter = btn.getAttribute('data-roster-grade');
        this.render();
      });
    });

    this.container.querySelector('#btn-export-csv')?.addEventListener('click', () => {
      const csv = storage.exportCsv(this.rosterGradeFilter);
      const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `iceicraft_${this.rosterGradeFilter}_progreso_${new Date().toISOString().slice(0, 10)}.csv`;
      a.click();
      URL.revokeObjectURL(url);
    });

    this.container.querySelectorAll('[data-grade-select]').forEach((btn) => {
      btn.addEventListener('click', () => {
        this.selectedGrade = btn.getAttribute('data-grade-select');
        this.render();
      });
    });

    this.container.querySelectorAll('[data-area-filter]').forEach((btn) => {
      btn.addEventListener('click', () => {
        this.selectedArea = btn.getAttribute('data-area-filter');
        this.render();
      });
    });

    this.container.querySelectorAll('[data-toggle-mission]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const id = btn.getAttribute('data-toggle-mission');
        const current = storage.getMissionEnabled(id);
        storage.setMissionEnabled(id, !current);
        this.statusMessage = `Misión ${!current ? 'habilitada' : 'bloqueada'} para el aula.`;
        this.render();
      });
    });

    this.container.querySelector('#btn-add-consigna')?.addEventListener('click', () => {
      const modalRoot = document.getElementById('modal-root');
      if (!modalRoot) return;
      const defaultArea = this.selectedArea === 'all' ? 'matematica' : this.selectedArea;
      this.armedDeleteId = null;
      openConsignaEditorModal(modalRoot, null, {
        mode: 'create',
        gradeId: this.selectedGrade,
        areaId: defaultArea,
        onSaved: (created, meta) => {
          if (meta?.gradeId) this.selectedGrade = meta.gradeId;
          this.statusMessage = `Nueva consigna "${created.title}" creada y sincronizada.`;
          this.render();
        }
      });
    });

    this.container.querySelectorAll('[data-edit-consigna]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const id = btn.getAttribute('data-edit-consigna');
        const mission = getAllMissionsFlat(this.selectedGrade).find((m) => m.id === id);
        const modalRoot = document.getElementById('modal-root');
        if (!mission || !modalRoot) return;
        this.armedDeleteId = null;
        openConsignaEditorModal(modalRoot, mission, {
          mode: 'edit',
          gradeId: this.selectedGrade,
          onSaved: (patch) => {
            this.statusMessage = `Consigna "${patch.title}" guardada y enviada a Google Sheets.`;
            this.render();
          },
          onDeleted: (deletedMission) => {
            storage.deleteConsigna(deletedMission.id, this.selectedGrade, deletedMission.areaId);
            this.statusMessage = `Consigna "${deletedMission.title}" eliminada.`;
            this.render();
          }
        });
      });
    });

    this.container.querySelectorAll('[data-delete-consigna]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const id = btn.getAttribute('data-delete-consigna');
        const areaId = btn.getAttribute('data-delete-area') || 'matematica';
        const title = btn.getAttribute('data-delete-title') || id;
        if (this.armedDeleteId !== id) {
          this.armedDeleteId = id;
          this.render();
          return;
        }
        this.armedDeleteId = null;
        storage.deleteConsigna(id, this.selectedGrade, areaId);
        this.statusMessage = `Consigna "${title}" eliminada.`;
        this.render();
      });
    });

    this.container.querySelector('#btn-restore-deleted')?.addEventListener('click', () => {
      this.armedDeleteId = null;
      storage.restoreAllDeletedConsignas();
      this.statusMessage = 'Se restauraron todas las consignas base.';
      this.render();
    });

    this.container.querySelectorAll('[data-reset-consigna]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const id = btn.getAttribute('data-reset-consigna');
        const areaId = btn.getAttribute('data-reset-area') || 'matematica';
        this.armedDeleteId = null;
        storage.resetMissionOverride(id, this.selectedGrade, areaId);
        this.statusMessage = 'Consigna restaurada al texto curricular original.';
        this.render();
      });
    });

    this.container.querySelector('#st-grade')?.addEventListener('change', (e) => {
      const sec = this.container.querySelector('#st-section');
      if (!sec) return;
      const defaultSections = { '1ro': '1.º A', '2do': '2.º A', '3ro': '3.º A', '4to': '4.º A', '5to': '5.º A', '6to': '6.º A', '7mo': '7.º A' };
      if (Object.values(defaultSections).includes(sec.value) && defaultSections[e.currentTarget.value]) {
        sec.value = defaultSections[e.currentTarget.value];
      }
    });

    this.container.querySelector('#form-add-student')?.addEventListener('submit', async (e) => {
      e.preventDefault();
      const gradeId = this.container.querySelector('#st-grade')?.value || '7mo';
      const code = this.container.querySelector('#st-code').value;
      const alias = this.container.querySelector('#st-alias').value;
      const section = this.container.querySelector('#st-section').value;
      const pin = this.container.querySelector('#st-pin').value;
      const res = await storage.upsertStudent({ code, alias, section, gradeId, pin });
      this.statusMessage = res.ok ? `Estudiante ${code.toUpperCase()} guardado correctamente.` : res.error;
      this.render();
    });

    this.container.querySelector('#form-teacher-pin')?.addEventListener('submit', async (e) => {
      e.preventDefault();
      const pin = this.container.querySelector('#new-teacher-pin').value;
      const ok = await storage.updateTeacherPin(pin);
      this.statusMessage = ok ? 'PIN docente actualizado.' : 'El PIN debe tener al menos 4 caracteres.';
      this.render();
    });

    this.container.querySelector('#form-gas-url')?.addEventListener('submit', (e) => {
      e.preventDefault();
      const url = this.container.querySelector('#gas-url-input').value;
      storage.setGasUrl(url);
      this.statusMessage = 'URL de Google Apps Script guardada.';
      this.render();
    });

    this.container.querySelector('#btn-test-gas')?.addEventListener('click', async () => {
      const url = this.container.querySelector('#gas-url-input')?.value;
      if (url !== undefined) storage.setGasUrl(url);
      this.statusMessage = 'Probando conexión con Google Apps Script...';
      this.render();
      const res = await storage.testConnection();
      this.statusMessage = res.message;
      this.render();
    });

    this.container.querySelector('#btn-sync-gas')?.addEventListener('click', async () => {
      this.statusMessage = 'Sincronizando datos con Google Sheets...';
      this.render();
      const res = await storage.syncNow();
      this.statusMessage = res.message;
      this.render();
    });

    this.container.querySelector('#consignas-grade-select')?.addEventListener('change', (e) => {
      this.consignasGrade = e.currentTarget.value;
    });

    this.container.querySelector('#consignas-area-select')?.addEventListener('change', (e) => {
      this.consignasArea = e.currentTarget.value;
    });

    this.container.querySelector('#btn-seed-consignas')?.addEventListener('click', async () => {
      this.statusMessage = 'Creando pestañas por grado y área en Google Sheets...';
      this.render();
      const res = await storage.publishConsignasToGas(this.consignasGrade, this.consignasArea, false);
      this.statusMessage = res.message;
      this.render();
    });

    this.container.querySelector('#btn-overwrite-consignas')?.addEventListener('click', async () => {
      this.statusMessage = 'Actualizando pestañas de Google Sheets...';
      this.render();
      const res = await storage.publishConsignasToGas(this.consignasGrade, this.consignasArea, true);
      this.statusMessage = res.message;
      this.render();
    });

    this.container.querySelector('#btn-pull-consignas')?.addEventListener('click', async () => {
      this.statusMessage = 'Leyendo consignas desde Google Sheets...';
      this.render();
      const res = await storage.pullConsignasFromGas(this.consignasGrade, this.consignasArea);
      this.statusMessage = res.message;
      this.render();
    });

    this.container.querySelector('#btn-export-consignas-csv')?.addEventListener('click', () => {
      const csv = storage.exportConsignasCsv(this.consignasGrade, this.consignasArea);
      const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `iceicraft_consignas_${this.consignasGrade}_${this.consignasArea}.csv`;
      a.click();
      URL.revokeObjectURL(url);
    });

    this.container.querySelector('#form-consignas-sheet-id')?.addEventListener('submit', async (e) => {
      e.preventDefault();
      const id = this.container.querySelector('#consignas-sheet-id-input')?.value || '';
      const res = await storage.setConsignasSheetIdRemote(id);
      this.statusMessage = res.message;
      this.render();
    });

    this.container.querySelector('#btn-download-gs')?.addEventListener('click', async () => {
      try {
        const resp = await fetch('./gas/Code.gs');
        const text = await resp.text();
        const blob = new Blob([text], { type: 'text/plain;charset=utf-8' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = 'Code.gs';
        a.click();
        URL.revokeObjectURL(url);
      } catch {
        this.statusMessage = 'El archivo se encuentra en /gas/Code.gs dentro del proyecto.';
        this.render();
      }
    });
  }
}
