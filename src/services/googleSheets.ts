import { getAccessToken } from './auth';

export interface BimwinRecord {
  tanggal: string;
  namaPeserta: string;
  nik: string;
  kontak: string;
  nilaiPretest: number;
  nilaiPosttest: number;
  status: 'LULUS' | 'TIDAK LULUS';
  fasilitator: string;
}

const SHEET_NAME = 'KUA_Gumukmas_Rekap_Bimwin';

export async function saveRecordToGoogleSheets(record: BimwinRecord): Promise<{ success: boolean; spreadsheetId?: string; error?: string }> {
  try {
    const token = await getAccessToken();
    if (!token) {
      // Fallback local save if no OAuth token
      saveToLocalFallback(record);
      return { success: false, error: 'Tidak ada akses token Google Workspace. Data disimpan di penyimpanan lokal browser.' };
    }

    // 1. Search if sheet exists
    const searchRes = await fetch(
      `https://www.googleapis.com/drive/v3/files?q=name='${encodeURIComponent(SHEET_NAME)}' and mimeType='application/vnd.google-apps.spreadsheet' and trashed=false`,
      {
        headers: { Authorization: `Bearer ${token}` },
      }
    );
    const searchData = await searchRes.json();
    let spreadsheetId = searchData.files?.[0]?.id;

    // 2. If not found, create new spreadsheet
    if (!spreadsheetId) {
      const createRes = await fetch('https://sheets.googleapis.com/spreadsheets/v4/spreadsheets', {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${token}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          properties: {
            title: SHEET_NAME,
          },
          sheets: [
            {
              properties: {
                title: 'Rekap Bimwin',
              },
            },
          ],
        }),
      });
      const createData = await createRes.json();
      spreadsheetId = createData.spreadsheetId;

      if (!spreadsheetId) {
        throw new Error('Gagal membuat Google Spreadsheet baru.');
      }

      // Add header row for perorangan participants
      await fetch(
        `https://sheets.googleapis.com/spreadsheets/v4/spreadsheets/${spreadsheetId}/values/Rekap Bimwin!A1:H1?valueInputOption=USER_ENTERED`,
        {
          method: 'PUT',
          headers: {
            Authorization: `Bearer ${token}`,
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            values: [[
              'Tanggal',
              'Nama Peserta',
              'NIK / No. Pendaftaran',
              'No. HP / WhatsApp',
              'Nilai Pretest',
              'Nilai Posttest',
              'Status Kelulusan',
              'Fasilitator'
            ]],
          }),
        }
      );
    }

    // 3. Append record row
    const appendRes = await fetch(
      `https://sheets.googleapis.com/spreadsheets/v4/spreadsheets/${spreadsheetId}/values/Rekap Bimwin!A:H:append?valueInputOption=USER_ENTERED`,
      {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${token}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          values: [[
            record.tanggal,
            record.namaPeserta,
            record.nik,
            record.kontak,
            record.nilaiPretest,
            record.nilaiPosttest,
            record.status,
            record.fasilitator
          ]],
        }),
      }
    );

    if (!appendRes.ok) {
      const errBody = await appendRes.text();
      throw new Error(`Gagal menyimpan ke Google Sheets: ${errBody}`);
    }

    // Also save to local storage for quick offline inspection
    saveToLocalFallback(record);

    return { success: true, spreadsheetId };
  } catch (error: any) {
    console.error('Google Sheets sync error:', error);
    saveToLocalFallback(record);
    return { success: false, error: error.message || 'Gagal sinkronisasi Google Sheets' };
  }
}

export function saveToLocalFallback(record: BimwinRecord) {
  try {
    const existing = getLocalRecords();
    const updated = [record, ...existing];
    localStorage.setItem('kua_gumukmas_bimwin_records', JSON.stringify(updated));
  } catch (e) {
    console.error('Local save error:', e);
  }
}

export function getLocalRecords(): BimwinRecord[] {
  try {
    const data = localStorage.getItem('kua_gumukmas_bimwin_records');
    if (!data) return [];
    const parsed = JSON.parse(data);
    // Migrate legacy couple records if any exist
    return parsed.map((item: any) => ({
      tanggal: item.tanggal || '-',
      namaPeserta: item.namaPeserta || item.namaSuami || 'Peserta',
      nik: item.nik || (item.namaIstri ? item.namaIstri.split('|')[0]?.replace('NIK: ', '').trim() : '-'),
      kontak: item.kontak || '-',
      nilaiPretest: item.nilaiPretest || 0,
      nilaiPosttest: item.nilaiPosttest || 0,
      status: item.status || 'LULUS',
      fasilitator: item.fasilitator || 'H. Ahmad Fauzi, S.Ag',
    }));
  } catch (e) {
    return [];
  }
}
