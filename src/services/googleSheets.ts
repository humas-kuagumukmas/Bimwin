import { getAccessToken } from './auth';
import { getWebhookUrl } from './adminAuth';

export interface BimwinRecord {
  id: string;
  tanggal: string;
  namaPeserta: string;
  nik: string;
  kontak: string;
  nilaiPretest: number;
  nilaiPosttest: number;
  status: 'LULUS' | 'TIDAK LULUS';
  fasilitator: string;
  syncedToDrive?: boolean;
  createdAt?: string;
}

export const SHEET_NAME = 'KUA_Gumukmas_Rekap_Bimwin';
export const TARGET_ADMIN_EMAIL = 'humaskuagumukmas@gmail.com';
const SHEET_TAB_NAME = 'Rekap Bimwin';
const RECORDS_KEY = 'kua_gumukmas_bimwin_records';
const SPREADSHEET_ID_KEY = 'kua_gumukmas_spreadsheet_id_v1';

const HEADER_ROW = [
  'Tanggal',
  'Nama Peserta',
  'NIK / No. Pendaftaran',
  'No. HP / WhatsApp',
  'Nilai Pretest',
  'Nilai Posttest',
  'Status Kelulusan',
  'Fasilitator',
];

function recordToRow(record: BimwinRecord): (string | number)[] {
  return [
    record.tanggal,
    record.namaPeserta,
    `'${record.nik}`, // Prefix apostrophe so Sheets keeps leading zeros in NIK
    `'${record.kontak}`,
    record.nilaiPretest,
    record.nilaiPosttest,
    record.status,
    record.fasilitator,
  ];
}

export function getSavedSpreadsheetId(): string | null {
  try {
    return localStorage.getItem(SPREADSHEET_ID_KEY);
  } catch {
    return null;
  }
}

function saveSpreadsheetId(id: string) {
  try {
    localStorage.setItem(SPREADSHEET_ID_KEY, id);
  } catch {
    // ignore
  }
}

async function parseGoogleError(res: Response, fallback: string): Promise<string> {
  try {
    const json = await res.json();
    const msg = json?.error?.message;
    if (res.status === 401) {
      return 'Sesi Google berakhir atau belum memiliki izin Drive/Sheets. Silakan klik Masuk Google kembali.';
    }
    if (res.status === 403) {
      return `Izin Google Drive/Sheets ditolak (${msg || 'pastikan Google Drive API & Google Sheets API sudah aktif'}).`;
    }
    return msg || fallback;
  } catch {
    return fallback;
  }
}

