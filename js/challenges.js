import { soundEngine } from './audio.js';

function escapeHtml(str) {
  return String(str)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

function getWorldGuide(worldDef) {
  const id = String(worldDef?.id || '').toLowerCase();
  const accent = worldDef?.accent || '#f59e0b';
  const presets = {
    matematica: {
      name: 'Ing. Bruno',
      role: 'Guardián de Escalas',
      accent,
      bgTop: '#1e3a5f',
      bgBottom: '#0f2540',
      skin: '#f2c79d',
      hair: '#4a321f',
      outfit: '#2563eb',
      scarf: '#f59e0b',
      hat: '#d97706',
      hatTrim: '#fde68a',
      gem: '#fbbf24'
    },
    lengua: {
      name: 'Cronista Luna',
      role: 'Narradora del Archivo',
      accent,
      bgTop: '#144d46',
      bgBottom: '#0b2d29',
      skin: '#e7b58a',
      hair: '#3b2434',
      outfit: '#0f766e',
      scarf: '#34d399',
      hat: '#115e59',
      hatTrim: '#a7f3d0',
      gem: '#34d399'
    },
    ambiente: {
      name: 'Guía Mateo',
      role: 'Explorador del Entorno',
      accent,
      bgTop: '#1f4e3d',
      bgBottom: '#102b22',
      skin: '#d99e70',
      hair: '#2f2118',
      outfit: '#15803d',
      scarf: '#fbbf24',
      hat: '#166534',
      hatTrim: '#bbf7d0',
      gem: '#4ade80'
    },
    naturales: {
      name: 'Dra. Iris',
      role: 'Guardiana del Bioma',
      accent,
      bgTop: '#155e4a',
      bgBottom: '#0d362c',
      skin: '#f1c6a0',
      hair: '#5c3119',
      outfit: '#0d9488',
      scarf: '#86efac',
      hat: '#0f766e',
      hatTrim: '#ccfbf1',
      gem: '#2dd4bf'
    },
    sociales: {
      name: 'Cartógrafa Sol',
      role: 'Relatora del Territorio',
      accent,
      bgTop: '#5c3420',
      bgBottom: '#331c11',
      skin: '#dfa67c',
      hair: '#261812',
      outfit: '#b45309',
      scarf: '#fed7aa',
      hat: '#78350f',
      hatTrim: '#fde68a',
      gem: '#fb923c'
    },
    etica: {
      name: 'Mediadora Alma',
      role: 'Voz de la Plaza',
      accent,
      bgTop: '#1f3f66',
      bgBottom: '#11243d',
      skin: '#e4ad82',
      hair: '#3a2217',
      outfit: '#0284c7',
      scarf: '#fde68a',
      hat: '#0369a1',
      hatTrim: '#bae6fd',
      gem: '#38bdf8'
    }
  };
  return presets[id] || {
    name: 'Explorador ICEI',
    role: 'Guía del Mundo',
    accent,
    bgTop: '#1e3a5f',
    bgBottom: '#0f2540',
    skin: '#f2c79d',
    hair: '#4a321f',
    outfit: '#2563eb',
    scarf: accent,
    hat: '#0f172a',
    hatTrim: accent,
    gem: accent
  };
}

function renderVoxelGuideSvg(guide, size = 76) {
  return `
    <svg class="quest-guide-svg" viewBox="0 0 80 80" width="${size}" height="${size}" aria-hidden="true" focusable="false">
      <!-- Backdrop voxel frame -->
      <rect x="2" y="2" width="76" height="76" rx="14" fill="rgba(255,255,255,0.1)" stroke="rgba(255,255,255,0.22)" stroke-width="1.5" />
      <!-- Floating world crystal -->
      <polygon points="65,12 71,20 65,28 59,20" fill="${guide.gem}" stroke="#0f172a" stroke-width="1.5" stroke-linejoin="round" />
      <polygon points="65,12 71,20 65,20" fill="rgba(255,255,255,0.38)" />
      <!-- Shoulders / tunic -->
      <rect x="18" y="52" width="44" height="22" rx="4" fill="${guide.outfit}" stroke="#0f172a" stroke-width="2" />
      <rect x="30" y="52" width="20" height="22" fill="rgba(255,255,255,0.12)" />
      <!-- Scarf -->
      <rect x="22" y="48" width="36" height="8" rx="2" fill="${guide.scarf}" stroke="#0f172a" stroke-width="2" />
      <rect x="44" y="54" width="8" height="14" rx="2" fill="${guide.scarf}" stroke="#0f172a" stroke-width="2" />
      <!-- Blocky Head -->
      <rect x="22" y="18" width="36" height="32" rx="4" fill="${guide.skin}" stroke="#0f172a" stroke-width="2" />
      <!-- Side hair pixels -->
      <rect x="22" y="24" width="5" height="10" fill="${guide.hair}" />
      <rect x="53" y="24" width="5" height="10" fill="${guide.hair}" />
      <!-- Explorer Hat / Cap -->
      <rect x="19" y="11" width="42" height="13" rx="3" fill="${guide.hat}" stroke="#0f172a" stroke-width="2" />
      <rect x="19" y="21" width="46" height="5" rx="2" fill="${guide.hatTrim}" stroke="#0f172a" stroke-width="1.5" />
      <!-- Friendly voxel eyes -->
      <rect x="30" y="31" width="5" height="6" rx="1" fill="#0f172a" />
      <rect x="31" y="32" width="2" height="2" fill="#ffffff" />
      <rect x="45" y="31" width="5" height="6" rx="1" fill="#0f172a" />
      <rect x="46" y="32" width="2" height="2" fill="#ffffff" />
      <!-- Warm cheeks -->
      <rect x="26" y="37" width="4" height="2.5" rx="1" fill="rgba(244,63,94,0.3)" />
      <rect x="50" y="37" width="4" height="2.5" rx="1" fill="rgba(244,63,94,0.3)" />
      <!-- Smile -->
      <path d="M35 41.5 H45 V44 H35 Z" fill="#7c2d12" />
      <rect x="36" y="42" width="8" height="1.2" fill="#ffffff" />
    </svg>
  `;
}

function renderRewardEmblemSvg(accent = '#f59e0b') {
  return `
    <svg class="reward-crystal-svg" viewBox="0 0 96 96" width="88" height="88" aria-hidden="true" focusable="false">
      <circle cx="48" cy="48" r="38" fill="rgba(255,255,255,0.16)" />
      <circle cx="48" cy="48" r="28" fill="rgba(254,243,199,0.28)" />
      <polygon points="48,12 72,30 48,48 24,30" fill="#fef3c7" stroke="#0f172a" stroke-width="2.5" stroke-linejoin="round" />
      <polygon points="24,30 48,48 48,84 24,62" fill="${accent}" stroke="#0f172a" stroke-width="2.5" stroke-linejoin="round" />
      <polygon points="72,30 48,48 48,84 72,62" fill="#ffffff" fill-opacity="0.72" stroke="#0f172a" stroke-width="2.5" stroke-linejoin="round" />
      <polygon points="48,22 60,31 48,40 36,31" fill="rgba(255,255,255,0.75)" />
      <polygon points="18,18 20,23 25,25 20,27 18,32 16,27 11,25 16,23" fill="#fde68a" />
      <polygon points="79,66 81,70 85,72 81,74 79,78 77,74 73,72 77,70" fill="#fef3c7" />
    </svg>
  `;
}

function renderChestIconSvg() {
  return `
    <svg viewBox="0 0 64 64" width="52" height="52" aria-hidden="true" focusable="false">
      <rect x="8" y="20" width="48" height="34" rx="5" fill="#b45309" stroke="#0f172a" stroke-width="2.5" />
      <rect x="8" y="16" width="48" height="16" rx="4" fill="#d97706" stroke="#0f172a" stroke-width="2.5" />
      <rect x="8" y="29" width="48" height="4" fill="#0f172a" />
      <rect x="27" y="26" width="10" height="12" rx="2" fill="#fde68a" stroke="#0f172a" stroke-width="2" />
      <rect x="30.5" y="30" width="3" height="4" rx="1" fill="#0f172a" />
    </svg>
  `;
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
      <div class="modal-dialog modal-sm quest-dialog" style="--quest-accent:#f59e0b;--quest-bg-top:#5c3420;--quest-bg-bottom:#331c11;" role="dialog" aria-modal="true" aria-labelledby="chest-title">
        <div class="quest-header quest-header-compact">
          <div class="quest-chest-head">
            ${renderChestIconSvg()}
            <div>
              <div class="quest-eyebrow">Hallazgo en el mapa</div>
              <h2 id="chest-title" class="quest-title">${escapeHtml(entry.label)}</h2>
            </div>
          </div>
          <button type="button" class="quest-close-btn" data-close-modal="1" aria-label="Cerrar">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M18 6 6 18M6 6l12 12"/></svg>
          </button>
        </div>
        <div class="modal-body quest-body">
          <div class="quest-clue-card">${escapeHtml(entry.clue)}</div>
          <p class="muted-note">El recurso ya está en tu mochila y la pista quedó guardada para el desafío.</p>
        </div>
        <div class="modal-footer quest-footer">
          <button type="button" class="quest-btn-primary" data-close-modal="1">Seguir explorando</button>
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

    const guide = getWorldGuide(worldDef);
    const questStyle = `--quest-accent:${escapeHtml(guide.accent)};--quest-bg-top:${escapeHtml(guide.bgTop)};--quest-bg-bottom:${escapeHtml(guide.bgBottom)};`;
    const toolDef = worldDef.toolCatalog?.[mission.requiredTool];
    const hasTool = !mission.requiredTool || Boolean(state.tools?.[mission.requiredTool]);
    const alreadySolved = Boolean(state.missions?.[mission.id]?.completed);
    const needsBuild = Boolean(mission.requiresVoxelBuild);
    const buildDone = !needsBuild || alreadySolved || (blueprintProgress.filled >= blueprintProgress.total && blueprintProgress.total > 0);
    const totalHints = mission.hints?.length || 0;

    // Gate check: encourage exploration & crafting first!
    if (!hasTool || !buildDone) {
      const missingParts = [];
      if (!hasTool && toolDef) {
        missingParts.push(`<li><strong>Herramienta necesaria:</strong> ${escapeHtml(toolDef.name)} — reúne los recursos en los cofres del mapa y fabrícala en la Mesa de Crafteo.</li>`);
      }
      if (!buildDone) {
        missingParts.push(`<li><strong>Construcción en el mundo 3D:</strong> Coloca los bloques en la guía del puente (<span class="tabular-nums">${blueprintProgress.filled}/${blueprintProgress.total}</span> completados).</li>`);
      }

      this.root.innerHTML = `
        <div class="modal-backdrop" data-close-modal="1"></div>
        <div class="modal-dialog modal-md quest-dialog" style="${questStyle}" role="dialog" aria-modal="true" aria-labelledby="gate-title">
          <div class="quest-header">
            <div class="quest-header-meta">
              <div class="quest-eyebrow">${escapeHtml(worldDef.name)} · ${escapeHtml(mission.eje)}</div>
              <h2 id="gate-title" class="quest-title">${escapeHtml(mission.title)}</h2>
            </div>
            <button type="button" class="quest-close-btn" data-close-modal="1" aria-label="Cerrar">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M18 6 6 18M6 6l12 12"/></svg>
            </button>
          </div>
          <div class="modal-body quest-body">
            <div class="quest-narrator">
              ${renderVoxelGuideSvg(guide, 68)}
              <div class="quest-speech">
                <div class="quest-speech-name">${escapeHtml(guide.name)} · <span>${escapeHtml(guide.role)}</span></div>
                <p class="quest-speech-text">${escapeHtml(mission.narrative)}</p>
              </div>
            </div>
            <div class="callout-box">
              <div class="callout-title">Antes de activar esta baliza</div>
              <ul class="req-list">${missingParts.join('')}</ul>
            </div>
          </div>
          <div class="modal-footer quest-footer">
            ${!hasTool ? `<button type="button" class="btn btn-secondary" id="open-wb-shortcut">Abrir Crafteo</button>` : ''}
            <button type="button" class="quest-btn-primary" data-close-modal="1">Volver al mundo 3D</button>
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
      <div class="modal-dialog modal-xl quest-dialog" style="${questStyle}" role="dialog" aria-modal="true" aria-labelledby="chal-title">
        <div class="quest-header">
          <div class="quest-header-meta">
            <div class="quest-eyebrow">
              ${escapeHtml(worldDef.name)} · ${escapeHtml(mission.eje)} · ${escapeHtml(mission.ap)}${mission.pci ? ` · ${escapeHtml(mission.pci)}` : ''}
            </div>
            <h2 id="chal-title" class="quest-title">${escapeHtml(mission.title)}</h2>
          </div>
          <div class="quest-header-right">
            <span class="quest-xp-reward tabular-nums">+${mission.rewardXp || 100} XP</span>
            <button type="button" class="quest-close-btn" data-close-modal="1" aria-label="Cerrar">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M18 6 6 18M6 6l12 12"/></svg>
            </button>
          </div>
        </div>

        <div class="modal-body quest-body">
          <div class="quest-narrator">
            ${renderVoxelGuideSvg(guide, 74)}
            <div class="quest-speech">
              <div class="quest-speech-name">${escapeHtml(guide.name)} · <span>${escapeHtml(guide.role)}</span></div>
              <p class="quest-speech-text">${escapeHtml(mission.narrative)}</p>
            </div>
          </div>

          ${alreadySolved ? `<div class="status-banner status-ok">Ya activaste esta baliza. Puedes volver a practicar sin límite.</div>` : ''}

          <div id="challenge-reward-panel" class="quest-reward hidden" aria-live="polite"></div>

          <div id="challenge-interactive-area" class="quest-stage">${bodyHtml}</div>

          <div id="challenge-hint-area" class="quest-hints hidden" aria-live="polite"></div>
          <div id="challenge-feedback" class="feedback-area hidden" aria-live="polite"></div>
        </div>

        <div class="modal-footer quest-footer">
          <div class="quest-hint-control">
            <button type="button" class="btn btn-secondary quest-btn-hint" id="btn-show-hint" ${totalHints === 0 ? 'disabled' : ''}>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <path d="M9 18h6M10 22h4M12 2a7 7 0 0 0-4 12.7c.6.5 1 1.2 1 2v.3h6v-.3c0-.8.4-1.5 1-2A7 7 0 0 0 12 2z"></path>
              </svg>
              <span id="hint-btn-label">Pedir pista (${totalHints})</span>
            </button>
            ${totalHints > 0 ? `
              <div class="quest-hint-meter" aria-hidden="true">
                ${Array.from({ length: totalHints }, (_, i) => `<span class="quest-hint-pip" data-hint-pip="${i}"></span>`).join('')}
              </div>
            ` : ''}
          </div>
          <button type="button" class="quest-btn-primary" id="btn-verify-challenge">
            Comprobar respuesta
            <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <polyline points="20 6 9 17 4 12"></polyline>
            </svg>
          </button>
        </div>
      </div>
    `;

    this.root.classList.remove('hidden');
    this.wireChallengeInteractions(mission, worldDef, guide, alreadySolved);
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

  wireChallengeInteractions(mission, worldDef, guide = getWorldGuide(worldDef), alreadySolved = false) {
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

    // Progressive cumulative hints without penalty
    const btnHint = this.root.querySelector('#btn-show-hint');
    const hintLabel = this.root.querySelector('#hint-btn-label');
    const hintBox = this.root.querySelector('#challenge-hint-area');
    const revealNextHint = () => {
      const hints = mission.hints || [];
      if (hints.length === 0 || this.hintLevel >= hints.length) return;
      this.hintLevel++;
      soundEngine.playHint();

      const revealed = hints.slice(0, this.hintLevel);
      hintBox.classList.remove('hidden');
      hintBox.innerHTML = `
        <div class="quest-hints-head">
          <span>Ayudas de ${escapeHtml(guide.name)}</span>
          <span class="tabular-nums">${this.hintLevel} de ${hints.length}</span>
        </div>
        <div class="quest-hints-list">
          ${revealed.map((text, idx) => `
            <div class="quest-hint-step">
              <span class="quest-hint-num tabular-nums">${idx + 1}</span>
              <span class="quest-hint-text">${escapeHtml(text)}</span>
            </div>
          `).join('')}
        </div>
      `;

      this.root.querySelectorAll('[data-hint-pip]').forEach((pip) => {
        const idx = Number(pip.getAttribute('data-hint-pip'));
        pip.classList.toggle('is-lit', idx < this.hintLevel);
      });

      if (btnHint && hintLabel) {
        if (this.hintLevel >= hints.length) {
          btnHint.disabled = true;
          hintLabel.textContent = `Todas las pistas (${hints.length}/${hints.length})`;
        } else {
          hintLabel.textContent = `Siguiente pista (${this.hintLevel}/${hints.length})`;
        }
      }

      hintBox.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      this.callbacks.onHintUsed?.(mission);
    };

    btnHint?.addEventListener('click', revealNextHint);

    // Verify challenge
    const rewardPanel = this.root.querySelector('#challenge-reward-panel');
    const stageEl = this.root.querySelector('#challenge-interactive-area');
    const verifyBtn = this.root.querySelector('#btn-verify-challenge');

    verifyBtn?.addEventListener('click', () => {
      this.attempts++;
      const result = this.evaluateSubmission(mission);
      const fb = this.root.querySelector('#challenge-feedback');
      fb.classList.remove('hidden', 'feedback-ok', 'feedback-warn');

      if (result.ok) {
        soundEngine.playSuccess();
        fb.classList.add('hidden');
        this.callbacks.onMissionSolved?.(mission, {
          attempts: this.attempts,
          hintsUsed: this.hintLevel
        });

        if (rewardPanel) {
          const sparks = Array.from({ length: 10 }, (_, i) => `<span class="reward-spark spark-${i}" aria-hidden="true"></span>`).join('');
          rewardPanel.innerHTML = `
            <div class="reward-burst" aria-hidden="true">${sparks}</div>
            <div class="reward-visual">
              ${renderRewardEmblemSvg(guide.accent)}
            </div>
            <div class="reward-copy">
              <div class="reward-kicker">${alreadySolved ? 'Repaso completado' : 'Baliza activada'}</div>
              <h3 class="reward-title">¡Desafío resuelto!</h3>
              <p class="reward-msg">${escapeHtml(mission.unlockMessage || 'Has desbloqueado un nuevo avance en el mapa.')}</p>
              <div class="reward-stats tabular-nums">
                <span class="reward-xp">+${mission.rewardXp || 100} XP</span>
                <span aria-hidden="true">·</span>
                <span>Intentos: ${this.attempts}</span>
                ${this.hintLevel > 0 ? `<span aria-hidden="true">·</span><span>Pistas usadas: ${this.hintLevel}</span>` : ''}
              </div>
              <div class="reward-actions">
                <button type="button" class="quest-btn-primary" id="btn-finish-mission">Seguir explorando</button>
                <button type="button" class="btn btn-secondary" id="btn-review-activity">Revisar respuestas</button>
              </div>
            </div>
          `;
          rewardPanel.classList.remove('hidden');
          stageEl?.classList.add('is-dimmed');
          verifyBtn.disabled = true;
          rewardPanel.scrollIntoView({ behavior: 'smooth', block: 'center' });
          rewardPanel.querySelector('#btn-finish-mission')?.addEventListener('click', () => this.close());
          rewardPanel.querySelector('#btn-review-activity')?.addEventListener('click', () => {
            stageEl?.classList.remove('is-dimmed');
            rewardPanel.classList.add('is-collapsed-banner');
          });
        }
      } else {
        soundEngine.playError();
        fb.classList.add('feedback-warn');
        const hintsLeft = (mission.hints?.length || 0) - this.hintLevel;
        fb.innerHTML = `
          <div class="quest-retry-row">
            <div>
              <strong>${escapeHtml(guide.name)}:</strong> ¡Casi! ${escapeHtml(result.message)} <span class="quest-retry-note">(Sin penalización)</span>
            </div>
            ${hintsLeft > 0 ? `<button type="button" class="btn btn-secondary btn-sm" id="btn-retry-hint">Ver pista</button>` : ''}
          </div>
        `;
        fb.querySelector('#btn-retry-hint')?.addEventListener('click', revealNextHint);
        fb.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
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
