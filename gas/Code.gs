/**
 * ICEICRAFT · Google Apps Script Backend (Code.gs)
 * Conecta el videojuego estático (GitHub Pages) con Google Sheets.
 *
 * Pasos de despliegue:
 * 1. Crea una hoja nueva en Google Sheets (ej. "ICEICRAFT 7mo Progreso").
 * 2. Ve a Extensiones -> Apps Script y pega este archivo completo.
 * 3. Haz clic en Implementar -> Nueva implementación -> Tipo: Aplicación web.
 * 4. Ejecutar como: "Yo" | Quién tiene acceso: "Cualquier usuario".
 * 5. Copia la URL /exec y pégala en el Panel Docente de ICEICRAFT.
 */

const SHEET_STUDENTS = 'Estudiantes';
const SHEET_PROGRESS = 'Progreso';
const SHEET_MISSIONS = 'MisionesConfig';
const SHEET_TEACHER = 'DocenteConfig';

function ensureSheets_() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();

  let stSheet = ss.getSheetByName(SHEET_STUDENTS);
  if (!stSheet) {
    stSheet = ss.insertSheet(SHEET_STUDENTS);
    stSheet.appendRow(['Codigo', 'Alias', 'Seccion', 'PinHash', 'XP', 'UltimaArea', 'ToolsJSON', 'MissionsJSON', 'UltimaActividad']);
    stSheet.setFrozenRows(1);
  }

  let prSheet = ss.getSheetByName(SHEET_PROGRESS);
  if (!prSheet) {
    prSheet = ss.insertSheet(SHEET_PROGRESS);
    prSheet.appendRow(['Timestamp', 'Codigo', 'Alias', 'Seccion', 'MisionID', 'AreaID', 'Eje', 'XP', 'Intentos', 'PistasUsadas']);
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
    tcSheet.setFrozenRows(1);
  }

  return { ss, stSheet, prSheet, msSheet, tcSheet };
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
    return jsonOut_({
      ok: true,
      sheetName: env.ss.getName(),
      version: 'ICEICRAFT-GS-1.0'
    });
  }

  if (action === 'getClassData') {
    return jsonOut_(buildClassData_(env));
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
    const rows = env.tcSheet.getDataRange().getValues();
    let expectedHash = '';
    for (let i = 1; i < rows.length; i++) {
      if (rows[i][0] === 'TEACHER_PIN_HASH') {
        expectedHash = String(rows[i][1]);
        break;
      }
    }
    return jsonOut_({ ok: Boolean(expectedHash && payload.pinHash === expectedHash) });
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
        Number(payload.hintsUsed || 0)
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

  if (action === 'getClassData') {
    return jsonOut_(buildClassData_(env));
  }

  return jsonOut_({ ok: false, error: 'Acción POST desconocida' });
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
    stSheet.getRange(rowIndex, 1, 1, 9).setValues([[
      code,
      payload.alias || current[1],
      payload.section || current[2],
      payload.pinHash || current[3],
      payload.xp !== undefined ? Number(payload.xp) : Number(current[4] || 0),
      payload.lastArea || current[5] || 'matematica',
      payload.tools ? JSON.stringify(payload.tools) : (current[6] || '{}'),
      payload.missions ? JSON.stringify(payload.missions) : (current[7] || '{}'),
      now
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
      now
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
      lastActive: String(r[8] || '')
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
    missionConfig: missionConfig
  };
}
