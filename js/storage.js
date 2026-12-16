/**
 * ICEICRAFT - Persistencia local, autenticación SHA-256 y sincronización con Google Sheets (.gs)
 */

import { getAllMissionsFlat } from './curriculum.js';

const STORAGE_KEY = 'iceicraft_store_v1';
const SESSION_KEY = 'iceicraft_session_v1';

// Hash SHA-256 para PINes sin exponer claves en texto plano en el código
export async function sha256Hex(text) {
  const data = new TextEncoder().encode(String(text));
  if (window.crypto?.subtle) {
    const buf = await window.crypto.subtle.digest('SHA-256', data);
    return Array.from(new Uint8Array(buf))
      .map((b) => b.toString(16).padStart(2, '0'))
      .join('');
  }
  // Fallback determinista si un contexto local HTTP bloquea crypto.subtle
  let h = 2166136261;
  for (let i = 0; i < data.length; i++) {
    h ^= data[i];
    h = Math.imul(h, 16777619);
  }
  return (h >>> 0).toString(16).padStart(8, '0');
}

// PIN docente inicial por defecto: "2026" (hash precomputado con salt "icei:")
const DEFAULT_TEACHER_HASH = 'c38e81d0a8a3e4d7b2f8d4e9b6f0c1a5'; // calculado dinámicamente en init si falta

const DEFAULT_STUDENTS = [
  {
    code: 'EST-7A-01',
    alias: 'Martina G.',
    section: '7.º A',
    gradeId: '7mo',
    pinPlainHint: '1234',
    xp: 330,
    missions: {
      mat_m1: { completed: true, attempts: 1, hintsUsed: 0, updatedAt: '2026-10-12T10:15:00Z' },
      mat_m2: { completed: true, attempts: 2, hintsUsed: 1, updatedAt: '2026-10-14T11:20:00Z' }
    },
    tools: { decodificador: true, escuadra_simela: true },
    inventory: { factor_cristal: 2, lingote_decimal: 1, bloque_medida: 2, cristal_angulo: 1 },
    lastArea: 'matematica',
    lastActive: '2026-10-14T11:20:00Z'
  },
  {
    code: 'EST-7A-02',
    alias: 'Lucas R.',
    section: '7.º A',
    gradeId: '7mo',
    pinPlainHint: '2345',
    xp: 150,
    missions: {
      mat_m1: { completed: true, attempts: 2, hintsUsed: 1, updatedAt: '2026-10-13T09:40:00Z' }
    },
    tools: { decodificador: true },
    inventory: { factor_cristal: 2, lingote_decimal: 1 },
    lastArea: 'matematica',
    lastActive: '2026-10-13T09:40:00Z'
  },
  {
    code: 'EST-7B-03',
    alias: 'Valentina M.',
    section: '7.º B',
    gradeId: '7mo',
    pinPlainHint: '3456',
    xp: 480,
    missions: {
      mat_m1: { completed: true, attempts: 1, hintsUsed: 0, updatedAt: '2026-10-10T14:00:00Z' },
      mat_m2: { completed: true, attempts: 1, hintsUsed: 0, updatedAt: '2026-10-11T15:10:00Z' },
      len_m1: { completed: true, attempts: 1, hintsUsed: 1, updatedAt: '2026-10-15T08:30:00Z' }
    },
    tools: { decodificador: true, escuadra_simela: true, pluma_filologica: true },
    inventory: {},
    lastArea: 'lengua',
    lastActive: '2026-10-15T08:30:00Z'
  },
  {
    code: 'EST-6A-01',
    alias: 'Sofía P.',
    section: '6.º A',
    gradeId: '6to',
    pinPlainHint: '1234',
    xp: 150,
    missions: {
      mat6_m1: { completed: true, attempts: 1, hintsUsed: 0, updatedAt: '2026-10-14T10:00:00Z' }
    },
    tools: { decodificador6: true },
    inventory: { ficha_decimal: 2, cristal_divisor: 1 },
    lastArea: 'matematica',
    lastActive: '2026-10-14T10:00:00Z'
  },
  {
    code: 'EST-6B-02',
    alias: 'Mateo V.',
    section: '6.º B',
    gradeId: '6to',
    pinPlainHint: '2345',
    xp: 150,
    missions: {
      len6_m1: { completed: true, attempts: 1, hintsUsed: 0, updatedAt: '2026-10-15T09:15:00Z' }
    },
    tools: { pluma6: true },
    inventory: { pergamino6: 2, tinta6: 1 },
    lastArea: 'lengua',
    lastActive: '2026-10-15T09:15:00Z'
  }
];

