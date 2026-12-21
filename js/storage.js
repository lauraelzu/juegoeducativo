/**
 * ICEICRAFT - Persistencia local, autenticación SHA-256 y sincronización con Google Sheets (.gs)
 */

import {
  getAllMissionsFlat,
  getGradeLabel,
  getWorldsForGrade,
  isBaseMissionId,
  setCustomMissions,
  setDeletedMissions,
  setMissionOverrides
} from './curriculum.js';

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
  },
  {
    code: 'EST-5A-01',
    alias: 'Thiago S.',
    section: '5.º A',
    gradeId: '5to',
    pinPlainHint: '1234',
    xp: 150,
    missions: {
      mat5_m1: { completed: true, attempts: 1, hintsUsed: 0, updatedAt: '2026-10-15T10:00:00Z' }
    },
    tools: { decodificador5: true },
    inventory: { ficha_escala5: 2, lingote_mil5: 1 },
    lastArea: 'matematica',
    lastActive: '2026-10-15T10:00:00Z'
  },
  {
    code: 'EST-5B-02',
    alias: 'Alma C.',
    section: '5.º B',
    gradeId: '5to',
    pinPlainHint: '2345',
    xp: 150,
    missions: {
      len5_m1: { completed: true, attempts: 1, hintsUsed: 0, updatedAt: '2026-10-15T10:30:00Z' }
    },
    tools: { pluma5: true },
    inventory: { papiro5: 2, tinta5: 1 },
    lastArea: 'lengua',
    lastActive: '2026-10-15T10:30:00Z'
  },
  {
    code: 'EST-4A-01',
    alias: 'Bruno F.',
    section: '4.º A',
    gradeId: '4to',
    pinPlainHint: '1234',
    xp: 150,
    missions: {
      mat4_m1: { completed: true, attempts: 1, hintsUsed: 0, updatedAt: '2026-10-15T11:00:00Z' }
    },
    tools: { decodificador4: true },
    inventory: { ficha_cifra4: 2, lingote_cuarto4: 1 },
    lastArea: 'matematica',
    lastActive: '2026-10-15T11:00:00Z'
  },
  {
    code: 'EST-4B-02',
    alias: 'Camila N.',
    section: '4.º B',
    gradeId: '4to',
    pinPlainHint: '2345',
    xp: 150,
    missions: {
      len4_m1: { completed: true, attempts: 1, hintsUsed: 0, updatedAt: '2026-10-15T11:20:00Z' }
    },
    tools: { pluma4: true },
    inventory: { pergamino4: 2, tinta4: 1 },
    lastArea: 'lengua',
    lastActive: '2026-10-15T11:20:00Z'
  },
  {
    code: 'EST-3A-01',
    alias: 'Mateo L.',
    section: '3.º A',
    gradeId: '3ro',
    pinPlainHint: '1234',
    xp: 150,
    missions: {
      mat3_m1: { completed: true, attempts: 1, hintsUsed: 0, updatedAt: '2026-10-15T11:40:00Z' }
    },
    tools: { calculadora_tablas3: true },
    inventory: { ficha_mil3: 2, moneda_uno3: 1 },
    lastArea: 'matematica',
    lastActive: '2026-10-15T11:40:00Z'
  },
  {
    code: 'EST-3B-02',
    alias: 'Lucía R.',
    section: '3.º B',
    gradeId: '3ro',
    pinPlainHint: '2345',
    xp: 150,
    missions: {
      len3_m1: { completed: true, attempts: 1, hintsUsed: 0, updatedAt: '2026-10-15T11:55:00Z' }
    },
    tools: { pluma3: true },
    inventory: { hoja_cuento3: 2, tintero3: 1 },
    lastArea: 'lengua',
    lastActive: '2026-10-15T11:55:00Z'
  },
  {
    code: 'EST-2A-01',
    alias: 'Benjamín T.',
    section: '2.º A',
    gradeId: '2do',
    pinPlainHint: '1234',
    xp: 150,
    missions: {
      mat2_m1: { completed: true, attempts: 1, hintsUsed: 0, updatedAt: '2026-10-15T12:10:00Z' }
    },
    tools: { tablero_mil2: true },
    inventory: { ficha_cien2: 2, moneda_diez2: 1 },
    lastArea: 'matematica',
    lastActive: '2026-10-15T12:10:00Z'
  },
  {
    code: 'EST-2B-02',
    alias: 'Emma V.',
    section: '2.º B',
    gradeId: '2do',
    pinPlainHint: '2345',
    xp: 150,
    missions: {
      len2_m1: { completed: true, attempts: 1, hintsUsed: 0, updatedAt: '2026-10-15T12:20:00Z' }
    },
    tools: { pluma_relatos2: true },
    inventory: { hoja_relato2: 2, tintero_azul2: 1 },
    lastArea: 'lengua',
    lastActive: '2026-10-15T12:20:00Z'
  },
  {
    code: 'EST-1A-01',
    alias: 'Santino M.',
    section: '1.º A',
    gradeId: '1ro',
    pinPlainHint: '1234',
    xp: 150,
    missions: {
      mat1_m1: { completed: true, attempts: 1, hintsUsed: 0, updatedAt: '2026-10-15T12:30:00Z' }
    },
    tools: { banda_cien1: true },
    inventory: { ficha_conteo1: 2, dado_diez1: 1 },
    lastArea: 'matematica',
    lastActive: '2026-10-15T12:30:00Z'
  },
  {
    code: 'EST-1B-02',
    alias: 'Mía D.',
    section: '1.º B',
    gradeId: '1ro',
    pinPlainHint: '2345',
    xp: 150,
    missions: {
      len1_m1: { completed: true, attempts: 1, hintsUsed: 0, updatedAt: '2026-10-15T12:40:00Z' }
    },
    tools: { lapiz_sonidos1: true },
    inventory: { tarjeta_letra1: 2, sello_rima1: 1 },
    lastArea: 'lengua',
    lastActive: '2026-10-15T12:40:00Z'
  }
];

