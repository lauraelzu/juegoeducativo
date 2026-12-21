/**
 * ICEICRAFT · Google Apps Script Backend (Code.gs) v2.0
 * Conecta el videojuego estático (GitHub Pages) con Google Sheets:
 * - Progreso de estudiantes, configuración de misiones y PIN docente.
 * - Consignas separadas del código en pestañas por Grado y Área
 *   (ej. "1ro - Lengua", "2do - Matemática", "3ro - Ambiente, Cultura y Tecnología", "7mo - Ética")
 *   o en una planilla externa opcional indicada en DocenteConfig (CONSIGNAS_SHEET_ID).
 *
 * Pasos de despliegue:
 * 1. Crea una hoja nueva en Google Sheets (ej. "ICEICRAFT Datos y Consignas").
 * 2. Ve a Extensiones -> Apps Script y pega este archivo completo.
 * 3. Haz clic en Implementar -> Nueva implementación -> Tipo: Aplicación web.
 * 4. Ejecutar como: "Yo" | Quién tiene acceso: "Cualquier usuario".
 * 5. Copia la URL /exec y pégala en el Panel Docente de ICEICRAFT.
 */

const SHEET_STUDENTS = 'Estudiantes';
const SHEET_PROGRESS = 'Progreso';
const SHEET_MISSIONS = 'MisionesConfig';
const SHEET_TEACHER = 'DocenteConfig';

const GRADE_IDS = ['1ro', '2do', '3ro', '4to', '5to', '6to', '7mo'];
const AREA_TAB_LABELS = {
  matematica: 'Matemática',
  lengua: 'Lengua',
  ambiente: 'Ambiente, Cultura y Tecnología',
  naturales: 'Naturales',
  sociales: 'Sociales',
  etica: 'Ética'
};

const CONSIGNAS_HEADERS = [
  'MisionID',
  'Orden',
  'Eje',
  'AP',
  'PCI',
  'Titulo',
  'Narrativa',
  'HerramientaRequerida',
  'Pistas (separadas por |)',
  'MensajeDesbloqueo',
  'XP',
  'TipoEnigma',
  'DatosEnigmaJSON',
  'Actualizado'
];

function ensureSheets_() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();

  let stSheet = ss.getSheetByName(SHEET_STUDENTS);
  if (!stSheet) {
    stSheet = ss.insertSheet(SHEET_STUDENTS);
    stSheet.appendRow(['Codigo', 'Alias', 'Seccion', 'PinHash', 'XP', 'UltimaArea', 'ToolsJSON', 'MissionsJSON', 'UltimaActividad', 'Grado']);
    stSheet.setFrozenRows(1);
  }

  let prSheet = ss.getSheetByName(SHEET_PROGRESS);
  if (!prSheet) {
    prSheet = ss.insertSheet(SHEET_PROGRESS);
    prSheet.appendRow(['Timestamp', 'Codigo', 'Alias', 'Seccion', 'MisionID', 'AreaID', 'Eje', 'XP', 'Intentos', 'PistasUsadas', 'Grado']);
    stSheet.setFrozenRows(1);
    prSheet.setFrozenRows(1);
  }

  let msSheet = ss.getSheetByName(SHEET_MISSIONS);
  if (!msSheet) {
    msSheet = ss.insertSheet(SHEET_MISSIONS);
    msSheet.appendRow(['MisionID', 'Habilitada', 'Actualizado']);
    msSheet.setFrozenRows(1);
  }

  let tcSheet = ss.getSheetByName(SHEET_TEACHER);
  if (!tcSheet) {
    tcSheet = ss.insertSheet(SHEET_TEACHER);
    tcSheet.appendRow(['Clave', 'Valor']);
    // Hash SHA-256 de "icei:docente:2026" para acceso inicial seguro
    const defaultHash = sha256Hex_('icei:docente:2026');
    tcSheet.appendRow(['TEACHER_PIN_HASH', defaultHash]);
    tcSheet.appendRow(['CONSIGNAS_SHEET_ID', '']);
    tcSheet.setFrozenRows(1);
  }

  return { ss, stSheet, prSheet, msSheet, tcSheet };
}

function getTeacherConfigValue_(tcSheet, key) {
  const rows = tcSheet.getDataRange().getValues();
  for (let i = 1; i < rows.length; i++) {
    if (String(rows[i][0]) === key) {
      return String(rows[i][1] || '').trim();
    }
  }
  return '';
}

