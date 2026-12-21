import { GRADES, getGradeLabel, getWorldsForGrade, getWorldById } from './curriculum.js';
import { VoxelWorldEngine } from './world3d.js';
import { MenuScene3D } from './menu3d.js';
import { ChallengeManager } from './challenges.js';
import { TeacherPanel } from './teacher.js';
import { UserGuideModal } from './guide.js';
import { storage } from './storage.js';
import { soundEngine } from './audio.js';

function escapeHtml(str) {
  return String(str)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

class IceicraftApp {
  constructor() {
    this.authScreen = document.getElementById('auth-screen');
    this.gameScreen = document.getElementById('game-screen');
    this.teacherScreen = document.getElementById('teacher-screen');
    this.modalRoot = document.getElementById('modal-root');
    this.canvasMount = document.getElementById('three-mount');

    this.session = null;
    this.authGradeId = '1ro';
    this.authWorldId = 'matematica';
    this.activeGradeId = '7mo';
    this.activeWorldId = 'matematica';
    this.engine = null;
    this.menuScene = null;
    this._hudWired = false;
    this._hudToastTimer = null;
    this._hudKeyHintTimer = null;
    this.hudMenuOpen = false;
    this.challenges = new ChallengeManager(this.modalRoot, {
      getState: () => this.getStudentState(),
      onCraftTool: (tool) => this.handleCraftTool(tool),
      onMissionSolved: (mission, meta) => this.handleMissionSolved(mission, meta),
      onHintUsed: () => {}
    });
    this.guide = new UserGuideModal(this.modalRoot);
    this.teacherPanel = new TeacherPanel(
      this.teacherScreen,
      () => {
        storage.logout();
        this.showAuth();
      },
      () => this.guide.open('teacher')
    );

    this.hudCollapsed = false;
    this.topLeftHidden = false;
    this.muted = false;
    this.cameraMode = 'third';
    this.actionMode = 'interact';
    this.buildBlockType = 'stone';

    this.boot();
  }

  async boot() {
    await storage.readyPromise;
    const saved = storage.getCurrentSession();
    if (saved?.role === 'teacher') {
      this.session = saved;
      this.showTeacherPanel();
    } else if (saved?.role === 'student') {
      const st = storage.getStudentByCode(saved.code);
      if (st) {
        this.session = saved;
        this.activeGradeId = st.gradeId || saved.gradeId || '7mo';
        this.activeWorldId = st.lastArea || 'matematica';
        this.showGame();
        return;
      }
      this.showAuth();
    } else {
      this.showAuth();
    }
  }

  getStudentState() {
    if (!this.session || this.session.role !== 'student') {
      return { inventory: {}, tools: {}, missions: {}, xp: 0 };
    }
    return storage.getStudentByCode(this.session.code) || { inventory: {}, tools: {}, missions: {}, xp: 0 };
  }

  showAuth() {
    this.destroyEngine();
    this.challenges.close();
    this.authScreen.classList.remove('hidden');
    this.gameScreen.classList.add('hidden');
    this.teacherScreen.classList.add('hidden');
    this.renderAuth();
  }

  getLogoSvg() {
    return `
      <svg class="menu-logo-svg" viewBox="0 0 64 64" width="54" height="54" aria-hidden="true" focusable="false">
        <defs>
          <linearGradient id="icei-top" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="#86efac" />
            <stop offset="100%" stop-color="#22c55e" />
          </linearGradient>
          <linearGradient id="icei-left" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#fbbf24" />
            <stop offset="100%" stop-color="#d97706" />
          </linearGradient>
          <linearGradient id="icei-right" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#38bdf8" />
            <stop offset="100%" stop-color="#0284c7" />
          </linearGradient>
        </defs>
        <polygon points="32,4 58,18 32,32 6,18" fill="url(#icei-top)" stroke="#0f172a" stroke-width="2" stroke-linejoin="round" />
        <polygon points="6,18 32,32 32,59 6,45" fill="url(#icei-left)" stroke="#0f172a" stroke-width="2" stroke-linejoin="round" />
        <polygon points="58,18 32,32 32,59 58,45" fill="url(#icei-right)" stroke="#0f172a" stroke-width="2" stroke-linejoin="round" />
        <polygon points="32,10 46,18 32,26 18,18" fill="rgba(255,255,255,0.28)" />
        <polygon points="15,30 23,34.5 23,44 15,39.5" fill="rgba(255,255,255,0.24)" />
        <polygon points="41,34.5 49,30 49,39.5 41,44" fill="rgba(255,255,255,0.22)" />
      </svg>
    `;
  }

  renderAuth() {
    if (!this.authScreen.querySelector('.menu-viewport')) {
      this.authScreen.innerHTML = `
        <div class="menu-viewport" id="menu-viewport">
          <div class="menu-3d-fallback" aria-hidden="true"></div>
          <div id="menu-3d-mount" class="menu-3d-bg" aria-hidden="true"></div>
          <div class="menu-scrim" aria-hidden="true"></div>
          <div id="menu-ui-overlay" class="menu-overlay"></div>
        </div>
      `;

      const mountEl = this.authScreen.querySelector('#menu-3d-mount');
      if (mountEl) {
        try {
          this.menuScene = new MenuScene3D(mountEl, {
            onContextLost: () => {
              this.authScreen.querySelector('#menu-viewport')?.classList.add('is-fallback');
            }
          });
          this.menuScene.start();
        } catch {
          this.authScreen.querySelector('#menu-viewport')?.classList.add('is-fallback');
        }
      }
    }

    this.updateMenuOverlay();
    this.syncMenuBiome();
  }

  syncMenuBiome() {
    const worlds = getWorldsForGrade(this.authGradeId);
    const activeWorld = worlds.find((w) => w.id === this.authWorldId) || worlds[0];
    if (!activeWorld) return;
    this.authWorldId = activeWorld.id;
    if (this.menuScene && activeWorld.biome) {
      this.menuScene.setBiomePalette({
        skyColor: activeWorld.biome.skyColor,
        groundTop: activeWorld.biome.groundTop,
        water: activeWorld.biome.water,
        accent: activeWorld.accent
      });
    }
  }

  updateMenuOverlay() {
    const overlay = this.authScreen.querySelector('#menu-ui-overlay');
    if (!overlay) return;

    const activeGrades = GRADES.filter((g) => g.active);
    const activeGradeObj = activeGrades.find((g) => g.id === this.authGradeId) || activeGrades[0];
    const worldsForGrade = getWorldsForGrade(this.authGradeId);
    if (!worldsForGrade.some((w) => w.id === this.authWorldId) && worldsForGrade[0]) {
      this.authWorldId = worldsForGrade[0].id;
    }
    const activeWorld = worldsForGrade.find((w) => w.id === this.authWorldId) || worldsForGrade[0];
    const totalGradeChallenges = worldsForGrade.reduce((sum, w) => sum + w.missions.length, 0);
    const hasSheets = Boolean(storage.getGasUrl());

    overlay.innerHTML = `
      <header class="menu-topbar">
        <div class="menu-topbar-spacer" aria-hidden="true"></div>
        <div class="menu-topbar-actions">
          <button type="button" class="menu-btn-ghost-light" id="btn-menu-guide">Instructivo</button>
          <button type="button" class="menu-btn-teacher" id="btn-menu-teacher">Panel Docente</button>
        </div>
      </header>

      <main class="menu-hero">
        <div class="menu-logo-lockup">
          ${this.getLogoSvg()}
          <span class="menu-wordmark">ICEICRAFT</span>
        </div>

        <h1 class="menu-title">Un mundo en bloques listo para explorar.</h1>
        <p class="menu-lead">
          Elige tu grado, recorre biomas curriculares y guarda tu aventura mientras resuelves desafíos.
        </p>

        <div class="menu-grade-block">
          <div class="menu-grade-label">Elige tu grado</div>
          <div class="menu-grade-picker" role="group" aria-label="Seleccionar grado">
            ${activeGrades.map((g) => `
              <button
                type="button"
                class="menu-grade-btn ${this.authGradeId === g.id ? 'is-active' : ''}"
                data-auth-grade="${escapeHtml(g.id)}"
                aria-pressed="${this.authGradeId === g.id ? 'true' : 'false'}"
                aria-label="${escapeHtml(g.name)}"
              >
                ${escapeHtml(g.name.replace(' Grado', ''))}
              </button>
            `).join('')}
          </div>
          <div class="menu-grade-meta tabular-nums">
            ${escapeHtml(activeGradeObj.name)} · ${escapeHtml(activeGradeObj.cycle)} · ${totalGradeChallenges} desafíos
          </div>
        </div>

        <div class="menu-cta-row">
          <button type="button" class="menu-btn-start" id="btn-start-adventure">
            Comenzar aventura
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <path d="M5 12h14"></path>
              <path d="m12 5 7 7-7 7"></path>
            </svg>
          </button>
          <button type="button" class="menu-btn-ghost-light" id="btn-new-adventure">Nueva partida</button>
        </div>
      </main>

      <footer class="menu-bottom-bar">
        <div class="menu-worlds-bar" role="group" aria-label="Previsualizar mundo">
          ${worldsForGrade.map((w) => `
            <button
              type="button"
              class="menu-world-chip ${this.authWorldId === w.id ? 'is-active' : ''}"
              data-preview-world="${escapeHtml(w.id)}"
              aria-pressed="${this.authWorldId === w.id ? 'true' : 'false'}"
            >
              <span class="menu-world-dot" style="background-color: ${escapeHtml(w.accent)};"></span>
              <span>${escapeHtml(w.name)}</span>
            </button>
          `).join('')}
        </div>
        <div class="menu-save-note" title="${activeWorld ? escapeHtml(activeWorld.worldTitle) : ''}">
          ${hasSheets ? 'Guardado en Google Sheets' : 'Guardado local'}
        </div>
      </footer>
    `;

    overlay.querySelector('#btn-menu-guide')?.addEventListener('click', () => {
      this.guide.open('student');
    });

    overlay.querySelector('#btn-menu-teacher')?.addEventListener('click', () => {
      this.openTeacherLoginModal();
    });

    overlay.querySelector('#btn-start-adventure')?.addEventListener('click', () => {
      this.openStudentLoginModal('code');
    });

    overlay.querySelector('#btn-new-adventure')?.addEventListener('click', () => {
      this.openStudentLoginModal('new');
    });

    overlay.querySelectorAll('[data-auth-grade]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const nextGrade = btn.getAttribute('data-auth-grade');
        if (!nextGrade || nextGrade === this.authGradeId) return;
        this.authGradeId = nextGrade;
        const nextWorlds = getWorldsForGrade(this.authGradeId);
        if (!nextWorlds.some((w) => w.id === this.authWorldId) && nextWorlds[0]) {
          this.authWorldId = nextWorlds[0].id;
        }
        this.updateMenuOverlay();
        this.syncMenuBiome();
      });
    });

    overlay.querySelectorAll('[data-preview-world]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const wid = btn.getAttribute('data-preview-world');
        if (!wid) return;
        this.authWorldId = wid;
        overlay.querySelectorAll('[data-preview-world]').forEach((el) => {
          const active = el.getAttribute('data-preview-world') === wid;
          el.classList.toggle('is-active', active);
          el.setAttribute('aria-pressed', active ? 'true' : 'false');
        });
        this.syncMenuBiome();
      });
    });
  }

  suggestNewStudentCode(gradeId) {
    const num = String(gradeId || '1ro').replace(/\D/g, '') || '1';
    const existing = storage.getStudents().filter((s) => (s.gradeId || '7mo') === gradeId).length;
    return `EST-${num}A-${String(existing + 1).padStart(2, '0')}`;
  }

  openStudentLoginModal(initialTab = 'code', errorMsg = '') {
    const activeGrades = GRADES.filter((g) => g.active);
    const activeGradeObj = activeGrades.find((g) => g.id === this.authGradeId) || activeGrades[0];
    const worlds = getWorldsForGrade(this.authGradeId);
    const activeWorld = worlds.find((w) => w.id === this.authWorldId) || worlds[0];
    const allStudents = storage.getStudents();
    const gradeStudents = allStudents.filter((s) => (s.gradeId || '7mo') === this.authGradeId);
    const rosterStudents = gradeStudents.length > 0 ? gradeStudents : allStudents;
    const hasSheets = Boolean(storage.getGasUrl());
    const suggestedCode = this.suggestNewStudentCode(this.authGradeId);
    const defaultSec = `${activeGradeObj.name.replace(' Grado', '')} A`;

    this.modalRoot.innerHTML = `
      <div class="modal-backdrop" data-close-modal="1"></div>
      <div class="modal-dialog modal-sm menu-login-dialog" role="dialog" aria-modal="true" aria-labelledby="student-login-title">
        <div class="modal-header">
          <div>
            <div class="meta-line">${escapeHtml(activeGradeObj.name)} · ${escapeHtml(activeWorld?.name || 'Matemática')}</div>
            <h2 id="student-login-title" class="modal-title">${initialTab === 'new' ? 'Crear nueva partida' : 'Ingresar a tu partida'}</h2>
          </div>
          <button type="button" class="btn btn-ghost" data-close-modal="1">Cerrar</button>
        </div>

        <div class="modal-body">
          <div class="segmented-control full-width" role="tablist">
            <button type="button" class="seg-btn ${initialTab === 'code' ? 'is-active' : ''}" data-login-tab="code">Tengo código</button>
            <button type="button" class="seg-btn ${initialTab === 'new' ? 'is-active' : ''}" data-login-tab="new">Nueva partida</button>
          </div>

          ${errorMsg ? `<div class="feedback-warn" role="alert">${escapeHtml(errorMsg)}</div>` : ''}

          ${
            initialTab === 'code'
              ? `
                <form id="form-modal-student-login" class="stack-form">
                  ${rosterStudents.length > 0 ? `
                    <div class="quick-roster">
                      <div class="meta-line">Acceso rápido · ${escapeHtml(activeGradeObj.name)}:</div>
                      <div class="roster-grid">
                        ${rosterStudents.slice(0, 4).map((s) => `
                          <button type="button" class="roster-btn" data-pick-student="${escapeHtml(s.code)}" data-pick-pin="${escapeHtml(s.pinPlainHint || '1234')}">
                            <strong>${escapeHtml(s.alias)}</strong>
                            <span class="mono-cell tabular-nums">${escapeHtml(s.code)}</span>
                          </button>
                        `).join('')}
                      </div>
                    </div>
                  ` : ''}

                  <div class="login-pair-row">
                    <label>
                      <span>Código escolar</span>
                      <input type="text" id="modal-st-code" class="text-input mono-cell" placeholder="Ej. EST-1A-01" value="${escapeHtml(rosterStudents[0]?.code || 'EST-1A-01')}" required />
                    </label>
                    <label>
                      <span>PIN (4 dígitos)</span>
                      <input type="password" id="modal-st-pin" class="text-input tabular-nums" placeholder="1234" value="${escapeHtml(rosterStudents[0]?.pinPlainHint || '1234')}" required />
                    </label>
                  </div>

                  <button type="submit" class="btn btn-primary btn-lg" id="btn-submit-student-login">Entrar al mundo</button>
                  <button type="button" class="btn btn-secondary btn-lg" id="btn-modal-demo">Explorar en modo demo</button>
                </form>
              `
              : `
                <form id="form-modal-new-student" class="stack-form">
                  <label>
                    <span>Nombre corto o apodo</span>
                    <input type="text" id="new-st-alias" class="text-input" placeholder="Ej. Valentina M." maxlength="36" required />
                  </label>

                  <div class="login-pair-row">
                    <label>
                      <span>Código escolar</span>
                      <input type="text" id="new-st-code" class="text-input mono-cell" value="${escapeHtml(suggestedCode)}" maxlength="20" required />
                    </label>
                    <label>
                      <span>Sección</span>
                      <input type="text" id="new-st-section" class="text-input" value="${escapeHtml(defaultSec)}" maxlength="12" required />
                    </label>
                  </div>

                  <div class="login-pair-row">
                    <label>
                      <span>Grado</span>
                      <select id="new-st-grade" class="text-select">
                        ${activeGrades.map((g) => `<option value="${escapeHtml(g.id)}" ${g.id === this.authGradeId ? 'selected' : ''}>${escapeHtml(g.name)}</option>`).join('')}
                      </select>
                    </label>
                    <label>
                      <span>PIN (4+ dígitos)</span>
                      <input type="password" id="new-st-pin" class="text-input tabular-nums" placeholder="Ej. 1234" minlength="4" required />
                    </label>
                  </div>

                  <button type="submit" class="btn btn-primary btn-lg" id="btn-submit-new-student">Crear y comenzar aventura</button>
                </form>
              `
          }

          <p class="muted-note menu-modal-sync-note">
            ${hasSheets
              ? 'Tu avance se sincroniza automáticamente con Google Sheets.'
              : 'Modo local activo: tu avance se guarda en este dispositivo.'}
          </p>
        </div>
      </div>
    `;

    this.modalRoot.classList.remove('hidden');

    this.modalRoot.querySelectorAll('[data-close-modal]').forEach((el) => {
      el.addEventListener('click', () => this.challenges.close());
    });

    this.modalRoot.querySelectorAll('[data-login-tab]').forEach((btn) => {
      btn.addEventListener('click', () => {
        this.openStudentLoginModal(btn.getAttribute('data-login-tab'));
      });
    });

    this.modalRoot.querySelectorAll('[data-pick-student]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const codeInput = this.modalRoot.querySelector('#modal-st-code');
        const pinInput = this.modalRoot.querySelector('#modal-st-pin');
        if (codeInput) codeInput.value = btn.getAttribute('data-pick-student') || '';
        if (pinInput) pinInput.value = btn.getAttribute('data-pick-pin') || '1234';
      });
    });

    this.modalRoot.querySelector('#btn-modal-demo')?.addEventListener('click', async () => {
      const res = await storage.loginDemoStudent(this.authGradeId);
      if (res.ok) {
        this.challenges.close();
        this.session = res.session;
        this.activeGradeId = res.student.gradeId || this.authGradeId;
        this.activeWorldId = this.authWorldId || 'matematica';
        this.showGame();
        this.showHudNotice('Modo demo activo.');
      }
    });

    this.modalRoot.querySelector('#form-modal-student-login')?.addEventListener('submit', async (e) => {
      e.preventDefault();
      const submitBtn = this.modalRoot.querySelector('#btn-submit-student-login');
      const code = this.modalRoot.querySelector('#modal-st-code')?.value || '';
      const pin = this.modalRoot.querySelector('#modal-st-pin')?.value || '';
      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.textContent = 'Ingresando...';
      }
      const res = await storage.loginStudent(code, pin);
      if (!res.ok) {
        this.openStudentLoginModal('code', res.error);
        return;
      }
      this.challenges.close();
      this.session = res.session;
      this.activeGradeId = res.student.gradeId || this.authGradeId;
      this.activeWorldId = this.authWorldId || res.student.lastArea || 'matematica';
      this.showGame();
      if (res.syncedFromSheets) {
        this.showHudNotice('Partida recuperada desde Google Sheets.');
      }
    });

    this.modalRoot.querySelector('#form-modal-new-student')?.addEventListener('submit', async (e) => {
      e.preventDefault();
      const submitBtn = this.modalRoot.querySelector('#btn-submit-new-student');
      const alias = this.modalRoot.querySelector('#new-st-alias')?.value || '';
      const code = this.modalRoot.querySelector('#new-st-code')?.value || '';
      const section = this.modalRoot.querySelector('#new-st-section')?.value || defaultSec;
      const gradeId = this.modalRoot.querySelector('#new-st-grade')?.value || this.authGradeId;
      const pin = this.modalRoot.querySelector('#new-st-pin')?.value || '';
      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.textContent = 'Creando partida...';
      }
      const res = await storage.registerStudentAndLogin({ code, alias, section, gradeId, pin });
      if (!res.ok) {
        this.openStudentLoginModal('new', res.error);
        return;
      }
      this.challenges.close();
      this.session = res.session;
      this.authGradeId = gradeId;
      this.activeGradeId = gradeId;
      this.activeWorldId = this.authWorldId || 'matematica';
      this.showGame();
      this.showHudNotice(
        storage.getGasUrl()
          ? 'Partida creada y sincronizada con Google Sheets.'
          : 'Partida creada en este dispositivo.'
      );
    });

    setTimeout(() => {
      const target = initialTab === 'new'
        ? this.modalRoot.querySelector('#new-st-alias')
        : this.modalRoot.querySelector('#modal-st-code');
      target?.focus();
    }, 0);
  }

  openTeacherLoginModal(errorMsg = '') {
    this.modalRoot.innerHTML = `
      <div class="modal-backdrop" data-close-modal="1"></div>
      <div class="modal-dialog modal-sm" role="dialog" aria-modal="true" aria-labelledby="teacher-login-title">
        <div class="modal-header">
          <div>
            <div class="meta-line">Acceso administrativo</div>
            <h2 id="teacher-login-title" class="modal-title">Panel Docente</h2>
          </div>
          <button type="button" class="btn btn-ghost" data-close-modal="1">Cerrar</button>
        </div>
        <div class="modal-body">
          ${errorMsg ? `<div class="feedback-warn" role="alert">${escapeHtml(errorMsg)}</div>` : ''}
          <form id="form-modal-teacher-login" class="stack-form">
            <p class="lead-note">Revisa el avance por grado, edita consignas y administra la conexión con Google Sheets.</p>
            <label>
              <span>PIN de Docente</span>
              <input type="password" id="modal-tc-pin" class="text-input tabular-nums" placeholder="Ingresa el PIN docente" required />
            </label>
            <button type="submit" class="btn btn-primary btn-lg" id="btn-submit-teacher-login">Abrir Panel Docente</button>
            <p class="muted-note">PIN inicial de demostración: <code class="tabular-nums">2026</code></p>
          </form>
        </div>
      </div>
    `;

    this.modalRoot.classList.remove('hidden');

    this.modalRoot.querySelectorAll('[data-close-modal]').forEach((el) => {
      el.addEventListener('click', () => this.challenges.close());
    });

    this.modalRoot.querySelector('#form-modal-teacher-login')?.addEventListener('submit', async (e) => {
      e.preventDefault();
      const submitBtn = this.modalRoot.querySelector('#btn-submit-teacher-login');
      const pin = this.modalRoot.querySelector('#modal-tc-pin')?.value || '';
      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.textContent = 'Verificando...';
      }
      const res = await storage.loginTeacher(pin);
      if (!res.ok) {
        this.openTeacherLoginModal(res.error);
        return;
      }
      this.challenges.close();
      this.session = res.session;
      this.showTeacherPanel();
    });

    setTimeout(() => this.modalRoot.querySelector('#modal-tc-pin')?.focus(), 0);
  }

  showTeacherPanel() {
    this.destroyMenuScene();
    this.destroyEngine();
    this.authScreen.classList.add('hidden');
    this.gameScreen.classList.add('hidden');
    this.teacherScreen.classList.remove('hidden');
    this.teacherPanel.render();
  }

  showGame() {
    this.destroyMenuScene();
    this.authScreen.classList.add('hidden');
    this.teacherScreen.classList.add('hidden');
    this.gameScreen.classList.remove('hidden');

    if (!this.engine) {
      this.engine = new VoxelWorldEngine(this.canvasMount, {
        onChestInteract: (entry) => this.handleChestInteract(entry),
        onWorkbenchInteract: () => this.handleWorkbenchInteract(),
        onBeaconInteract: (mission) => this.handleBeaconInteract(mission),
        onNearestChange: (nearest) => this.updatePromptBanner(nearest),
        onBlueprintUpdate: () => {
          this.syncEngineProgress();
          this.updateHud();
        },
        onBlockMined: () => {
          storage.recordPickup(this.session.code, 'bloque_terreno', 1);
          this.updateHud();
        },
        onBlockPlaced: () => this.updateHud(),
        onContextLost: () => {
          const banner = document.getElementById('hud-prompt');
          if (banner) {
            banner.textContent = 'Contexto WebGL pausado. Recarga la pestaña si la pantalla queda en blanco.';
            banner.classList.remove('hidden');
          }
        }
      });
      this.engine.start();
    }

    this.wireGameHud();
    this.applyTopLeftVisibility();
    this.loadActiveWorld();
  }

  loadActiveWorld() {
    const worldDef = getWorldById(this.activeWorldId, this.activeGradeId);
    this.activeWorldId = worldDef.id;
    const st = this.getStudentState();
    this.syncGradeAndWorldSelectors();
    this.engine.loadWorld(worldDef, {
      missions: st.missions || {},
      tools: st.tools || {},
      inventory: st.inventory || {},
      missionEnabledFn: (id) => storage.getMissionEnabled(id)
    });
    this.engine.setActionMode(this.actionMode, this.buildBlockType);
    this.engine.setCameraMode(this.cameraMode);
    this.updateHud();
    this.flashKeyHint();
  }

  syncEngineProgress() {
    if (!this.engine) return;
    const st = this.getStudentState();
    this.engine.syncProgress({
      missions: st.missions || {},
      tools: st.tools || {},
      inventory: st.inventory || {},
      missionEnabledFn: (id) => storage.getMissionEnabled(id)
    });
  }

  syncGradeAndWorldSelectors() {
    const gradeSelect = document.getElementById('hud-grade-select');
    if (gradeSelect) {
      const activeGrades = GRADES.filter((g) => g.active);
      if (gradeSelect.options.length !== activeGrades.length) {
        gradeSelect.innerHTML = activeGrades
          .map((g) => `<option value="${g.id}">${escapeHtml(g.name.replace(' Grado', ''))}</option>`)
          .join('');
      }
      gradeSelect.value = this.activeGradeId;
    }

    const worldSelect = document.getElementById('hud-world-select');
    if (worldSelect) {
      const worlds = getWorldsForGrade(this.activeGradeId);
      worldSelect.innerHTML = worlds
        .map((w) => `<option value="${w.id}">${escapeHtml(w.name)}</option>`)
        .join('');
      worldSelect.value = this.activeWorldId;
    }
  }

  handleChestInteract(entry) {
    if (!entry.collectedAlreadyRecorded) {
      entry.collectedAlreadyRecorded = true;
      storage.recordPickup(this.session.code, entry.itemId, 1);
      this.syncEngineProgress();
      this.updateHud();
    }
    this.challenges.openChestNote(entry);
  }

  handleWorkbenchInteract() {
    const worldDef = getWorldById(this.activeWorldId, this.activeGradeId);
    this.challenges.openWorkbench(worldDef, this.getStudentState());
  }

  handleBeaconInteract(mission) {
    if (!storage.getMissionEnabled(mission.id)) {
      this.modalRoot.innerHTML = `
        <div class="modal-backdrop" data-close-modal="1"></div>
        <div class="modal-dialog modal-sm" role="dialog" aria-modal="true">
          <div class="modal-header">
            <h2 class="modal-title">${escapeHtml(mission.title)}</h2>
            <button type="button" class="btn btn-ghost" data-close-modal="1">Cerrar</button>
          </div>
          <div class="modal-body">
            <p class="lead-note">Esta misión fue bloqueada temporalmente por tu docente desde el Panel de Control.</p>
          </div>
        </div>
      `;
      this.modalRoot.classList.remove('hidden');
      this.modalRoot.querySelectorAll('[data-close-modal]').forEach((el) => {
        el.addEventListener('click', () => this.challenges.close());
      });
      return;
    }

    const worldDef = getWorldById(this.activeWorldId, this.activeGradeId);
    const bp = this.engine.getBlueprintProgress();
    this.challenges.openMission(mission, worldDef, this.getStudentState(), bp);
  }

  handleCraftTool(tool) {
    storage.recordCraft(this.session.code, tool);
    this.syncEngineProgress();
    this.updateHud();
  }

  handleMissionSolved(mission, meta) {
    storage.recordMissionSolved(this.session.code, mission, meta);
    this.engine?.markBeaconSolved(mission.id);
    this.syncEngineProgress();
    this.updateHud();
  }

  updatePromptBanner(nearest) {
    const el = document.getElementById('hud-prompt');
    const hint = document.getElementById('hud-key-hint');
    if (!el) return;
    if (!nearest) {
      el.classList.add('hidden');
      return;
    }
    hint?.classList.add('is-faded');
    el.classList.remove('hidden');
    const stateClass = nearest.status === 'solved' || nearest.status === 'collected'
      ? 'is-solved'
      : nearest.status === 'locked'
        ? 'is-locked'
        : nearest.kind === 'workbench'
          ? 'is-workbench'
          : '';
    el.innerHTML = `<button type="button" class="prompt-action-btn ${stateClass}" id="btn-hud-interact">Pulsa <strong>[E]</strong> o toca aquí · ${escapeHtml(nearest.label)}</button>`;
    document.getElementById('btn-hud-interact')?.addEventListener('click', () => {
      this.engine?.interactNearest();
    });
  }

  updateHud() {
    const worldDef = getWorldById(this.activeWorldId, this.activeGradeId);
    const st = this.getStudentState();
    const solvedCount = worldDef.missions.filter((m) => st.missions?.[m.id]?.completed).length;
    const nextMission = worldDef.missions.find((m) => !st.missions?.[m.id]?.completed) || worldDef.missions[0];
    const bp = this.engine?.getBlueprintProgress() || { filled: 0, total: 0 };
    const gradeName = getGradeLabel(this.activeGradeId);

    const studentLabel = document.getElementById('hud-student-meta');
    if (studentLabel) {
      studentLabel.textContent = `${st.xp || 0} XP`;
    }

    const menuStudent = document.getElementById('hud-menu-student');
    if (menuStudent && this.session) {
      menuStudent.textContent = `${this.session.alias} · ${this.session.section} · ${gradeName}`;
    }

    const gradeSelect = document.getElementById('hud-grade-select');
    if (gradeSelect) gradeSelect.value = this.activeGradeId;

    const worldSelect = document.getElementById('hud-world-select');
    if (worldSelect) {
      worldSelect.value = this.activeWorldId;
    }

    const missionInfo = document.getElementById('hud-mission-summary');
    if (missionInfo && nextMission) {
      const extraBuild = nextMission.requiresVoxelBuild && bp.total > 0 ? ` · ${bp.filled}/${bp.total}` : '';
      missionInfo.textContent = `${solvedCount}/${worldDef.missions.length} · ${nextMission.title}${extraBuild}`;
      missionInfo.title = `${nextMission.eje} · Ver misiones del mundo`;
    }

    // Update mode buttons
    document.querySelectorAll('[data-action-mode]').forEach((btn) => {
      btn.classList.toggle('is-active', btn.getAttribute('data-action-mode') === this.actionMode);
    });
    const buildWrap = document.getElementById('build-block-picker');
    if (buildWrap) {
      buildWrap.classList.toggle('hidden', this.actionMode !== 'build');
    }
  }

  toggleHudMenu(forceState) {
    this.hudMenuOpen = typeof forceState === 'boolean' ? forceState : !this.hudMenuOpen;
    const popover = document.getElementById('hud-menu-popover');
    const trigger = document.getElementById('btn-hud-menu');
    popover?.classList.toggle('hidden', !this.hudMenuOpen);
    trigger?.setAttribute('aria-expanded', String(this.hudMenuOpen));
  }

  flashKeyHint() {
    const el = document.getElementById('hud-key-hint');
    if (!el) return;
    el.classList.remove('is-faded');
    clearTimeout(this._hudKeyHintTimer);
    this._hudKeyHintTimer = window.setTimeout(() => {
      el.classList.add('is-faded');
    }, 5200);
  }

  wireGameHud() {
    if (this._hudWired) return;
    this._hudWired = true;

    const gradeSelect = document.getElementById('hud-grade-select');
    if (gradeSelect) {
      gradeSelect.addEventListener('change', () => {
        this.activeGradeId = gradeSelect.value;
        this.loadActiveWorld();
      });
    }

    const worldSelect = document.getElementById('hud-world-select');
    if (worldSelect) {
      worldSelect.addEventListener('change', () => {
        this.activeWorldId = worldSelect.value;
        this.loadActiveWorld();
      });
    }

    document.getElementById('hud-mission-summary')?.addEventListener('click', () => this.openWorldMissionMap());
    document.getElementById('btn-open-workbench')?.addEventListener('click', () => {
      this.toggleHudMenu(false);
      this.handleWorkbenchInteract();
    });
    document.getElementById('btn-open-missions')?.addEventListener('click', () => {
      this.toggleHudMenu(false);
      this.openWorldMissionMap();
    });
    document.getElementById('btn-hud-menu')?.addEventListener('click', (e) => {
      e.stopPropagation();
      this.toggleHudMenu();
    });
    document.addEventListener('click', (e) => {
      if (!this.hudMenuOpen) return;
      if (!e.target.closest?.('.hud-menu-wrap')) {
        this.toggleHudMenu(false);
      }
    });
    document.getElementById('btn-save-game')?.addEventListener('click', async (e) => {
      const btn = e.currentTarget;
      if (!this.session?.code) return;
      btn.disabled = true;
      btn.textContent = 'Guardando...';
      const res = await storage.saveStudentGameNow(this.session.code);
      btn.disabled = false;
      btn.textContent = 'Guardar partida';
      this.toggleHudMenu(false);
      this.showHudNotice(res.message, !res.ok);
    });
    document.getElementById('btn-open-guide')?.addEventListener('click', () => {
      this.toggleHudMenu(false);
      this.guide.open('student');
    });
    document.getElementById('btn-logout-student')?.addEventListener('click', () => {
      this.toggleHudMenu(false);
      storage.logout();
      this.showAuth();
    });

    document.querySelectorAll('[data-action-mode]').forEach((btn) => {
      btn.addEventListener('click', () => {
        this.actionMode = btn.getAttribute('data-action-mode');
        this.engine?.setActionMode(this.actionMode, this.buildBlockType);
        this.updateHud();
      });
    });

    document.querySelectorAll('[data-build-type]').forEach((btn) => {
      btn.addEventListener('click', () => {
        this.buildBlockType = btn.getAttribute('data-build-type');
        document.querySelectorAll('[data-build-type]').forEach((b) => b.classList.remove('is-active'));
        btn.classList.add('is-active');
        this.engine?.setActionMode('build', this.buildBlockType);
      });
    });

    document.getElementById('btn-toggle-cam')?.addEventListener('click', (e) => {
      this.cameraMode = this.cameraMode === 'third' ? 'first' : 'third';
      this.engine?.setCameraMode(this.cameraMode);
      e.currentTarget.textContent = this.cameraMode === 'third' ? 'Vista 3ª P.' : 'Vista 1ª P.';
    });

    document.getElementById('btn-toggle-quality')?.addEventListener('click', (e) => {
      const next = this.engine.qualityMode === 'performance' ? 'balanced' : 'performance';
      this.engine.setQualityMode(next);
      e.currentTarget.textContent = next === 'performance' ? 'Modo Chromebook' : 'Calidad Alta';
    });

    document.getElementById('btn-toggle-audio')?.addEventListener('click', (e) => {
      this.muted = !this.muted;
      soundEngine.setMuted(this.muted);
      e.currentTarget.textContent = this.muted ? 'Audio: No' : 'Audio: Sí';
    });

    document.getElementById('btn-collapse-dock')?.addEventListener('click', () => this.toggleDock(true));
    document.getElementById('btn-restore-dock')?.addEventListener('click', () => this.toggleDock(false));
    document.getElementById('btn-hide-top-left')?.addEventListener('click', () => this.toggleTopLeftHud(true));
    document.getElementById('btn-show-top-left')?.addEventListener('click', () => this.toggleTopLeftHud(false));

    window.addEventListener('keydown', (e) => {
      if (e.code === 'Escape' && this.hudMenuOpen) {
        this.toggleHudMenu(false);
        return;
      }
      if (['INPUT', 'TEXTAREA', 'SELECT'].includes(document.activeElement?.tagName)) return;
      if (e.code === 'KeyH') this.toggleDock();
      if (e.code === 'KeyF') document.getElementById('btn-toggle-cam')?.click();
      if (e.code === 'Digit1') document.querySelector('[data-action-mode="interact"]')?.click();
      if (e.code === 'Digit2') document.querySelector('[data-action-mode="mine"]')?.click();
      if (e.code === 'Digit3') document.querySelector('[data-action-mode="build"]')?.click();
    });
  }

  toggleTopLeftHud(forceState) {
    this.topLeftHidden = typeof forceState === 'boolean' ? forceState : !this.topLeftHidden;
    this.applyTopLeftVisibility();
  }

  applyTopLeftVisibility() {
    const panel = document.getElementById('hud-left-cluster');
    const hideBtn = document.getElementById('btn-hide-top-left');
    const showBtn = document.getElementById('btn-show-top-left');
    panel?.classList.toggle('hidden', this.topLeftHidden);
    showBtn?.classList.toggle('hidden', !this.topLeftHidden);
    hideBtn?.setAttribute('aria-expanded', String(!this.topLeftHidden));
    showBtn?.setAttribute('aria-expanded', String(!this.topLeftHidden));
  }

  toggleDock(forceCollapsed) {
    this.hudCollapsed = typeof forceCollapsed === 'boolean' ? forceCollapsed : !this.hudCollapsed;
    const dockBar = document.querySelector('#bottom-dock .bottom-dock');
    const restoreBtn = document.getElementById('btn-restore-dock');
    const collapseBtn = document.getElementById('btn-collapse-dock');
    dockBar?.classList.toggle('hidden', this.hudCollapsed);
    restoreBtn?.classList.toggle('hidden', !this.hudCollapsed);
    collapseBtn?.setAttribute('aria-expanded', String(!this.hudCollapsed));
    restoreBtn?.setAttribute('aria-expanded', String(!this.hudCollapsed));
  }

  renderWorldMiniMapSvg(overview) {
    if (!overview) return '';
    const size = 210;
    const pad = 16;
    const half = overview.worldHalf || 22;
    const mapCoord = (val) => pad + ((val + half) / (half * 2)) * (size - pad * 2);

    const chestsSvg = overview.chests.map((c) => {
      const cx = mapCoord(c.x).toFixed(1);
      const cy = mapCoord(c.z).toFixed(1);
      const fill = c.status === 'collected' ? '#10b981' : '#fbbf24';
      return `<rect x="${Number(cx) - 4}" y="${Number(cy) - 4}" width="8" height="8" rx="1.5" fill="${fill}" stroke="#0f172a" stroke-width="1.2"><title>${escapeHtml(c.status === 'collected' ? 'Cofre abierto: ' : 'Cofre por descubrir: ')}${escapeHtml(c.label)}</title></rect>`;
    }).join('');

    const beaconsSvg = overview.beacons.map((b) => {
      const cx = mapCoord(b.x).toFixed(1);
      const cy = mapCoord(b.z).toFixed(1);
      const fill = b.status === 'solved' ? '#10b981' : b.status === 'locked' ? '#64748b' : '#f59e0b';
      const stroke = b.status === 'active' ? '#fef3c7' : '#0f172a';
      return `<circle cx="${cx}" cy="${cy}" r="6.5" fill="${fill}" stroke="${stroke}" stroke-width="1.8"><title>${escapeHtml(b.title)}${b.lockReason ? ' · ' + escapeHtml(b.lockReason) : ''}</title></circle>`;
    }).join('');

    const wx = mapCoord(overview.workbench.x).toFixed(1);
    const wy = mapCoord(overview.workbench.z).toFixed(1);
    const px = mapCoord(overview.player.x).toFixed(1);
    const py = mapCoord(overview.player.z).toFixed(1);

    return `
      <svg class="world-map-svg" viewBox="0 0 ${size} ${size}" width="${size}" height="${size}" role="img" aria-label="Mapa de cofres, balizas y posición actual">
        <rect x="2" y="2" width="${size - 4}" height="${size - 4}" rx="12" fill="#0f2540" stroke="rgba(255,255,255,0.16)" stroke-width="1.5" />
        <line x1="${size / 2}" y1="10" x2="${size / 2}" y2="${size - 10}" stroke="rgba(255,255,255,0.06)" stroke-dasharray="3 4" />
        <line x1="10" y1="${size / 2}" x2="${size - 10}" y2="${size / 2}" stroke="rgba(255,255,255,0.06)" stroke-dasharray="3 4" />
        <polygon points="${wx},${Number(wy) - 6} ${Number(wx) + 6},${wy} ${wx},${Number(wy) + 6} ${Number(wx) - 6},${wy}" fill="#38bdf8" stroke="#0f172a" stroke-width="1.2"><title>Mesa de Crafteo</title></polygon>
        ${chestsSvg}
        ${beaconsSvg}
        <circle cx="${px}" cy="${py}" r="4.5" fill="#ffffff" stroke="#0f172a" stroke-width="1.8"><title>Tu posición</title></circle>
      </svg>
    `;
  }

  openWorldMissionMap() {
    const worldDef = getWorldById(this.activeWorldId, this.activeGradeId);
    const gradeLabel = getGradeLabel(this.activeGradeId);
    const st = this.getStudentState();
    const overview = this.engine?.getWorldOverview?.() || null;
    const invEntries = Object.entries(st.inventory || {}).filter(([, q]) => q > 0);
    const solvedCount = worldDef.missions.filter((m) => st.missions?.[m.id]?.completed).length;
    const chestsDone = overview ? overview.chests.filter((c) => c.status === 'collected').length : 0;
    const chestsTotal = overview ? overview.chests.length : 0;
    const toolsList = Object.values(worldDef.toolCatalog || {}).map((t) => ({
      id: t.id,
      name: t.name,
      owned: Boolean(st.tools?.[t.id])
    }));
    const toolsDone = toolsList.filter((t) => t.owned).length;

    const beaconStatusById = new Map();
    if (overview) {
      overview.beacons.forEach((b) => beaconStatusById.set(b.id, b));
    }

    this.modalRoot.innerHTML = `
      <div class="modal-backdrop" data-close-modal="1"></div>
      <div class="modal-dialog modal-lg" role="dialog" aria-modal="true" aria-labelledby="map-title">
        <div class="modal-header">
          <div>
            <div class="meta-line">${escapeHtml(worldDef.name)} · ${escapeHtml(gradeLabel)}</div>
            <h2 id="map-title" class="modal-title">${escapeHtml(worldDef.worldTitle)}</h2>
          </div>
          <button type="button" class="btn btn-ghost" data-close-modal="1">Cerrar</button>
        </div>
        <div class="modal-body">
          <div class="world-overview-grid">
            <div class="world-map-panel">
              ${this.renderWorldMiniMapSvg(overview)}
              <div class="world-map-legend">
                <span><i class="legend-dot is-solved"></i>Completado / abierto</span>
                <span><i class="legend-dot is-active"></i>Activo por descubrir</span>
                <span><i class="legend-dot is-locked"></i>Bloqueado</span>
                <span><i class="legend-dot is-wb"></i>Crafteo</span>
                <span><i class="legend-dot is-player"></i>Tú</span>
              </div>
            </div>

            <div class="world-overview-side">
              <div class="world-stats-row tabular-nums">
                <div class="world-stat-box">
                  <span class="world-stat-val">${solvedCount}/${worldDef.missions.length}</span>
                  <span class="world-stat-lbl">Misiones</span>
                </div>
                <div class="world-stat-box">
                  <span class="world-stat-val">${chestsDone}/${chestsTotal}</span>
                  <span class="world-stat-lbl">Cofres</span>
                </div>
                <div class="world-stat-box">
                  <span class="world-stat-val">${toolsDone}/${toolsList.length}</span>
                  <span class="world-stat-lbl">Herramientas</span>
                </div>
              </div>

              ${toolsList.length > 0 ? `
                <div class="world-tools-box">
                  <div class="world-tools-head">
                    <strong>Herramientas del mundo</strong>
                    <button type="button" class="btn btn-secondary btn-sm" id="btn-map-open-craft">Ir a Crafteo</button>
                  </div>
                  <div class="world-tools-strip">
                    ${toolsList.map((t) => `
                      <span class="world-tool-item ${t.owned ? 'is-owned' : ''}">
                        <i class="tool-dot ${t.owned ? 'is-owned' : ''}"></i>
                        ${escapeHtml(t.name)}
                      </span>
                    `).join('')}
                  </div>
                </div>
              ` : ''}

              <div class="inventory-strip">
                <strong>Mochila:</strong>
                ${
                  invEntries.length === 0
                    ? '<span class="muted-note">Abre los cofres dorados del mundo para reunir materiales.</span>'
                    : invEntries.map(([k, v]) => `<span class="tabular-nums">${escapeHtml(k.replaceAll('_', ' '))}: ${v}</span>`).join(' <span aria-hidden="true">·</span> ')
                }
              </div>
            </div>
          </div>

          <div class="missions-list">
            ${worldDef.missions.map((m) => {
              const bInfo = beaconStatusById.get(m.id);
              const solved = Boolean(st.missions?.[m.id]?.completed);
              const status = solved ? 'solved' : (bInfo?.status || (storage.getMissionEnabled(m.id) ? 'active' : 'locked'));
              const statusLabel = status === 'solved' ? 'Completada' : status === 'active' ? 'Activa' : 'Bloqueada';
              const statusClass = status === 'solved' ? 'status-ok' : status === 'active' ? 'status-active' : 'status-locked';
              const lockNote = status === 'locked' && bInfo?.lockReason ? ` · ${bInfo.lockReason}` : '';
              return `
                <div class="mission-row">
                  <div>
                    <div class="meta-line">${escapeHtml(m.eje)} · ${escapeHtml(m.ap)}</div>
                    <h3 class="card-title">${escapeHtml(m.title)}</h3>
                    <p class="card-sub">${escapeHtml(m.narrative)}</p>
                  </div>
                  <div class="mission-row-actions">
                    <span class="status-label ${statusClass}">${statusLabel}${escapeHtml(lockNote)}</span>
                    <button type="button" class="btn btn-secondary btn-sm" data-open-mission="${m.id}">${solved ? 'Repasar' : status === 'locked' ? 'Ver requisito' : 'Abrir desafío'}</button>
                  </div>
                </div>
              `;
            }).join('')}
          </div>
        </div>
      </div>
    `;
    this.modalRoot.classList.remove('hidden');
    this.modalRoot.querySelectorAll('[data-close-modal]').forEach((el) => {
      el.addEventListener('click', () => this.challenges.close());
    });
    this.modalRoot.querySelector('#btn-map-open-craft')?.addEventListener('click', () => {
      this.handleWorkbenchInteract();
    });
    this.modalRoot.querySelectorAll('[data-open-mission]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const m = worldDef.missions.find((x) => x.id === btn.getAttribute('data-open-mission'));
        if (m) this.handleBeaconInteract(m);
      });
    });
  }

  showHudNotice(message, isWarn = false) {
    const el = document.getElementById('hud-toast');
    if (!el || !message) return;
    el.textContent = message;
    el.classList.toggle('is-warn', Boolean(isWarn));
    el.classList.remove('hidden');
    clearTimeout(this._hudToastTimer);
    this._hudToastTimer = window.setTimeout(() => {
      el.classList.add('hidden');
    }, 3600);
  }

  destroyMenuScene() {
    if (this.menuScene) {
      this.menuScene.dispose();
      this.menuScene = null;
    }
  }

  destroyEngine() {
    if (this.engine) {
      this.engine.dispose();
      this.engine = null;
    }
  }
}

window.addEventListener('DOMContentLoaded', () => {
  new IceicraftApp();
});
