/** @OnlyCurrentDoc */
/**
 * 高年級 AI 探險學院（Gemini × NotebookLM）｜12 堂課 Google 試算表後端（GAS）
 *
 * 資安與最小權限設計：
 * 1. 容器繫結指令碼 ＋ @OnlyCurrentDoc ＋ spreadsheets.currentonly，絕不調用 DriveApp。
 * 2. 僅記錄「年級-班級-座號」，絕不蒐集學生真實姓名與身分證字號。
 * 3. 學生 4 碼暗號以 SHA-256 ＋ 隨機鹽值雜湊保存（不存明文）；若忘記暗號，
 *    老師只需清空「總進度總覽」該生列的 PIN_Hash 儲存格即可重設。
 * 4. 後端強制白名單與長度驗證，並使用 LockService 防止全班同時繳交碰撞。
 */

const VALID_LESSONS = [
  'L01', 'L02', 'L03', 'L04', 'L05', 'L06',
  'L07', 'L08', 'L09', 'L10', 'L11', 'L12'
];
const OVERVIEW_SHEET = '總進度總覽';
const MAX_PAYLOAD_LEN = 25000;
const MAX_SUMMARY_LEN = 2000;

function onOpen() {
  SpreadsheetApp.getUi()
    .createMenu('🤖 AI 探險學院課堂管理')
    .addItem('1. 初始化 13 張課程工作表（總覽 + L01~L12）', 'setupSheets')
    .addItem('2. 設定／修改班級通關密語（選配）', 'promptSetPasscode')
    .addToUi();
}

function setupSheets() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();

  let overview = ss.getSheetByName(OVERVIEW_SHEET);
  if (!overview) {
    overview = ss.insertSheet(OVERVIEW_SHEET);
  }
  if (overview.getLastRow() === 0) {
    overview.appendRow([
      '學生代號', '年級', '班級', '座號', 'PIN_Hash',
      'L01', 'L02', 'L03', 'L04', 'L05', 'L06',
      'L07', 'L08', 'L09', 'L10', 'L11', 'L12',
      '最後更新時間'
    ]);
    overview.setFrozenRows(1);
  }

  VALID_LESSONS.forEach(function (lid) {
    let sh = ss.getSheetByName(lid);
    if (!sh) {
      sh = ss.insertSheet(lid);
    }
    if (sh.getLastRow() === 0) {
      sh.appendRow([
        '學生代號', '年級', '班級', '座號',
        '狀態', '一般星', '進階星', '重點摘要(JSON)', '完整作答(JSON)', '更新時間'
      ]);
      sh.setFrozenRows(1);
    }
  });
}

function promptSetPasscode() {
  const ui = SpreadsheetApp.getUi();
  const res = ui.prompt(
    '設定班級通關密語（選配）',
    '輸入通關密語後，請將相同字串填入 shared/config.js 的 CLASS_PASSCODE（留空按確定代表關閉檢查）。',
    ui.ButtonSet.OK_CANCEL
  );
  if (res.getSelectedButton() === ui.Button.OK) {
    const code = String(res.getResponseText() || '').trim();
    PropertiesService.getScriptProperties().setProperty('CLASS_PASSCODE', code);
    ui.alert(code ? '已啟用班級通關密語。' : '已關閉班級通關密語。');
  }
}

/* ======================== 安全檢核與工具 ======================== */

function jsonResponse(obj) {
  return ContentService
    .createTextOutput(JSON.stringify(obj))
    .setMimeType(ContentService.MimeType.JSON);
}

function getSalt() {
  const props = PropertiesService.getScriptProperties();
  let salt = props.getProperty('PIN_SALT');
  if (!salt) {
    salt = Utilities.getUuid();
    props.setProperty('PIN_SALT', salt);
  }
  return salt;
}

