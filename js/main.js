import { GRADES, getGradeLabel, getWorldsForGrade, getWorldById } from './curriculum.js';
import { VoxelWorldEngine } from './world3d.js';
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
    this.activeGradeId = '7mo';
    this.activeWorldId = 'matematica';
    this.engine = null;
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
    this.authScreen.classList.remove('hidden');
    this.gameScreen.classList.add('hidden');
    this.teacherScreen.classList.add('hidden');
    this.renderAuth();
  }

  renderAuth(activeTab = 'student', errorMsg = '') {
    const allStudents = storage.getStudents();
    const gradeStudents = allStudents.filter((s) => (s.gradeId || '7mo') === this.authGradeId);
    const rosterStudents = gradeStudents.length > 0 ? gradeStudents : allStudents;
    const activeGradeObj = GRADES.find((g) => g.id === this.authGradeId) || GRADES[0];
    const worldsForGrade = getWorldsForGrade(this.authGradeId);
    const activeGrades = GRADES.filter((g) => g.active);
    const totalGradeChallenges = worldsForGrade.reduce((sum, w) => sum + w.missions.length, 0);

    const worldsOverview = worldsForGrade.map((w) => `
      <button type="button" class="world-strip-card" data-enter-world="${escapeHtml(w.id)}">
        <div class="world-strip-top">
          <span class="world-swatch" style="background-color: ${w.accent};"></span>
          <strong class="world-strip-name">${escapeHtml(w.name)}</strong>
        </div>
        <div class="world-strip-title">${escapeHtml(w.worldTitle)}</div>
        <div class="meta-line tabular-nums">${w.missions.length} desafíos · Explorar</div>
      </button>
    `).join('');

    this.authScreen.innerHTML = `
      <div class="auth-layout" id="auth-top">
        <header class="topbar">
          <a href="#auth-top" class="brand-wordmark">ICEICRAFT</a>
          <nav class="topbar-nav" aria-label="Navegación principal">
            <button type="button" class="nav-link" data-nav-action="worlds">Mundos</button>
            <button type="button" class="nav-link" data-nav-action="grades">Grados</button>
            <button type="button" class="nav-link" data-nav-action="guide">Instructivo</button>
            <button type="button" class="nav-link ${activeTab === 'teacher' ? 'is-active' : ''}" data-nav-action="teacher">Panel Docente</button>
          </nav>
          <div class="topbar-actions">
            <button type="button" class="btn btn-primary" id="btn-quick-demo">Entrar Demo ${escapeHtml(activeGradeObj.name)}</button>
          </div>
        </header>

        <main class="auth-widescreen">
          <section class="hero-split-16x9" aria-label="Presentación e ingreso">
            <div class="hero-stage-16x9">
              <div class="hero-stage-fallback" aria-hidden="true"></div>
              <img
                src="./src/assets/images/hero_voxel_oasis_1797520938071.jpg"
                alt="Paisaje vóxel en bloques con puente de madera, canal de agua y baliza iluminada de ICEICRAFT"
                class="hero-stage-img"
                referrerpolicy="no-referrer"
                onerror="this.style.display='none'"
              />
              <div class="hero-stage-scrim" aria-hidden="true"></div>
              <div class="hero-stage-content">
                <div class="hero-kicker">Videojuego educativo 3D · Primaria 1.º a 7.º grado · Chromebooks</div>
                <h1 class="hero-title">Explora mundos en bloques y resuelve desafíos curriculares.</h1>
                <p class="hero-lead">
                  Aventura alineada a los Aprendizajes Prioritarios 2026 y PCI institucional en Matemática, Lengua y Ciencias, con pistas graduadas y sin penalización.
                </p>
                <div class="hero-stage-actions">
                  <button type="button" class="btn btn-hero-light" id="btn-auth-guide">Ver instructivo básico</button>
                  <div class="hero-stats-inline tabular-nums">
                    <span>7 grados activos</span>
                    <span aria-hidden="true">·</span>
                    <span>29 mundos</span>
                    <span aria-hidden="true">·</span>
                    <span>290 desafíos</span>
                  </div>
                </div>
              </div>
            </div>

            <section class="auth-card" aria-label="Inicio de sesión">
              <div class="segmented-control full-width" role="tablist">
                <button type="button" class="seg-btn ${activeTab === 'student' ? 'is-active' : ''}" data-auth-tab="student">Estudiante</button>
                <button type="button" class="seg-btn ${activeTab === 'teacher' ? 'is-active' : ''}" data-auth-tab="teacher">Docente</button>
              </div>

              ${errorMsg ? `<div class="feedback-warn" role="alert">${escapeHtml(errorMsg)}</div>` : ''}

              ${
                activeTab === 'student'
                  ? `
                    <form id="form-student-login" class="stack-form">
                      <div class="grade-quick-strip" role="group" aria-label="Filtrar acceso rápido por grado">
                        ${activeGrades.map((g) => `
                          <button type="button" class="grade-mini-btn ${this.authGradeId === g.id ? 'is-active' : ''}" data-auth-grade="${g.id}" aria-label="${escapeHtml(g.name)}">
                            ${escapeHtml(g.name.replace(' Grado', ''))}
                          </button>
                        `).join('')}
                      </div>

                      <div class="quick-roster">
                        <div class="meta-line">Acceso rápido · ${escapeHtml(activeGradeObj.name)} (${escapeHtml(activeGradeObj.cycle)}):</div>
                        <div class="roster-grid">
                          ${rosterStudents.slice(0, 4).map((s) => `
                            <button type="button" class="roster-btn" data-pick-student="${escapeHtml(s.code)}" data-pick-pin="${escapeHtml(s.pinPlainHint || '1234')}">
                              <strong>${escapeHtml(s.alias)}</strong>
                              <span class="mono-cell tabular-nums">${escapeHtml(s.code)} · ${escapeHtml(s.section)}</span>
                            </button>
                          `).join('')}
                        </div>
                      </div>

                      <div class="login-pair-row">
                        <label>
                          <span>Código escolar</span>
                          <input type="text" id="login-st-code" class="text-input mono-cell" placeholder="Ej. EST-1A-01" value="${escapeHtml(rosterStudents[0]?.code || 'EST-1A-01')}" required />
                        </label>
                        <label>
                          <span>PIN (4 dígitos)</span>
                          <input type="password" id="login-st-pin" class="text-input tabular-nums" placeholder="1234" value="${escapeHtml(rosterStudents[0]?.pinPlainHint || '1234')}" required />
                        </label>
                      </div>

                      <button type="submit" class="btn btn-primary btn-lg">Ingresar a la aventura 3D</button>
                      <p class="muted-note">Protección de datos: sin correo, teléfono ni datos personales sensibles.</p>
                    </form>
                  `
                  : `
                    <form id="form-teacher-login" class="stack-form">
                      <p class="lead-note">Accede al Panel de Control Docente para ver el avance de 1.º a 7.º grado, habilitar misiones y vincular Google Sheets.</p>
                      <label>
                        <span>PIN de Docente</span>
                        <input type="password" id="login-tc-pin" class="text-input" placeholder="Ingresa el PIN docente" required />
                      </label>
                      <button type="submit" class="btn btn-primary btn-lg">Abrir Panel Docente</button>
                      <p class="muted-note">PIN inicial de demostración: <code class="tabular-nums">2026</code> (puedes cambiarlo dentro del panel).</p>
                    </form>
                  `
              }
            </section>
          </section>

          <section id="curriculum-strip" class="curriculum-strip" aria-label="Explorador curricular por grado">
            <div class="curriculum-strip-head">
              <div>
                <h2 class="section-subtitle" style="margin: 0;">Mundos curriculares disponibles</h2>
                <div class="meta-line tabular-nums">
                  ${escapeHtml(activeGradeObj.name)} · ${escapeHtml(activeGradeObj.cycle)} · ${worldsForGrade.length} áreas · ${totalGradeChallenges} desafíos
                </div>
              </div>
              <div class="segmented-control grade-strip-tabs" role="tablist" aria-label="Seleccionar grado curricular">
                ${activeGrades.map((g) => `
                  <button type="button" class="seg-btn ${this.authGradeId === g.id ? 'is-active' : ''}" data-auth-grade="${g.id}">
                    ${escapeHtml(g.name)}
                  </button>
                `).join('')}
              </div>
            </div>

            <div class="worlds-strip-grid">
              ${worldsOverview}
            </div>
          </section>
        </main>
      </div>
    `;

    this.authScreen.querySelector('#btn-quick-demo')?.addEventListener('click', async () => {
      const res = await storage.loginDemoStudent(this.authGradeId);
      if (res.ok) {
        this.session = res.session;
        this.activeGradeId = res.student.gradeId || this.authGradeId;
        this.activeWorldId = 'matematica';
        this.showGame();
      }
    });

    this.authScreen.querySelectorAll('[data-enter-world]').forEach((btn) => {
      btn.addEventListener('click', async () => {
        const targetWorld = btn.getAttribute('data-enter-world') || 'matematica';
        const res = await storage.loginDemoStudent(this.authGradeId);
        if (res.ok) {
          this.session = res.session;
          this.activeGradeId = res.student.gradeId || this.authGradeId;
          this.activeWorldId = targetWorld;
          this.showGame();
        }
      });
    });

    this.authScreen.querySelectorAll('[data-nav-action]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const action = btn.getAttribute('data-nav-action');
        if (action === 'worlds' || action === 'grades') {
          this.authScreen.querySelector('#curriculum-strip')?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        } else if (action === 'guide') {
          this.guide.open('student');
        } else if (action === 'teacher') {
          this.renderAuth('teacher');
          setTimeout(() => this.authScreen.querySelector('#login-tc-pin')?.focus(), 0);
        }
      });
    });

    this.authScreen.querySelector('#btn-auth-guide')?.addEventListener('click', () => {
      this.guide.open('student');
    });

    this.authScreen.querySelectorAll('[data-auth-grade]').forEach((btn) => {
      btn.addEventListener('click', () => {
        this.authGradeId = btn.getAttribute('data-auth-grade');
        this.renderAuth(activeTab);
      });
    });

    this.authScreen.querySelectorAll('[data-auth-tab]').forEach((btn) => {
      btn.addEventListener('click', () => {
        this.renderAuth(btn.getAttribute('data-auth-tab'));
      });
    });

    this.authScreen.querySelectorAll('[data-pick-student]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const codeInput = this.authScreen.querySelector('#login-st-code');
        const pinInput = this.authScreen.querySelector('#login-st-pin');
        if (codeInput) codeInput.value = btn.getAttribute('data-pick-student');
        if (pinInput) pinInput.value = btn.getAttribute('data-pick-pin') || '1234';
      });
    });

    this.authScreen.querySelector('#form-student-login')?.addEventListener('submit', async (e) => {
      e.preventDefault();
      const code = this.authScreen.querySelector('#login-st-code').value;
      const pin = this.authScreen.querySelector('#login-st-pin').value;
      const res = await storage.loginStudent(code, pin);
      if (!res.ok) {
        this.renderAuth('student', res.error);
        return;
      }
      this.session = res.session;
      this.activeGradeId = res.student.gradeId || '7mo';
      this.activeWorldId = res.student.lastArea || 'matematica';
      this.showGame();
    });

    this.authScreen.querySelector('#form-teacher-login')?.addEventListener('submit', async (e) => {
      e.preventDefault();
      const pin = this.authScreen.querySelector('#login-tc-pin').value;
      const res = await storage.loginTeacher(pin);
      if (!res.ok) {
        this.renderAuth('teacher', res.error);
        return;
      }
      this.session = res.session;
      this.showTeacherPanel();
    });
  }

  showTeacherPanel() {
    this.destroyEngine();
    this.authScreen.classList.add('hidden');
    this.gameScreen.classList.add('hidden');
    this.teacherScreen.classList.remove('hidden');
    this.teacherPanel.render();
  }

  showGame() {
    this.authScreen.classList.add('hidden');
    this.teacherScreen.classList.add('hidden');
    this.gameScreen.classList.remove('hidden');

    if (!this.engine) {
      this.engine = new VoxelWorldEngine(this.canvasMount, {
        onChestInteract: (entry) => this.handleChestInteract(entry),
        onWorkbenchInteract: () => this.handleWorkbenchInteract(),
        onBeaconInteract: (mission) => this.handleBeaconInteract(mission),
        onNearestChange: (nearest) => this.updatePromptBanner(nearest),
        onBlueprintUpdate: () => this.updateHud(),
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
    this.engine.loadWorld(worldDef, st.missions || {});
    this.engine.setActionMode(this.actionMode, this.buildBlockType);
    this.engine.setCameraMode(this.cameraMode);
    this.updateHud();
  }

  syncGradeAndWorldSelectors() {
    const gradeSelect = document.getElementById('hud-grade-select');
    if (gradeSelect) {
      const activeGrades = GRADES.filter((g) => g.active);
      if (gradeSelect.options.length !== activeGrades.length) {
        gradeSelect.innerHTML = activeGrades
          .map((g) => `<option value="${g.id}">${escapeHtml(g.name)}</option>`)
          .join('');
      }
      gradeSelect.value = this.activeGradeId;
    }

    const worldSelect = document.getElementById('hud-world-select');
    if (worldSelect) {
      const worlds = getWorldsForGrade(this.activeGradeId);
      worldSelect.innerHTML = worlds
        .map((w) => `<option value="${w.id}">${escapeHtml(w.name)} — ${escapeHtml(w.worldTitle)}</option>`)
        .join('');
      worldSelect.value = this.activeWorldId;
    }
  }

  handleChestInteract(entry) {
    if (!entry.collectedAlreadyRecorded) {
      entry.collectedAlreadyRecorded = true;
      storage.recordPickup(this.session.code, entry.itemId, 1);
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
    this.updateHud();
  }

  handleMissionSolved(mission, meta) {
    storage.recordMissionSolved(this.session.code, mission, meta);
    this.engine?.markBeaconSolved(mission.id);
    this.updateHud();
  }

  updatePromptBanner(nearest) {
    const el = document.getElementById('hud-prompt');
    if (!el) return;
    if (!nearest) {
      el.classList.add('hidden');
      return;
    }
    el.classList.remove('hidden');
    el.innerHTML = `<button type="button" class="prompt-action-btn" id="btn-hud-interact">Pulsa <strong>[E]</strong> o toca aquí · ${escapeHtml(nearest.label)}</button>`;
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
      studentLabel.textContent = `${this.session.alias} · ${this.session.section} · Explorando ${gradeName} · ${st.xp || 0} XP`;
    }

    const gradeSelect = document.getElementById('hud-grade-select');
    if (gradeSelect) gradeSelect.value = this.activeGradeId;

    const worldSelect = document.getElementById('hud-world-select');
    if (worldSelect) {
      worldSelect.value = this.activeWorldId;
    }

    const missionInfo = document.getElementById('hud-mission-summary');
    if (missionInfo && nextMission) {
      const toolDef = worldDef.toolCatalog?.[nextMission.requiredTool];
      const hasTool = !nextMission.requiredTool || Boolean(st.tools?.[nextMission.requiredTool]);
      const extraBuild = nextMission.requiresVoxelBuild && bp.total > 0 ? ` · Puente ${bp.filled}/${bp.total}` : '';
      missionInfo.innerHTML = `
        <div class="hud-mission-title">${escapeHtml(nextMission.title)} <span class="tabular-nums">(${solvedCount}/${worldDef.missions.length})</span></div>
        <div class="hud-mission-sub">
          ${escapeHtml(nextMission.eje)} · ${hasTool ? 'Herramienta lista' : `Craftear: ${escapeHtml(toolDef?.name || '')}`}${extraBuild}
        </div>
      `;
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

    document.getElementById('btn-open-workbench')?.addEventListener('click', () => this.handleWorkbenchInteract());
    document.getElementById('btn-open-missions')?.addEventListener('click', () => this.openWorldMissionMap());
    document.getElementById('btn-open-guide')?.addEventListener('click', () => this.guide.open('student'));
    document.getElementById('btn-logout-student')?.addEventListener('click', () => {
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

    document.getElementById('btn-collapse-dock')?.addEventListener('click', () => this.toggleDock());
    document.getElementById('btn-hide-top-left')?.addEventListener('click', () => this.toggleTopLeftHud(true));
    document.getElementById('btn-show-top-left')?.addEventListener('click', () => this.toggleTopLeftHud(false));

    window.addEventListener('keydown', (e) => {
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

  toggleDock() {
    this.hudCollapsed = !this.hudCollapsed;
    const dock = document.getElementById('bottom-dock');
    const btn = document.getElementById('btn-collapse-dock');
    dock?.classList.toggle('is-collapsed', this.hudCollapsed);
    if (btn) btn.textContent = this.hudCollapsed ? 'Mostrar barra (H)' : 'Ocultar barra (H)';
  }

  openWorldMissionMap() {
    const worldDef = getWorldById(this.activeWorldId, this.activeGradeId);
    const gradeLabel = getGradeLabel(this.activeGradeId);
    const st = this.getStudentState();
    const invEntries = Object.entries(st.inventory || {}).filter(([, q]) => q > 0);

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
          <div class="inventory-strip">
            <strong>Mochila:</strong>
            ${
              invEntries.length === 0
                ? '<span class="muted-note">Explora los cofres dorados del mundo para reunir materiales y pistas.</span>'
                : invEntries.map(([k, v]) => `<span class="tabular-nums">${escapeHtml(k.replaceAll('_', ' '))}: ${v}</span>`).join(' <span aria-hidden="true">·</span> ')
            }
          </div>
          <div class="missions-list">
            ${worldDef.missions.map((m) => {
              const solved = Boolean(st.missions?.[m.id]?.completed);
              const enabled = storage.getMissionEnabled(m.id);
              return `
                <div class="mission-row">
                  <div>
                    <div class="meta-line">${escapeHtml(m.eje)} · ${escapeHtml(m.ap)}</div>
                    <h3 class="card-title">${escapeHtml(m.title)}</h3>
                    <p class="card-sub">${escapeHtml(m.narrative)}</p>
                  </div>
                  <div class="mission-row-actions">
                    <span class="status-label ${solved ? 'status-ok' : 'status-neutral'}">${solved ? 'Completada' : enabled ? 'Disponible' : 'Bloqueada'}</span>
                    <button type="button" class="btn btn-secondary btn-sm" data-open-mission="${m.id}">Abrir desafío</button>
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
    this.modalRoot.querySelectorAll('[data-open-mission]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const m = worldDef.missions.find((x) => x.id === btn.getAttribute('data-open-mission'));
        if (m) this.handleBeaconInteract(m);
      });
    });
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