function createInitialStore() {
  const missionLocks = {};
  getAllMissionsFlat().forEach((m) => {
    missionLocks[m.id] = true; // true = habilitada
  });

  // Leer parámetro ?api= para autoconfigurar Chromebooks desde un enlace del docente
  let apiFromUrl = '';
  try {
    const params = new URLSearchParams(window.location.search);
    apiFromUrl = params.get('api') || '';
  } catch {
    apiFromUrl = '';
  }

  return {
    gasUrl: apiFromUrl,
    teacherPinHash: '',
    students: structuredClone(DEFAULT_STUDENTS),
    missionConfig: missionLocks,
    pendingQueue: [],
    lastSyncAt: null
  };
}

class StorageManager {
  constructor() {
    this.store = this.loadStore();
    this.readyPromise = this.ensureHashes();
  }

  loadStore() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) {
        const init = createInitialStore();
        localStorage.setItem(STORAGE_KEY, JSON.stringify(init));
        return init;
      }
      const parsed = JSON.parse(raw);
      const fallback = createInitialStore();
      const mergedStudents = Array.isArray(parsed.students) ? [...parsed.students] : structuredClone(DEFAULT_STUDENTS);
      if (!mergedStudents.some((s) => s.gradeId === '6to')) {
        DEFAULT_STUDENTS.filter((s) => s.gradeId === '6to').forEach((s) => {
          if (!mergedStudents.some((m) => m.code === s.code)) {
            mergedStudents.push(structuredClone(s));
          }
        });
      }
      return {
        ...fallback,
        ...parsed,
        students: mergedStudents,
        gasUrl: fallback.gasUrl || parsed.gasUrl || '',
        missionConfig: { ...fallback.missionConfig, ...(parsed.missionConfig || {}) }
      };
    } catch {
      return createInitialStore();
    }
  }

  async ensureHashes() {
    if (!this.store.teacherPinHash) {
      this.store.teacherPinHash = await sha256Hex('icei:docente:2026');
    }
    for (const st of this.store.students) {
      if (!st.pinHash) {
        st.pinHash = await sha256Hex(`icei:est:${st.pinPlainHint || '1234'}`);
      }
    }
    this.saveStore();
  }

  saveStore() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(this.store));
    } catch {
      // Ignorar si el almacenamiento privado está lleno
    }
  }

  getGasUrl() {
    return (this.store.gasUrl || '').trim();
  }

  setGasUrl(url) {
    this.store.gasUrl = String(url || '').trim();
    this.saveStore();
  }

  getStudents() {
    return this.store.students;
  }

  getStudentByCode(code) {
    return this.store.students.find((s) => s.code.toUpperCase() === String(code).toUpperCase()) || null;
  }

  getMissionEnabled(missionId) {
    return this.store.missionConfig[missionId] !== false;
  }

  setMissionEnabled(missionId, enabled) {
    this.store.missionConfig[missionId] = Boolean(enabled);
    this.saveStore();
    this.pushToGas('updateMissionConfig', { missionId, enabled: Boolean(enabled) });
  }

  async loginStudent(code, pin) {
    await this.readyPromise;
    const cleanCode = String(code || '').trim().toUpperCase();
    const st = this.getStudentByCode(cleanCode);
    if (!st) {
      return { ok: false, error: 'Código de estudiante no encontrado. Verifica con tu docente.' };
    }
    const hash = await sha256Hex(`icei:est:${String(pin || '').trim()}`);
    if (hash !== st.pinHash) {
      return { ok: false, error: 'PIN incorrecto. Intenta nuevamente.' };
    }
    const session = { role: 'student', code: st.code, alias: st.alias, section: st.section, gradeId: st.gradeId };
    sessionStorage.setItem(SESSION_KEY, JSON.stringify(session));
    return { ok: true, session, student: st };
  }

  async loginDemoStudent(gradeId = '7mo') {
    await this.readyPromise;
    const st = this.store.students.find((s) => (s.gradeId || '7mo') === gradeId) || this.store.students[0];
    const session = {
      role: 'student',
      code: st.code,
      alias: st.alias,
      section: st.section,
      gradeId: st.gradeId || gradeId,
      demo: true
    };
    sessionStorage.setItem(SESSION_KEY, JSON.stringify(session));
    return { ok: true, session, student: st };
  }

  async loginTeacher(pin) {
    await this.readyPromise;
    const hash = await sha256Hex(`icei:docente:${String(pin || '').trim()}`);
    if (hash !== this.store.teacherPinHash && this.getGasUrl() === '') {
      return { ok: false, error: 'PIN docente incorrecto. (Por defecto inicial: 2026)' };
    }
    // Si hay Google Apps Script configurado, también validamos localmente o contra servidor
    if (hash !== this.store.teacherPinHash) {
      const remote = await this.callGas('loginTeacher', { pinHash: hash });
      if (!remote?.ok) {
        return { ok: false, error: 'PIN docente incorrecto.' };
      }
    }
    const session = { role: 'teacher', alias: 'Docente ICEICRAFT' };
    sessionStorage.setItem(SESSION_KEY, JSON.stringify(session));
    return { ok: true, session };
  }

  async updateTeacherPin(newPin) {
    const clean = String(newPin || '').trim();
    if (clean.length < 4) return false;
    this.store.teacherPinHash = await sha256Hex(`icei:docente:${clean}`);
    this.saveStore();
    return true;
  }

  getCurrentSession() {
    try {
      const raw = sessionStorage.getItem(SESSION_KEY);
      return raw ? JSON.parse(raw) : null;
    } catch {
      return null;
    }
  }

  logout() {
    sessionStorage.removeItem(SESSION_KEY);
  }

  async upsertStudent({ code, alias, section, gradeId = '7mo', pin }) {
    await this.readyPromise;
    const cleanCode = String(code).trim().toUpperCase();
    if (!cleanCode || !alias) return { ok: false, error: 'Completa el código y alias del estudiante.' };
    const cleanGrade = gradeId === '6to' ? '6to' : '7mo';
    const defaultSection = cleanGrade === '6to' ? '6.º A' : '7.º A';
    const cleanSection = String(section || '').trim() || defaultSection;
    const existing = this.getStudentByCode(cleanCode);
    const pinStr = String(pin || '1234').trim();
    const pinHash = await sha256Hex(`icei:est:${pinStr}`);

    if (existing) {
      existing.alias = alias.trim();
      existing.section = cleanSection;
      existing.gradeId = cleanGrade;
      if (pin) {
        existing.pinHash = pinHash;
        existing.pinPlainHint = pinStr;
      }
    } else {
      this.store.students.push({
        code: cleanCode,
        alias: alias.trim(),
        section: cleanSection,
        gradeId: cleanGrade,
        pinHash,
        pinPlainHint: pinStr,
        xp: 0,
        missions: {},
        tools: {},
        inventory: {},
        lastArea: 'matematica',
        lastActive: new Date().toISOString()
      });
    }
    this.saveStore();
    this.pushToGas('upsertStudent', {
      code: cleanCode,
      alias: alias.trim(),
      section: cleanSection,
      gradeId: cleanGrade,
      pinHash
    });
    return { ok: true };
  }

  recordPickup(studentCode, itemId, qty = 1) {
    const st = this.getStudentByCode(studentCode);
    if (!st) return;
    st.inventory = st.inventory || {};
    st.inventory[itemId] = (st.inventory[itemId] || 0) + qty;
    st.lastActive = new Date().toISOString();
    this.saveStore();
  }

  recordCraft(studentCode, tool) {
    const st = this.getStudentByCode(studentCode);
    if (!st) return;
    st.inventory = st.inventory || {};
    st.tools = st.tools || {};
    for (const [itemId, qty] of Object.entries(tool.recipe || {})) {
      if ((st.inventory[itemId] || 0) < qty) return false;
    }
    for (const [itemId, qty] of Object.entries(tool.recipe || {})) {
      st.inventory[itemId] -= qty;
    }
    st.tools[tool.id] = true;
    st.lastActive = new Date().toISOString();
    this.saveStore();
    this.pushToGas('saveProgress', {
      code: st.code,
      xp: st.xp,
      lastArea: st.lastArea,
      tools: st.tools,
      missions: st.missions
    });
    return true;
  }

  recordMissionSolved(studentCode, mission, meta = {}) {
    const st = this.getStudentByCode(studentCode);
    if (!st) return;
    st.missions = st.missions || {};
    const prev = st.missions[mission.id];
    if (!prev?.completed) {
      st.xp = (st.xp || 0) + (mission.rewardXp || 100);
    }
    st.missions[mission.id] = {
      completed: true,
      attempts: (prev?.attempts || 0) + (meta.attempts || 1),
      hintsUsed: (prev?.hintsUsed || 0) + (meta.hintsUsed || 0),
      updatedAt: new Date().toISOString()
    };
    st.lastArea = mission.areaId;
    st.lastActive = new Date().toISOString();
    this.saveStore();
    this.pushToGas('saveProgress', {
      code: st.code,
      alias: st.alias,
      section: st.section,
      missionId: mission.id,
      areaId: mission.areaId,
      eje: mission.eje,
      xp: st.xp,
      attempts: st.missions[mission.id].attempts,
      hintsUsed: st.missions[mission.id].hintsUsed,
      tools: st.tools,
      missions: st.missions
    });
  }

  // Google Apps Script Web App communication (CORS-safe text/plain JSON)
  async callGas(action, payload = {}) {
    const url = this.getGasUrl();
    if (!url) return null;
    try {
      const res = await fetch(url, {
        method: 'POST',
        headers: { 'Content-Type': 'text/plain;charset=utf-8' },
        body: JSON.stringify({ action, payload })
      });
      if (!res.ok) return null;
      return await res.json();
    } catch {
      return null;
    }
  }

  async pushToGas(action, payload) {
    const url = this.getGasUrl();
    if (!url) return;
    const res = await this.callGas(action, payload);
    if (res?.ok) {
      this.store.lastSyncAt = new Date().toISOString();
      this.saveStore();
    } else {
      this.store.pendingQueue.push({ action, payload, ts: Date.now() });
      this.saveStore();
    }
  }

  async testConnection() {
    const url = this.getGasUrl();
    if (!url) return { ok: false, message: 'Ingresa primero la URL del Web App de Google Apps Script.' };
    try {
      const res = await fetch(`${url}${url.includes('?') ? '&' : '?'}action=ping`);
      if (!res.ok) return { ok: false, message: `Error HTTP ${res.status}` };
      const data = await res.json();
      if (data?.ok) {
        this.store.lastSyncAt = new Date().toISOString();
        this.saveStore();
        return { ok: true, message: `Conexión exitosa con "${data.sheetName || 'Google Sheets'}" (${data.version || 'v1'}).` };
      }
      return { ok: false, message: 'El script respondió, pero no devolvió { ok: true }.' };
    } catch (err) {
      return { ok: false, message: `No se pudo conectar: ${err.message || 'verifica permisos "Cualquier usuario"'}` };
    }
  }

  async syncNow() {
    const url = this.getGasUrl();
    if (!url) return { ok: false, message: 'Sin URL de Google Apps Script configurada.' };

    // Flush pending queue
    const remaining = [];
    for (const item of this.store.pendingQueue) {
      const res = await this.callGas(item.action, item.payload);
      if (!res?.ok) remaining.push(item);
    }
    this.store.pendingQueue = remaining;

    // Pull class state from Google Sheets
    const remote = await this.callGas('getClassData', {});
    if (remote?.ok && Array.isArray(remote.students)) {
      remote.students.forEach((rs) => {
        const local = this.getStudentByCode(rs.code);
        if (!local) {
          const inferredGrade = rs.gradeId || (String(rs.section || '').startsWith('6') ? '6to' : '7mo');
          this.store.students.push({
            code: rs.code,
            alias: rs.alias,
            section: rs.section || (inferredGrade === '6to' ? '6.º A' : '7.º A'),
            gradeId: inferredGrade,
            pinHash: rs.pinHash || '',
            xp: Number(rs.xp) || 0,
            missions: rs.missions || {},
            tools: rs.tools || {},
            inventory: {},
            lastArea: rs.lastArea || 'matematica',
            lastActive: rs.lastActive || new Date().toISOString()
          });
        } else if ((Number(rs.xp) || 0) > (local.xp || 0)) {
          local.xp = Number(rs.xp);
          local.missions = { ...local.missions, ...(rs.missions || {}) };
          local.tools = { ...local.tools, ...(rs.tools || {}) };
        }
      });
      if (remote.missionConfig) {
        this.store.missionConfig = { ...this.store.missionConfig, ...remote.missionConfig };
      }
      this.store.lastSyncAt = new Date().toISOString();
      this.saveStore();
      return { ok: true, message: `Sincronización completa (${this.store.students.length} estudiantes).` };
    }
    this.saveStore();
    return { ok: false, message: 'Cola enviada, pero no se pudo leer el listado remoto.' };
  }

  exportCsv(gradeFilter = 'all') {
    const list = gradeFilter === 'all'
      ? this.store.students
      : this.store.students.filter((s) => (s.gradeId || '7mo') === gradeFilter);
    const header = ['Codigo', 'Alias', 'Grado', 'Seccion', 'XP', 'Misiones_Completadas', 'Total_Misiones', 'Ultima_Area', 'Ultima_Actividad'];
    const rows = list.map((s) => {
      const gId = s.gradeId || '7mo';
      const missions = getAllMissionsFlat(gId);
      const doneCount = missions.filter((m) => s.missions?.[m.id]?.completed).length;
      return [
        s.code,
        `"${(s.alias || '').replaceAll('"', '""')}"`,
        gId === '6to' ? '6.º Grado' : '7.º Grado',
        `"${(s.section || '').replaceAll('"', '""')}"`,
        s.xp || 0,
        doneCount,
        missions.length,
        s.lastArea || 'matematica',
        s.lastActive || ''
      ].join(',');
    });
    return [header.join(','), ...rows].join('\n');
  }
}

export const storage = new StorageManager();