function setTeacherConfigValue_(tcSheet, key, value) {
  const rows = tcSheet.getDataRange().getValues();
  for (let i = 1; i < rows.length; i++) {
    if (String(rows[i][0]) === key) {
      tcSheet.getRange(i + 1, 2).setValue(String(value || '').trim());
      return;
    }
  }
  tcSheet.appendRow([key, String(value || '').trim()]);
}

function readDeletedMissions_(env) {
  const raw = getTeacherConfigValue_(env.tcSheet, 'DELETED_MISSIONS_JSON');
  if (!raw) return [];
  try {
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch (e) {
    return [];
  }
}

function getConsignasSpreadsheet_(env) {
  const extId = getTeacherConfigValue_(env.tcSheet, 'CONSIGNAS_SHEET_ID');
  if (extId) {
    try {
      return SpreadsheetApp.openById(extId);
    } catch (e) {
      // Si el ID externo falla, usar la planilla activa
      return env.ss;
    }
  }
  return env.ss;
}

function getConsignasTabName_(gradeId, areaId) {
  const g = GRADE_IDS.indexOf(gradeId) >= 0 ? gradeId : '7mo';
  const a = AREA_TAB_LABELS[areaId] || 'Matemática';
  return g + ' - ' + a;
}

function ensureConsignasTab_(ss, gradeId, areaId) {
  const tabName = getConsignasTabName_(gradeId, areaId);
  let sheet = ss.getSheetByName(tabName);
  if (!sheet) {
    sheet = ss.insertSheet(tabName);
    sheet.appendRow(CONSIGNAS_HEADERS);
    sheet.setFrozenRows(1);
    const headerRange = sheet.getRange(1, 1, 1, CONSIGNAS_HEADERS.length);
    headerRange.setBackground('#0f172a').setFontColor('#f8fafc').setFontWeight('bold');
    sheet.setColumnWidth(6, 220); // Titulo
    sheet.setColumnWidth(7, 340); // Narrativa
    sheet.setColumnWidth(9, 320); // Pistas
    sheet.setColumnWidth(13, 380); // DatosEnigmaJSON
  }
  return sheet;
}

function sha256Hex_(input) {
  const rawHash = Utilities.computeDigest(Utilities.DigestAlgorithm.SHA_256, input, Utilities.Charset.UTF_8);
  return rawHash.map(function (b) {
    const v = (b < 0 ? b + 256 : b).toString(16);
    return v.length === 1 ? '0' + v : v;
  }).join('');
}

function jsonOut_(obj) {
  return ContentService
    .createTextOutput(JSON.stringify(obj))
    .setMimeType(ContentService.MimeType.JSON);
}

function doGet(e) {
  const action = (e && e.parameter && e.parameter.action) || 'ping';
  const env = ensureSheets_();

  if (action === 'ping') {
    const cSs = getConsignasSpreadsheet_(env);
    return jsonOut_({
      ok: true,
      sheetName: env.ss.getName(),
      consignasSheetName: cSs.getName(),
      version: 'ICEICRAFT-GS-2.0'
    });
  }

  if (action === 'getClassData') {
    return jsonOut_(buildClassData_(env));
  }

  if (action === 'getConsignas') {
    const gradeId = (e && e.parameter && e.parameter.gradeId) || 'all';
    const areaId = (e && e.parameter && e.parameter.areaId) || 'all';
    return jsonOut_({
      ok: true,
      consignas: readConsignas_(env, gradeId, areaId),
      deletedMissions: readDeletedMissions_(env),
      consignasSheetId: getTeacherConfigValue_(env.tcSheet, 'CONSIGNAS_SHEET_ID')
    });
  }

  if (action === 'getStudent') {
    const code = String((e && e.parameter && e.parameter.code) || '').trim().toUpperCase();
    const found = findStudentRow_(env.stSheet, code);
    if (!found) return jsonOut_({ ok: false, error: 'Estudiante no encontrado' });
    return jsonOut_({ ok: true, student: found });
  }

  return jsonOut_({ ok: false, error: 'Acción GET desconocida' });
}

function doPost(e) {
  const env = ensureSheets_();
  let body = {};
  try {
    body = JSON.parse((e && e.postData && e.postData.contents) || '{}');
  } catch (err) {
    return jsonOut_({ ok: false, error: 'JSON inválido' });
  }

  const action = body.action;
  const payload = body.payload || {};

  if (action === 'loginTeacher') {
    const expectedHash = getTeacherConfigValue_(env.tcSheet, 'TEACHER_PIN_HASH');
    return jsonOut_({ ok: Boolean(expectedHash && payload.pinHash === expectedHash) });
  }

  if (action === 'updateTeacherPin') {
    if (!payload.pinHash) return jsonOut_({ ok: false, error: 'Falta pinHash' });
    setTeacherConfigValue_(env.tcSheet, 'TEACHER_PIN_HASH', payload.pinHash);
    return jsonOut_({ ok: true });
  }

  if (action === 'setConsignasSheetId') {
    const id = String(payload.sheetId || '').trim();
    if (id) {
      try {
        SpreadsheetApp.openById(id);
      } catch (err) {
        return jsonOut_({ ok: false, error: 'No se pudo abrir la planilla externa. Verifica el ID y los permisos.' });
      }
    }
    setTeacherConfigValue_(env.tcSheet, 'CONSIGNAS_SHEET_ID', id);
    return jsonOut_({ ok: true, consignasSheetId: id });
  }

  if (action === 'loginStudent') {
    const code = String(payload.code || '').trim().toUpperCase();
    const found = findStudentRow_(env.stSheet, code);
    if (!found) {
      return jsonOut_({ ok: false, error: 'Código no encontrado en Google Sheets.' });
    }
    if (found.pinHash && payload.pinHash && found.pinHash !== payload.pinHash) {
      return jsonOut_({ ok: false, error: 'PIN incorrecto.' });
    }
    return jsonOut_({ ok: true, student: found });
  }

  if (action === 'upsertStudent') {
    upsertStudentRow_(env.stSheet, payload);
    return jsonOut_({ ok: true });
  }

  if (action === 'saveProgress') {
    upsertStudentRow_(env.stSheet, payload);
    if (payload.missionId) {
      env.prSheet.appendRow([
        new Date().toISOString(),
        payload.code || '',
        payload.alias || '',
        payload.section || '',
        payload.missionId || '',
        payload.areaId || '',
        payload.eje || '',
        Number(payload.xp || 0),
        Number(payload.attempts || 1),
        Number(payload.hintsUsed || 0),
        payload.gradeId || ''
      ]);
    }
    return jsonOut_({ ok: true });
  }

  if (action === 'updateMissionConfig') {
    const rows = env.msSheet.getDataRange().getValues();
    let foundRow = -1;
    for (let i = 1; i < rows.length; i++) {
      if (rows[i][0] === payload.missionId) {
        foundRow = i + 1;
        break;
      }
    }
    const now = new Date().toISOString();
    if (foundRow > 0) {
      env.msSheet.getRange(foundRow, 2, 1, 2).setValues([[Boolean(payload.enabled), now]]);
    } else {
      env.msSheet.appendRow([payload.missionId, Boolean(payload.enabled), now]);
    }
    return jsonOut_({ ok: true });
  }

  if (action === 'getConsignas') {
    return jsonOut_({
      ok: true,
      consignas: readConsignas_(env, payload.gradeId || 'all', payload.areaId || 'all'),
      deletedMissions: readDeletedMissions_(env),
      consignasSheetId: getTeacherConfigValue_(env.tcSheet, 'CONSIGNAS_SHEET_ID')
    });
  }

  if (action === 'updateDeletedMissions') {
    const list = Array.isArray(payload.deletedMissions) ? payload.deletedMissions : [];
    setTeacherConfigValue_(env.tcSheet, 'DELETED_MISSIONS_JSON', JSON.stringify(list));
    return jsonOut_({ ok: true, deletedMissions: list });
  }

  if (action === 'upsertConsigna') {
    const cSs = getConsignasSpreadsheet_(env);
    const saved = upsertConsignaRow_(cSs, payload, true);
    return jsonOut_({ ok: saved, tabName: getConsignasTabName_(payload.gradeId, payload.areaId) });
  }

  if (action === 'seedConsignas') {
    const items = Array.isArray(payload.items) ? payload.items : [];
    const overwrite = Boolean(payload.overwrite);
    const cSs = getConsignasSpreadsheet_(env);
    let count = 0;
    const tabsTouched = {};
    for (let i = 0; i < items.length; i++) {
      const item = items[i];
      if (!item || !item.id) continue;
      const didWrite = upsertConsignaRow_(cSs, item, overwrite);
      if (didWrite) count++;
      tabsTouched[getConsignasTabName_(item.gradeId, item.areaId)] = true;
    }
    return jsonOut_({
      ok: true,
      written: count,
      tabs: Object.keys(tabsTouched),
      spreadsheetName: cSs.getName()
    });
  }

  if (action === 'deleteConsigna') {
    const cSs = getConsignasSpreadsheet_(env);
    const deleted = deleteConsignaRow_(cSs, payload.missionId || payload.id, payload.gradeId, payload.areaId);
    return jsonOut_({ ok: true, deleted: deleted });
  }

  if (action === 'getClassData') {
    return jsonOut_(buildClassData_(env));
  }

  return jsonOut_({ ok: false, error: 'Acción POST desconocida' });
}

function upsertConsignaRow_(ss, item, overwrite) {
  const missionId = String(item.id || item.missionId || '').trim();
  if (!missionId) return false;

  const gradeId = item.gradeId || '7mo';
  const areaId = item.areaId || 'matematica';
  const sheet = ensureConsignasTab_(ss, gradeId, areaId);
  const rows = sheet.getDataRange().getValues();

  let rowIndex = -1;
  for (let i = 1; i < rows.length; i++) {
    if (String(rows[i][0]).trim() === missionId) {
      rowIndex = i + 1;
      break;
    }
  }

  if (rowIndex > 0 && !overwrite) {
    return false;
  }

  const hintsStr = Array.isArray(item.hints) ? item.hints.join(' | ') : String(item.hints || '');
  const dataJson = typeof item.data === 'string'
    ? item.data
    : JSON.stringify(item.data || {}, null, 2);
  const now = new Date().toISOString();

  const rowValues = [
    missionId,
    Number(item.order || 1),
    String(item.eje || ''),
    String(item.ap || ''),
    String(item.pci || ''),
    String(item.title || ''),
    String(item.narrative || ''),
    String(item.requiredTool || ''),
    hintsStr,
    String(item.unlockMessage || ''),
    Number(item.rewardXp || 150),
    String(item.challengeType || ''),
    dataJson,
    now
  ];

  if (rowIndex > 0) {
    sheet.getRange(rowIndex, 1, 1, rowValues.length).setValues([rowValues]);
  } else {
    sheet.appendRow(rowValues);
  }
  return true;
}

function deleteConsignaRow_(ss, missionId, gradeId, areaId) {
  if (!missionId) return false;
  const grades = gradeId && gradeId !== 'all' ? [gradeId] : GRADE_IDS;
  const areas = areaId && areaId !== 'all' ? [areaId] : Object.keys(AREA_TAB_LABELS);

  for (let g = 0; g < grades.length; g++) {
    for (let a = 0; a < areas.length; a++) {
      const sheet = ss.getSheetByName(getConsignasTabName_(grades[g], areas[a]));
      if (!sheet) continue;
      const rows = sheet.getDataRange().getValues();
      for (let i = 1; i < rows.length; i++) {
        if (String(rows[i][0]).trim() === String(missionId).trim()) {
          sheet.deleteRow(i + 1);
          return true;
        }
      }
    }
  }
  return false;
}

function readConsignas_(env, gradeFilter, areaFilter) {
  const cSs = getConsignasSpreadsheet_(env);
  const grades = gradeFilter && gradeFilter !== 'all' ? [gradeFilter] : GRADE_IDS;
  const areas = areaFilter && areaFilter !== 'all' ? [areaFilter] : Object.keys(AREA_TAB_LABELS);
  const result = [];

  for (let g = 0; g < grades.length; g++) {
    for (let a = 0; a < areas.length; a++) {
      const tabName = getConsignasTabName_(grades[g], areas[a]);
      const sheet = cSs.getSheetByName(tabName);
      if (!sheet) continue;

      const rows = sheet.getDataRange().getValues();
      for (let i = 1; i < rows.length; i++) {
        const r = rows[i];
        const id = String(r[0] || '').trim();
        if (!id) continue;

        const hintsRaw = String(r[8] || '').trim();
        const hints = hintsRaw
          ? hintsRaw.split('|').map(function (h) { return h.trim(); }).filter(Boolean)
          : [];

        let parsedData = null;
        if (r[12]) {
          try {
            parsedData = JSON.parse(String(r[12]));
          } catch (e) {
            parsedData = null;
          }
        }

        result.push({
          id: id,
          gradeId: grades[g],
          areaId: areas[a],
          order: Number(r[1] || i),
          eje: String(r[2] || ''),
          ap: String(r[3] || ''),
          pci: String(r[4] || ''),
          title: String(r[5] || ''),
          narrative: String(r[6] || ''),
          requiredTool: String(r[7] || ''),
          hints: hints,
          unlockMessage: String(r[9] || ''),
          rewardXp: Number(r[10] || 0),
          challengeType: String(r[11] || ''),
          data: parsedData,
          updatedAt: String(r[13] || ''),
          source: 'sheets'
        });
      }
    }
  }
  return result;
}

function findStudentRow_(stSheet, code) {
  if (!code) return null;
  const rows = stSheet.getDataRange().getValues();
  for (let i = 1; i < rows.length; i++) {
    const r = rows[i];
    if (String(r[0]).trim().toUpperCase() === code) {
      let tools = {};
      let missions = {};
      try { tools = JSON.parse(r[6] || '{}'); } catch (e) {}
      try { missions = JSON.parse(r[7] || '{}'); } catch (e) {}
      return {
        code: String(r[0]),
        alias: String(r[1]),
        section: String(r[2]),
        pinHash: String(r[3]),
        xp: Number(r[4] || 0),
        lastArea: String(r[5] || 'matematica'),
        tools: tools,
        missions: missions,
        lastActive: String(r[8] || ''),
        gradeId: String(r[9] || '')
      };
    }
  }
  return null;
}

function upsertStudentRow_(stSheet, payload) {
  const code = String(payload.code || '').trim().toUpperCase();
  if (!code) return;

  const rows = stSheet.getDataRange().getValues();
  let rowIndex = -1;
  for (let i = 1; i < rows.length; i++) {
    if (String(rows[i][0]).toUpperCase() === code) {
      rowIndex = i + 1;
      break;
    }
  }

  const now = new Date().toISOString();
  if (rowIndex > 0) {
    const current = rows[rowIndex - 1];
    stSheet.getRange(rowIndex, 1, 1, 10).setValues([[
      code,
      payload.alias || current[1],
      payload.section || current[2],
      payload.pinHash || current[3],
      payload.xp !== undefined ? Number(payload.xp) : Number(current[4] || 0),
      payload.lastArea || current[5] || 'matematica',
      payload.tools ? JSON.stringify(payload.tools) : (current[6] || '{}'),
      payload.missions ? JSON.stringify(payload.missions) : (current[7] || '{}'),
      now,
      payload.gradeId || current[9] || ''
    ]]);
  } else {
    stSheet.appendRow([
      code,
      payload.alias || code,
      payload.section || '7.º A',
      payload.pinHash || '',
      Number(payload.xp || 0),
      payload.lastArea || 'matematica',
      JSON.stringify(payload.tools || {}),
      JSON.stringify(payload.missions || {}),
      now,
      payload.gradeId || ''
    ]);
  }
}

function buildClassData_(env) {
  const stRows = env.stSheet.getDataRange().getValues();
  const students = [];
  for (let i = 1; i < stRows.length; i++) {
    const r = stRows[i];
    if (!r[0]) continue;
    let tools = {};
    let missions = {};
    try { tools = JSON.parse(r[6] || '{}'); } catch (e) {}
    try { missions = JSON.parse(r[7] || '{}'); } catch (e) {}
    students.push({
      code: String(r[0]),
      alias: String(r[1]),
      section: String(r[2]),
      pinHash: String(r[3]),
      xp: Number(r[4] || 0),
      lastArea: String(r[5] || 'matematica'),
      tools: tools,
      missions: missions,
      lastActive: String(r[8] || ''),
      gradeId: String(r[9] || '')
    });
  }

  const msRows = env.msSheet.getDataRange().getValues();
  const missionConfig = {};
  for (let j = 1; j < msRows.length; j++) {
    if (msRows[j][0]) {
      missionConfig[String(msRows[j][0])] = Boolean(msRows[j][1]);
    }
  }

  return {
    ok: true,
    students: students,
    missionConfig: missionConfig,
    consignas: readConsignas_(env, 'all', 'all'),
    deletedMissions: readDeletedMissions_(env),
    consignasSheetId: getTeacherConfigValue_(env.tcSheet, 'CONSIGNAS_SHEET_ID')
  };
}