function hashPin(studentKey, pin) {
  const raw = studentKey + ':' + pin + ':' + getSalt();
  const bytes = Utilities.computeDigest(Utilities.DigestAlgorithm.SHA_256, raw, Utilities.Charset.UTF_8);
  return bytes.map(function (b) {
    const v = (b < 0 ? b + 256 : b).toString(16);
    return v.length === 1 ? '0' + v : v;
  }).join('');
}

function checkPasscode(incoming) {
  const expected = PropertiesService.getScriptProperties().getProperty('CLASS_PASSCODE') || '';
  if (!expected) return true;
  return String(incoming || '').trim() === expected;
}

function validateIdentity(studentKey, grade, cls, seat, pin) {
  if (!/^\d{1,2}-\d{1,2}-\d{1,2}$/.test(String(studentKey || ''))) {
    return '學生代號格式不正確。';
  }
  const g = parseInt(grade, 10);
  const c = parseInt(cls, 10);
  const s = parseInt(seat, 10);
  if (isNaN(g) || g < 1 || g > 9) return '年級數字超出合理範圍。';
  if (isNaN(c) || c < 1 || c > 30) return '班級數字超出合理範圍。';
  if (isNaN(s) || s < 1 || s > 50) return '座號數字超出合理範圍。';
  if (studentKey !== (g + '-' + c + '-' + s)) return '學生代號與年級班級座號不一致。';
  if (!/^\d{4}$/.test(String(pin || ''))) return '4 碼暗號必須為 4 位數字。';
  return '';
}

function findRowByKey(sheet, key) {
  const lastRow = sheet.getLastRow();
  if (lastRow < 2) return -1;
  const colA = sheet.getRange(2, 1, lastRow - 1, 1).getValues();
  for (let i = 0; i < colA.length; i++) {
    if (String(colA[i][0]) === String(key)) return i + 2;
  }
  return -1;
}

function nowTaipeiString() {
  return Utilities.formatDate(new Date(), 'Asia/Taipei', 'yyyy-MM-dd HH:mm:ss');
}

/* ======================== Web App API ======================== */

function doGet(e) {
  try {
    const params = (e && e.parameter) ? e.parameter : {};
    if (!checkPasscode(params.passcode)) {
      return jsonResponse({ ok: false, error: '班級通關密語不符。' });
    }
    if (params.action !== 'loadAll') {
      return jsonResponse({ ok: true, status: 'AI Explorer Lab GAS Ready (12 Lessons)' });
    }

    const studentKey = String(params.studentKey || '').trim();
    const pin = String(params.pin || '').trim();
    const parts = studentKey.split('-');
    if (parts.length !== 3) {
      return jsonResponse({ ok: false, error: '學生代號格式不正確。' });
    }
    const idErr = validateIdentity(studentKey, parts[0], parts[1], parts[2], pin);
    if (idErr) return jsonResponse({ ok: false, error: idErr });

    const ss = SpreadsheetApp.getActiveSpreadsheet();
    const overview = ss.getSheetByName(OVERVIEW_SHEET);
    if (!overview) return jsonResponse({ ok: true, lessons: {} });

    const ovRow = findRowByKey(overview, studentKey);
    if (ovRow === -1) return jsonResponse({ ok: true, lessons: {} });

    const savedHash = String(overview.getRange(ovRow, 5).getValue() || '').trim();
    if (savedHash && savedHash !== hashPin(studentKey, pin)) {
      return jsonResponse({ ok: false, error: '4 碼暗號不正確喔！請確認數字，或請老師協助重設。' });
    }

    const lessons = {};
    VALID_LESSONS.forEach(function (lid) {
      const sh = ss.getSheetByName(lid);
      if (!sh) return;
      const r = findRowByKey(sh, studentKey);
      if (r !== -1) {
        const rawPayload = String(sh.getRange(r, 9).getValue() || '').trim();
        if (rawPayload) lessons[lid] = rawPayload;
      }
    });

    return jsonResponse({ ok: true, lessons: lessons });
  } catch (err) {
    return jsonResponse({ ok: false, error: '伺服器讀取異常，請稍後再試。' });
  }
}