async function ensureSpreadsheet(token: string): Promise<string> {
  // 1. Search if spreadsheet already exists in Drive
  const q = `name='${SHEET_NAME}' and mimeType='application/vnd.google-apps.spreadsheet' and trashed=false`;
  const params = new URLSearchParams({
    q,
    fields: 'files(id,name)',
    pageSize: '10',
  });

  const searchRes = await fetch(`https://www.googleapis.com/drive/v3/files?${params.toString()}`, {
    headers: { Authorization: `Bearer ${token}` },
  });

  if (!searchRes.ok) {
    throw new Error(await parseGoogleError(searchRes, 'Gagal mencari spreadsheet di Google Drive.'));
  }

  const searchData = await searchRes.json();
  let spreadsheetId: string | undefined = searchData.files?.[0]?.id;

  // 2. Create new spreadsheet if not found
  if (!spreadsheetId) {
    const createRes = await fetch('https://sheets.googleapis.com/spreadsheets/v4/spreadsheets', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${token}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        properties: { title: SHEET_NAME },
        sheets: [{ properties: { title: SHEET_TAB_NAME } }],
      }),
    });

    if (!createRes.ok) {
      throw new Error(await parseGoogleError(createRes, 'Gagal membuat Google Spreadsheet baru.'));
    }

    const createData = await createRes.json();
    spreadsheetId = createData.spreadsheetId;

    if (!spreadsheetId) {
      throw new Error('ID Google Spreadsheet tidak ditemukan setelah pembuatan.');
    }

    const headerRange = encodeURIComponent(`'${SHEET_TAB_NAME}'!A1:H1`);
    const headerRes = await fetch(
      `https://sheets.googleapis.com/spreadsheets/v4/spreadsheets/${spreadsheetId}/values/${headerRange}?valueInputOption=USER_ENTERED`,
      {
        method: 'PUT',
        headers: {
          Authorization: `Bearer ${token}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ values: [HEADER_ROW] }),
      }
    );

    if (!headerRes.ok) {
      throw new Error(await parseGoogleError(headerRes, 'Spreadsheet dibuat, tetapi gagal menulis judul kolom.'));
    }
  }

  saveSpreadsheetId(spreadsheetId);
  return spreadsheetId;
}

async function appendRowsToSheet(
  token: string,
  spreadsheetId: string,
  records: BimwinRecord[]
): Promise<void> {
  if (records.length === 0) return;

  const appendRange = encodeURIComponent(`'${SHEET_TAB_NAME}'!A:H`);
  const appendRes = await fetch(
    `https://sheets.googleapis.com/spreadsheets/v4/spreadsheets/${spreadsheetId}/values/${appendRange}:append?valueInputOption=USER_ENTERED&insertDataOption=INSERT_ROWS`,
    {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${token}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ values: records.map(recordToRow) }),
    }
  );

  if (!appendRes.ok) {
    throw new Error(await parseGoogleError(appendRes, 'Gagal menambahkan baris ke Google Sheets.'));
  }
}

async function sendViaWebhook(record: BimwinRecord): Promise<boolean> {
  const webhookUrl = getWebhookUrl();
  if (!webhookUrl) return false;
  try {
    await fetch(webhookUrl, {
      method: 'POST',
      mode: 'no-cors',
      headers: { 'Content-Type': 'text/plain;charset=utf-8' },
      body: JSON.stringify(record),
    });
    return true;
  } catch (err) {
    console.error('Webhook sync error:', err);
    return false;
  }
}