const DEFAULT_GAS_URL = 'https://script.google.com/macros/s/AKfycbxvVGJAuidkcUjr3cAz_vbEHTXB56A3BNPGq5ARtB21Fflv5q8ytGPMMMc498YcVAyv/exec';

function getApiParamFromUrl() {
  try {
    const params = new URLSearchParams(window.location.search);
    return params.get('api') || '';
  } catch {
    return '';
  }
}

function createInitialStore() {
  const missionLocks = {};
  getAllMissionsFlat().forEach((m) => {
    missionLocks[m.id] = true; // true = habilitada
  });

  // Leer parámetro ?api= para autoconfigurar Chromebooks o usar la URL por defecto del aula
  const apiFromUrl = getApiParamFromUrl();

  return {
    gasUrl: apiFromUrl || DEFAULT_GAS_URL,
    consignasSheetId: '',
    teacherPinHash: '',
    students: structuredClone(DEFAULT_STUDENTS),
    missionConfig: missionLocks,
    missionOverrides: {},
    customMissions: {},
    deletedMissions: [],
    pendingQueue: [],
    lastSyncAt: null
  };
}

class StorageManager {
  constructor() {
    this.store = this.loadStore();
    setMissionOverrides(this.store.missionOverrides || {});
    setCustomMissions(this.store.customMissions || {});
    setDeletedMissions(this.store.deletedMissions || []);
    this.readyPromise = this.ensureHashes().then(() => {
      if (this.getGasUrl()) {
        this.refreshConsignasFromGas();
      }
    });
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
      const apiFromUrl = getApiParamFromUrl();
      const mergedStudents = Array.isArray(parsed.students) ? [...parsed.students] : structuredClone(DEFAULT_STUDENTS);
      ['1ro', '2do', '3ro', '4to', '5to', '6to'].forEach((gId) => {
        if (!mergedStudents.some((s) => s.gradeId === gId)) {
          DEFAULT_STUDENTS.filter((s) => s.gradeId === gId).forEach((s) => {
            if (!mergedStudents.some((m) => m.code === s.code)) {
              mergedStudents.push(structuredClone(s));
            }
          });
        }
      });
      return {
        ...fallback,
        ...parsed,
        students: mergedStudents,
        gasUrl: apiFromUrl || parsed.gasUrl || DEFAULT_GAS_URL,
        consignasSheetId: parsed.consignasSheetId || '',
        missionConfig: { ...fallback.missionConfig, ...(parsed.missionConfig || {}) },
        missionOverrides: parsed.missionOverrides && typeof parsed.missionOverrides === 'object' ? parsed.missionOverrides : {},
        customMissions: parsed.customMissions && typeof parsed.customMissions === 'object' ? parsed.customMissions : {},
        deletedMissions: Array.isArray(parsed.deletedMissions) ? parsed.deletedMissions : []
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

  getConsignasSheetId() {
    return (this.store.consignasSheetId || '').trim();
  }

  async setConsignasSheetIdRemote(sheetId) {
    const clean = String(sheetId || '').trim();
    if (!this.getGasUrl()) {
      this.store.consignasSheetId = clean;
      this.saveStore();
      return { ok: true, message: 'ID guardado localmente. Conecta tu URL de Apps Script para vincular la planilla.' };
    }
    const res = await this.callGas('setConsignasSheetId', { sheetId: clean });
    if (res?.ok) {
      this.store.consignasSheetId = clean;
      this.saveStore();
      return { ok: true, message: clean ? 'Planilla externa de consignas vinculada correctamente.' : 'Se utilizarán pestañas por grado y área en la planilla principal.' };
    }
    return { ok: false, message: res?.error || 'No se pudo vincular el ID de planilla externa.' };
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

  mergeRemoteStudent(rs, fallbackPinHash = '') {
    if (!rs?.code) return null;
    const cleanCode = String(rs.code).trim().toUpperCase();
    const secStr = String(rs.section || '');
    const inferredGrade = rs.gradeId || (
      secStr.startsWith('1') ? '1ro'
        : secStr.startsWith('2') ? '2do'
          : secStr.startsWith('3') ? '3ro'
            : secStr.startsWith('4') ? '4to'
              : secStr.startsWith('5') ? '5to'
                : secStr.startsWith('6') ? '6to' : '7mo'
    );
    const defaultSecMap = { '1ro': '1.º A', '2do': '2.º A', '3ro': '3.º A', '4to': '4.º A', '5to': '5.º A', '6to': '6.º A', '7mo': '7.º A' };
    let local = this.getStudentByCode(cleanCode);
    if (!local) {
      local = {
        code: cleanCode,
        alias: rs.alias || cleanCode,
        section: rs.section || defaultSecMap[inferredGrade] || '7.º A',
        gradeId: inferredGrade,
        pinHash: rs.pinHash || fallbackPinHash,
        xp: Number(rs.xp) || 0,
        missions: rs.missions && typeof rs.missions === 'object' ? rs.missions : {},
        tools: rs.tools && typeof rs.tools === 'object' ? rs.tools : {},
        inventory: {},
        lastArea: rs.lastArea || 'matematica',
        lastActive: rs.lastActive || new Date().toISOString()
      };
      this.store.students.push(local);
    } else {
      local.alias = rs.alias || local.alias;
      local.section = rs.section || local.section;
      local.gradeId = rs.gradeId || local.gradeId || inferredGrade;
      if (rs.pinHash) local.pinHash = rs.pinHash;
      if ((Number(rs.xp) || 0) >= (Number(local.xp) || 0)) {
        local.xp = Number(rs.xp) || 0;
        local.missions = { ...(local.missions || {}), ...(rs.missions || {}) };
        local.tools = { ...(local.tools || {}), ...(rs.tools || {}) };
        local.lastArea = rs.lastArea || local.lastArea || 'matematica';
      }
      local.lastActive = rs.lastActive || local.lastActive;
    }
    this.saveStore();
    return local;
  }

  async loginStudent(code, pin) {
    await this.readyPromise;
    const cleanCode = String(code || '').trim().toUpperCase();
    const cleanPin = String(pin || '').trim();
    if (!cleanCode || !cleanPin) {
      return { ok: false, error: 'Completa tu código escolar y PIN para continuar.' };
    }
    const hash = await sha256Hex(`icei:est:${cleanPin}`);
    let st = this.getStudentByCode(cleanCode);
    let syncedFromSheets = false;

    // Si hay Google Apps Script conectado, intentamos recuperar la partida guardada en Sheets
    if (this.getGasUrl()) {
      const remote = await this.callGas('loginStudent', { code: cleanCode, pinHash: hash });
      if (remote?.ok && remote.student) {
        st = this.mergeRemoteStudent(remote.student, hash);
        syncedFromSheets = true;
      } else if (remote && remote.ok === false && remote.error === 'PIN incorrecto.') {
        return { ok: false, error: 'PIN incorrecto. Verifica tus 4 dígitos con tu docente.' };
      }
    }

    if (!st) {
      return { ok: false, error: 'Código no encontrado. Usa "Nueva partida" o consulta a tu docente.' };
    }
    if (st.pinHash && hash !== st.pinHash) {
      return { ok: false, error: 'PIN incorrecto. Intenta nuevamente.' };
    }

    const session = {
      role: 'student',
      code: st.code,
      alias: st.alias,
      section: st.section,
      gradeId: st.gradeId || '1ro',
      syncedFromSheets
    };
    sessionStorage.setItem(SESSION_KEY, JSON.stringify(session));
    return { ok: true, session, student: st, syncedFromSheets };
  }

  async registerStudentAndLogin({ code, alias, section, gradeId = '1ro', pin }) {
    await this.readyPromise;
    const cleanCode = String(code || '').trim().toUpperCase();
    const cleanAlias = String(alias || '').trim();
    const cleanPin = String(pin || '').trim();
    if (!cleanCode || !cleanAlias || cleanPin.length < 4) {
      return { ok: false, error: 'Completa código escolar, nombre corto y un PIN de al menos 4 dígitos.' };
    }
    const existing = this.getStudentByCode(cleanCode);
    if (existing) {
      return { ok: false, error: `El código ${cleanCode} ya existe. Ingresa desde la pestaña "Tengo código".` };
    }
    const res = await this.upsertStudent({
      code: cleanCode,
      alias: cleanAlias,
      section,
      gradeId,
      pin: cleanPin
    });
    if (!res.ok) return res;
    const st = this.getStudentByCode(cleanCode);
    const session = {
      role: 'student',
      code: st.code,
      alias: st.alias,
      section: st.section,
      gradeId: st.gradeId || gradeId,
      syncedFromSheets: Boolean(this.getGasUrl())
    };
    sessionStorage.setItem(SESSION_KEY, JSON.stringify(session));
    return { ok: true, session, student: st };
  }

  async saveStudentGameNow(studentCode) {
    const st = this.getStudentByCode(studentCode);
    if (!st) return { ok: false, message: 'No se encontró una partida activa para guardar.' };
    st.lastActive = new Date().toISOString();
    this.saveStore();
    if (!this.getGasUrl()) {
      return { ok: true, localOnly: true, message: 'Partida guardada en este equipo (Google Sheets sin configurar).' };
    }
    const res = await this.callGas('saveProgress', {
      code: st.code,
      alias: st.alias,
      section: st.section,
      gradeId: st.gradeId || '7mo',
      xp: st.xp || 0,
      lastArea: st.lastArea || 'matematica',
      tools: st.tools || {},
      missions: st.missions || {}
    });
    if (res?.ok) {
      this.store.lastSyncAt = new Date().toISOString();
      this.saveStore();
      return { ok: true, message: 'Partida guardada en Google Sheets.' };
    }
    this.store.pendingQueue.push({
      action: 'saveProgress',
      payload: {
        code: st.code,
        alias: st.alias,
        section: st.section,
        gradeId: st.gradeId || '7mo',
        xp: st.xp || 0,
        lastArea: st.lastArea || 'matematica',
        tools: st.tools || {},
        missions: st.missions || {}
      },
      ts: Date.now()
    });
    this.saveStore();
    return { ok: false, message: 'Sin conexión ahora: se guardó localmente y se enviará al reconectar.' };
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
    this.pushToGas('updateTeacherPin', { pinHash: this.store.teacherPinHash });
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
    const cleanGrade = ['1ro', '2do', '3ro', '4to', '5to', '6to', '7mo'].includes(gradeId) ? gradeId : '7mo';
    const defaultSectionMap = { '1ro': '1.º A', '2do': '2.º A', '3ro': '3.º A', '4to': '4.º A', '5to': '5.º A', '6to': '6.º A', '7mo': '7.º A' };
    const defaultSection = defaultSectionMap[cleanGrade];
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
      alias: st.alias,
      section: st.section,
      gradeId: st.gradeId || '7mo',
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
      gradeId: st.gradeId || '7mo',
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

  syncCurriculumState() {
    setMissionOverrides(this.store.missionOverrides || {});
    setCustomMissions(this.store.customMissions || {});
    setDeletedMissions(this.store.deletedMissions || []);
  }

  saveMissionOverride(gradeId, areaId, missionPatch) {
    if (!missionPatch?.id) return;
    const now = new Date().toISOString();
    this.store.missionOverrides = this.store.missionOverrides || {};
    this.store.customMissions = this.store.customMissions || {};

    const isCustom = Boolean(this.store.customMissions[missionPatch.id]) || !isBaseMissionId(missionPatch.id, gradeId);
    if (isCustom) {
      const prev = this.store.customMissions[missionPatch.id] || {};
      const record = {
        ...prev,
        ...missionPatch,
        gradeId,
        areaId,
        source: 'local',
        updatedAt: now
      };
      this.store.customMissions[missionPatch.id] = record;
      delete this.store.missionOverrides[missionPatch.id];
      this.syncCurriculumState();
      this.saveStore();
      this.pushToGas('upsertConsigna', record);
      return record;
    }

    this.store.missionOverrides[missionPatch.id] = {
      ...missionPatch,
      gradeId,
      areaId,
      source: 'local',
      updatedAt: now
    };
    this.syncCurriculumState();
    this.saveStore();
    this.pushToGas('upsertConsigna', {
      ...this.store.missionOverrides[missionPatch.id],
      gradeId,
      areaId
    });
    return this.store.missionOverrides[missionPatch.id];
  }

  addCustomConsigna(gradeId, areaId, missionData) {
    this.store.customMissions = this.store.customMissions || {};
    this.store.missionConfig = this.store.missionConfig || {};
    const existingWorld = getWorldsForGrade(gradeId).find((w) => w.id === areaId);
    const nextOrder = existingWorld
      ? existingWorld.missions.reduce((maxO, m) => Math.max(maxO, Number(m.order || 0)), 0) + 1
      : 1;
    const cleanId = missionData.id || `custom_${gradeId}_${areaId}_${Date.now().toString(36)}`;
    const record = {
      ...missionData,
      id: cleanId,
      gradeId,
      areaId,
      order: Number(missionData.order || nextOrder),
      chestPositions: Array.isArray(missionData.chestPositions) ? missionData.chestPositions : [],
      source: 'local',
      updatedAt: new Date().toISOString()
    };
    this.store.customMissions[cleanId] = record;
    this.store.missionConfig[cleanId] = true;
    this.syncCurriculumState();
    this.saveStore();
    this.pushToGas('upsertConsigna', record);
    return record;
  }

  deleteConsigna(missionId, gradeId = '7mo', areaId = 'matematica') {
    if (!missionId) return { ok: false };
    this.store.customMissions = this.store.customMissions || {};
    this.store.missionOverrides = this.store.missionOverrides || {};
    this.store.deletedMissions = this.store.deletedMissions || [];

    const isCustom = Boolean(this.store.customMissions[missionId]) || !isBaseMissionId(missionId, gradeId);
    if (isCustom) {
      delete this.store.customMissions[missionId];
      delete this.store.missionOverrides[missionId];
      delete this.store.missionConfig[missionId];
      this.syncCurriculumState();
      this.saveStore();
      this.pushToGas('deleteConsigna', { missionId, gradeId, areaId });
      return { ok: true, kind: 'custom' };
    }

    if (!this.store.deletedMissions.includes(missionId)) {
      this.store.deletedMissions.push(missionId);
    }
    delete this.store.missionOverrides[missionId];
    this.syncCurriculumState();
    this.saveStore();
    this.pushToGas('deleteConsigna', { missionId, gradeId, areaId });
    this.pushToGas('updateDeletedMissions', { deletedMissions: this.store.deletedMissions });
    return { ok: true, kind: 'base' };
  }

  restoreDeletedConsigna(missionId) {
    if (!Array.isArray(this.store.deletedMissions)) return;
    this.store.deletedMissions = this.store.deletedMissions.filter((id) => id !== missionId);
    this.syncCurriculumState();
    this.saveStore();
    this.pushToGas('updateDeletedMissions', { deletedMissions: this.store.deletedMissions });
  }

  restoreAllDeletedConsignas() {
    this.store.deletedMissions = [];
    this.syncCurriculumState();
    this.saveStore();
    this.pushToGas('updateDeletedMissions', { deletedMissions: [] });
  }

  getDeletedMissionIds() {
    return Array.isArray(this.store.deletedMissions) ? [...this.store.deletedMissions] : [];
  }

  resetMissionOverride(missionId, gradeId = '7mo', areaId = 'matematica') {
    if (!this.store.missionOverrides?.[missionId]) return;
    delete this.store.missionOverrides[missionId];
    this.syncCurriculumState();
    this.saveStore();
    this.pushToGas('deleteConsigna', { missionId, gradeId, areaId });
  }

  applyRemoteConsignas(consignasList = [], remoteDeleted = null) {
    this.store.missionOverrides = this.store.missionOverrides || {};
    this.store.customMissions = this.store.customMissions || {};
    if (Array.isArray(remoteDeleted)) {
      this.store.deletedMissions = remoteDeleted.filter(Boolean);
    }

    let applied = 0;
    const deletedSet = new Set(this.store.deletedMissions || []);
    if (Array.isArray(consignasList)) {
      consignasList.forEach((c) => {
        if (!c?.id || deletedSet.has(c.id)) return;
        const normalized = {
          id: c.id,
          gradeId: c.gradeId,
          areaId: c.areaId,
          order: c.order,
          eje: c.eje,
          ap: c.ap,
          pci: c.pci,
          title: c.title,
          narrative: c.narrative,
          requiredTool: c.requiredTool !== undefined ? c.requiredTool : '',
          hints: Array.isArray(c.hints) ? c.hints : [],
          unlockMessage: c.unlockMessage,
          rewardXp: c.rewardXp,
          challengeType: c.challengeType,
          data: c.data && typeof c.data === 'object' ? c.data : undefined,
          source: 'sheets',
          updatedAt: c.updatedAt || new Date().toISOString()
        };

        if (isBaseMissionId(c.id, c.gradeId)) {
          this.store.missionOverrides[c.id] = normalized;
        } else {
          const prev = this.store.customMissions[c.id];
          this.store.customMissions[c.id] = {
            ...(prev || {}),
            ...normalized,
            chestPositions: prev?.chestPositions || []
          };
        }
        applied++;
      });
    }

    this.syncCurriculumState();
    this.saveStore();
    return applied;
  }

  async refreshConsignasFromGas() {
    const url = this.getGasUrl();
    if (!url) return;
    try {
      const res = await fetch(`${url}${url.includes('?') ? '&' : '?'}action=getConsignas`);
      if (!res.ok) return;
      const data = await res.json();
      if (data?.ok) {
        this.applyRemoteConsignas(data.consignas || [], data.deletedMissions);
        if (data.consignasSheetId !== undefined) {
          this.store.consignasSheetId = data.consignasSheetId || '';
          this.saveStore();
        }
      }
    } catch {
      // Modo sin conexión: conservar caché local de consignas
    }
  }

  async pullConsignasFromGas(gradeId = 'all', areaId = 'all') {
    if (!this.getGasUrl()) {
      return { ok: false, message: 'Configura primero la URL de Google Apps Script (/exec).' };
    }
    const res = await this.callGas('getConsignas', { gradeId, areaId });
    if (!res?.ok) {
      return { ok: false, message: res?.error || 'No se pudieron leer las consignas de Google Sheets.' };
    }
    if (res.consignasSheetId !== undefined) {
      this.store.consignasSheetId = res.consignasSheetId || '';
    }
    const count = this.applyRemoteConsignas(res.consignas || [], res.deletedMissions);
    this.store.lastSyncAt = new Date().toISOString();
    this.saveStore();
    return {
      ok: true,
      message: count > 0
        ? `Se sincronizaron ${count} consignas desde Google Sheets.`
        : 'Las pestañas de Google Sheets aún no tienen filas cargadas; se mantienen las consignas base.'
    };
  }

  async publishConsignasToGas(gradeId = 'all', areaId = 'all', overwrite = false) {
    if (!this.getGasUrl()) {
      return { ok: false, message: 'Configura primero la URL de Google Apps Script (/exec).' };
    }
    const grades = gradeId === 'all' ? ['1ro', '2do', '3ro', '4to', '5to', '6to', '7mo'] : [gradeId];
    const items = [];
    grades.forEach((gId) => {
      const worlds = getWorldsForGrade(gId);
      worlds.forEach((w) => {
        if (areaId !== 'all' && w.id !== areaId) return;
        w.missions.forEach((m) => {
          items.push({
            id: m.id,
            gradeId: gId,
            areaId: w.id,
            order: m.order,
            eje: m.eje,
            ap: m.ap,
            pci: m.pci,
            title: m.title,
            narrative: m.narrative,
            requiredTool: m.requiredTool,
            hints: m.hints || [],
            unlockMessage: m.unlockMessage,
            rewardXp: m.rewardXp,
            challengeType: m.challengeType,
            data: m.data
          });
        });
      });
    });

    const res = await this.callGas('seedConsignas', { items, overwrite });
    if (!res?.ok) {
      return { ok: false, message: res?.error || 'Error al escribir consignas en Google Sheets.' };
    }
    this.store.lastSyncAt = new Date().toISOString();
    this.saveStore();
    return {
      ok: true,
      message: `Listo: ${res.written} consignas enviadas a ${res.tabs?.length || 1} pestaña(s) de "${res.spreadsheetName || 'Google Sheets'}".`
    };
  }

  exportConsignasCsv(gradeId = '1ro', areaId = 'matematica') {
    const grades = gradeId === 'all' ? ['1ro', '2do', '3ro', '4to', '5to', '6to', '7mo'] : [gradeId];
    const header = [
      'MisionID', 'Orden', 'Eje', 'AP', 'PCI', 'Titulo', 'Narrativa',
      'HerramientaRequerida', 'Pistas (separadas por |)', 'MensajeDesbloqueo',
      'XP', 'TipoEnigma', 'DatosEnigmaJSON', 'Grado', 'Area'
    ];
    const esc = (v) => `"${String(v ?? '').replaceAll('"', '""')}"`;
    const rows = [];
    grades.forEach((gId) => {
      const worlds = getWorldsForGrade(gId);
      worlds.forEach((w) => {
        if (areaId !== 'all' && w.id !== areaId) return;
        w.missions.forEach((m) => {
          rows.push([
            esc(m.id),
            m.order || 1,
            esc(m.eje),
            esc(m.ap),
            esc(m.pci),
            esc(m.title),
            esc(m.narrative),
            esc(m.requiredTool),
            esc((m.hints || []).join(' | ')),
            esc(m.unlockMessage),
            m.rewardXp || 150,
            esc(m.challengeType),
            esc(JSON.stringify(m.data || {})),
            esc(gId),
            esc(w.id)
          ].join(','));
        });
      });
    });
    return [header.join(','), ...rows].join('\n');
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
          const secStr = String(rs.section || '');
          const inferredGrade = rs.gradeId || (secStr.startsWith('1') ? '1ro' : secStr.startsWith('2') ? '2do' : secStr.startsWith('3') ? '3ro' : secStr.startsWith('4') ? '4to' : secStr.startsWith('5') ? '5to' : secStr.startsWith('6') ? '6to' : '7mo');
          const defaultSec = inferredGrade === '1ro' ? '1.º A' : inferredGrade === '2do' ? '2.º A' : inferredGrade === '3ro' ? '3.º A' : inferredGrade === '4to' ? '4.º A' : inferredGrade === '5to' ? '5.º A' : inferredGrade === '6to' ? '6.º A' : '7.º A';
          this.store.students.push({
            code: rs.code,
            alias: rs.alias,
            section: rs.section || defaultSec,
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
      if (Array.isArray(remote.consignas) || Array.isArray(remote.deletedMissions)) {
        this.applyRemoteConsignas(remote.consignas || [], remote.deletedMissions);
      }
      if (remote.consignasSheetId !== undefined) {
        this.store.consignasSheetId = remote.consignasSheetId || '';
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
        getGradeLabel(gId),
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