function doPost(e) {
  const lock = LockService.getScriptLock();
  try {
    lock.waitLock(10000);
    const bodyText = e && e.postData && e.postData.contents ? e.postData.contents : '{}';
    const data = JSON.parse(bodyText);

    if (!checkPasscode(data.passcode)) {
      return jsonResponse({ ok: false, error: '班級通關密語不符。' });
    }
    if (data.action !== 'save') {
      return jsonResponse({ ok: false, error: '不支援的操作類型。' });
    }

    const lessonId = String(data.lessonId || '').trim();
    if (VALID_LESSONS.indexOf(lessonId) === -1) {
      return jsonResponse({ ok: false, error: '無效的課程編號。' });
    }

    const studentKey = String(data.studentKey || '').trim();
    const idErr = validateIdentity(studentKey, data.grade, data.cls, data.seat, data.pin);
    if (idErr) return jsonResponse({ ok: false, error: idErr });

    const payloadStr = String(data.payload || '');
    if (!payloadStr || payloadStr.length > MAX_PAYLOAD_LEN) {
      return jsonResponse({ ok: false, error: '作答資料長度超出安全上限。' });
    }

    const summaryStr = JSON.stringify(data.summary || {}).slice(0, MAX_SUMMARY_LEN);
    const modeLabel = data.mode === 'submit' ? '已同步' : '暫存中';
    const coreStars = Math.max(0, Math.min(5, parseInt(data.coreStars, 10) || 0));
    const bonusStars = Math.max(0, Math.min(3, parseInt(data.bonusStars, 10) || 0));
    const nowStr = nowTaipeiString();

    setupSheets();
    const ss = SpreadsheetApp.getActiveSpreadsheet();
    const overview = ss.getSheetByName(OVERVIEW_SHEET);
    const lessonSheet = ss.getSheetByName(lessonId);

    const pinHash = hashPin(studentKey, String(data.pin));
    let ovRow = findRowByKey(overview, studentKey);
    if (ovRow === -1) {
      overview.appendRow([
        studentKey, Number(data.grade), Number(data.cls), Number(data.seat), pinHash,
        '', '', '', '', '', '', '', '', '', '', '', '', nowStr
      ]);
      ovRow = overview.getLastRow();
    } else {
      const existingHash = String(overview.getRange(ovRow, 5).getValue() || '').trim();
      if (existingHash && existingHash !== pinHash) {
        return jsonResponse({
          ok: false,
          error: '這組年級、班級、座號已設定過另一組 4 碼暗號！請輸入原本的暗號，或請老師清空 PIN_Hash 重設。'
        });
      }
      if (!existingHash) overview.getRange(ovRow, 5).setValue(pinHash);
    }

    const lessonRowVals = [
      studentKey, Number(data.grade), Number(data.cls), Number(data.seat),
      modeLabel, coreStars + '/3', bonusStars + '/1', summaryStr, payloadStr, nowStr
    ];
    const lRow = findRowByKey(lessonSheet, studentKey);
    if (lRow === -1) {
      lessonSheet.appendRow(lessonRowVals);
    } else {
      lessonSheet.getRange(lRow, 1, 1, lessonRowVals.length).setValues([lessonRowVals]);
    }

    // 總覽表：L01=第6欄 ... L12=第17欄，最後更新時間=第18欄
    const lessonCol = 6 + VALID_LESSONS.indexOf(lessonId);
    const cellLabel = modeLabel + ' 🟢' + coreStars + '/3' + (bonusStars > 0 ? ' 🌟' : '');
    overview.getRange(ovRow, lessonCol).setValue(cellLabel);
    overview.getRange(ovRow, 18).setValue(nowStr);

    return jsonResponse({ ok: true, updatedAt: nowStr, coreStars: coreStars, bonusStars: bonusStars });
  } catch (err) {
    return jsonResponse({ ok: false, error: '存檔時發生錯誤，請稍後再試一次。' });
  } finally {
    lock.releaseLock();
  }
}