export async function saveRecordToGoogleSheets(
  rawRecord: Omit<BimwinRecord, 'id' | 'syncedToDrive' | 'createdAt'>
): Promise<{ success: boolean; spreadsheetId?: string; via?: 'oauth' | 'webhook' | 'local'; error?: string }> {
  const record: BimwinRecord = {
    ...rawRecord,
    id: `rec-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
    syncedToDrive: false,
    createdAt: new Date().toISOString(),
  };

  // 1. Try direct Google OAuth sync (works when signed in with Google in this browser)
  const token = await getAccessToken();
  if (token) {
    try {
      const spreadsheetId = await ensureSpreadsheet(token);
      await appendRowsToSheet(token, spreadsheetId, [record]);
      record.syncedToDrive = true;
      upsertLocalRecord(record);
      return { success: true, spreadsheetId, via: 'oauth' };
    } catch (error: any) {
      console.error('Google Sheets OAuth sync error:', error);
      // Fall through to webhook check, keep local copy marked unsynced
      const webhookSent = await sendViaWebhook(record);
      if (webhookSent) {
        record.syncedToDrive = true;
        upsertLocalRecord(record);
        return { success: true, via: 'webhook' };
      }
      upsertLocalRecord(record);
      return { success: false, via: 'local', error: error.message || 'Gagal sinkronisasi Google Sheets.' };
    }
  }

  // 2. Try Apps Script webhook if configured by Admin
  const webhookSent = await sendViaWebhook(record);
  if (webhookSent) {
    record.syncedToDrive = true;
    upsertLocalRecord(record);
    return { success: true, via: 'webhook' };
  }

  // 3. Fallback: store locally as pending sync
  upsertLocalRecord(record);
  return {
    success: false,
    via: 'local',
    error: 'Belum terhubung ke Google Drive. Data disimpan lokal dan siap disinkronkan dari Dashboard Admin.',
  };
}

export async function syncPendingRecordsToGoogleDrive(): Promise<{
  success: boolean;
  syncedCount: number;
  spreadsheetId?: string;
  error?: string;
}> {
  try {
    const token = await getAccessToken();
    if (!token) {
      return {
        success: false,
        syncedCount: 0,
        error: `Silakan hubungkan akun Google (${TARGET_ADMIN_EMAIL}) terlebih dahulu.`,
      };
    }

    const spreadsheetId = await ensureSpreadsheet(token);
    const allRecords = getLocalRecords();
    const pending = allRecords.filter((r) => !r.syncedToDrive);

    if (pending.length === 0) {
      return { success: true, syncedCount: 0, spreadsheetId };
    }

    // Append oldest first so spreadsheet reads chronologically
    await appendRowsToSheet(token, spreadsheetId, [...pending].reverse());

    const pendingIds = new Set(pending.map((p) => p.id));
    const updated = allRecords.map((r) => (pendingIds.has(r.id) ? { ...r, syncedToDrive: true } : r));
    saveAllLocalRecords(updated);

    return { success: true, syncedCount: pending.length, spreadsheetId };
  } catch (error: any) {
    console.error('Sync pending error:', error);
    return { success: false, syncedCount: 0, error: error.message || 'Gagal menyinkronkan ke Google Drive.' };
  }
}

export function saveAllLocalRecords(records: BimwinRecord[]) {
  try {
    localStorage.setItem(RECORDS_KEY, JSON.stringify(records));
  } catch (e) {
    console.error('Local save error:', e);
  }
}

export function upsertLocalRecord(record: BimwinRecord) {
  const existing = getLocalRecords();
  const updated = [record, ...existing.filter((r) => r.id !== record.id)];
  saveAllLocalRecords(updated);
}

export function deleteLocalRecord(id: string): BimwinRecord[] {
  const next = getLocalRecords().filter((r) => r.id !== id);
  saveAllLocalRecords(next);
  return next;
}

export function clearLocalRecords(): void {
  localStorage.removeItem(RECORDS_KEY);
}

export function getLocalRecords(): BimwinRecord[] {
  try {
    const data = localStorage.getItem(RECORDS_KEY);
    if (!data) return [];
    const parsed = JSON.parse(data);
    if (!Array.isArray(parsed)) return [];
    return parsed.map((item: any, idx: number) => ({
      id: item.id || `legacy-${idx}-${item.nik || item.tanggal || ''}`,
      tanggal: item.tanggal || '-',
      namaPeserta: item.namaPeserta || item.namaSuami || 'Peserta',
      nik: item.nik || (item.namaIstri ? item.namaIstri.split('|')[0]?.replace('NIK: ', '').trim() : '-'),
      kontak: item.kontak || '-',
      nilaiPretest: typeof item.nilaiPretest === 'number' ? item.nilaiPretest : 0,
      nilaiPosttest: typeof item.nilaiPosttest === 'number' ? item.nilaiPosttest : 0,
      status: item.status === 'TIDAK LULUS' ? 'TIDAK LULUS' : 'LULUS',
      fasilitator: item.fasilitator || 'H. Ahmad Fauzi, S.Ag',
      syncedToDrive: Boolean(item.syncedToDrive),
      createdAt: item.createdAt,
    }));
  } catch {
    return [];
  }
}

export function exportRecordsToCsv(records: BimwinRecord[]): void {
  const escapeCsv = (val: string | number) => `"${String(val ?? '').replace(/"/g, '""')}"`;
  const lines = [
    HEADER_ROW.map(escapeCsv).join(','),
    ...records.map((r) =>
      [
        r.tanggal,
        r.namaPeserta,
        r.nik,
        r.kontak,
        r.nilaiPretest,
        r.nilaiPosttest,
        r.status,
        r.fasilitator,
      ]
        .map(escapeCsv)
        .join(',')
    ),
  ];
  const blob = new Blob([`\uFEFF${lines.join('\n')}`], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = `${SHEET_NAME}_${new Date().toISOString().slice(0, 10)}.csv`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}
