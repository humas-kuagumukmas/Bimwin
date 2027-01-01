import React, { useEffect, useState } from 'react';
import {
  Award,
  CheckCircle2,
  CloudUpload,
  Download,
  ExternalLink,
  FileSpreadsheet,
  Loader2,
  RefreshCw,
  ShieldAlert,
  Trash2,
  XCircle,
} from 'lucide-react';
import {
  clearLocalRecords,
  deleteLocalRecord,
  exportRecordsToCsv,
  getLocalRecords,
  getSavedSpreadsheetId,
  SHEET_NAME,
  syncPendingRecordsToGoogleDrive,
  TARGET_ADMIN_EMAIL,
  type BimwinRecord,
} from '../services/googleSheets';
import {
  getAccessToken,
  googleSignInWithRedirect,
  isInIframe,
  type GoogleSignInOutcome,
} from '../services/auth';

interface AdminDriveLogsProps {
  userEmail?: string;
  onConnectGoogle: () => Promise<GoogleSignInOutcome>;
}

export const AdminDriveLogs: React.FC<AdminDriveLogsProps> = ({ userEmail, onConnectGoogle }) => {
  const [records, setRecords] = useState<BimwinRecord[]>([]);
  const [hasToken, setHasToken] = useState(false);
  const [spreadsheetId, setSpreadsheetId] = useState<string | null>(null);
  const [isSyncing, setIsSyncing] = useState(false);
  const [isConnecting, setIsConnecting] = useState(false);
  const [popupBlocked, setPopupBlocked] = useState(false);
  const [notice, setNotice] = useState<{ type: 'success' | 'error' | 'info'; text: string } | null>(null);
  const [confirmDelete, setConfirmDelete] = useState<{ id?: string; all?: boolean; label: string } | null>(null);

  const loadData = async () => {
    setRecords(getLocalRecords());
    setSpreadsheetId(getSavedSpreadsheetId());
    const token = await getAccessToken();
    setHasToken(Boolean(token));
  };

  useEffect(() => {
    loadData();
  }, [userEmail]);

  const isTargetEmail = userEmail?.toLowerCase() === TARGET_ADMIN_EMAIL;
  const pendingCount = records.filter((r) => !r.syncedToDrive).length;
  const passedCount = records.filter((r) => r.status === 'LULUS').length;
  const failedCount = records.length - passedCount;

  const handleConnect = async () => {
    // Call Google sign-in immediately in the click handler turn to preserve popup permission
    const connectPromise = onConnectGoogle();
    setIsConnecting(true);
    setNotice(null);
    setPopupBlocked(false);

    const outcome = await connectPromise;
    setIsConnecting(false);
    await loadData();

    if (outcome.ok) {
      setNotice({
        type: 'success',
        text: 'Akun Google berhasil dihubungkan. Klik "Sinkronkan ke Drive" untuk mengirim rekap nilai ke Google Sheets.',
      });
    } else {
      if (outcome.code === 'auth/popup-blocked') {
        setPopupBlocked(true);
      }
      setNotice({
        type: 'error',
        text: outcome.error || 'Gagal menghubungkan akun Google. Pastikan pop-up diizinkan.',
      });
    }
  };

  const handleConnectRedirect = async () => {
    setIsConnecting(true);
    setNotice(null);
    const outcome = await googleSignInWithRedirect();
    if (!outcome.ok) {
      setIsConnecting(false);
      setNotice({
        type: 'error',
        text: outcome.error || 'Tidak dapat memulai login tanpa pop-up.',
      });
    }
  };

  const handleSyncNow = async () => {
    setIsSyncing(true);
    setNotice(null);
    const result = await syncPendingRecordsToGoogleDrive();
    setIsSyncing(false);
    await loadData();

    if (result.success) {
      if (result.spreadsheetId) setSpreadsheetId(result.spreadsheetId);
      setNotice({
        type: 'success',
        text:
          result.syncedCount > 0
            ? `Berhasil menyinkronkan ${result.syncedCount} data peserta ke spreadsheet ${SHEET_NAME} di Google Drive.`
            : `Semua data sudah tersinkron. Spreadsheet ${SHEET_NAME} siap dibuka di Google Drive.`,
      });
    } else {
      setNotice({
        type: 'error',
        text: result.error || 'Gagal menyinkronkan ke Google Drive.',
      });
    }
  };

  const handleConfirmDelete = () => {
    if (!confirmDelete) return;
    if (confirmDelete.all) {
      clearLocalRecords();
      setRecords([]);
      setNotice({ type: 'info', text: 'Semua rekap lokal berhasil dihapus.' });
    } else if (confirmDelete.id) {
      setRecords(deleteLocalRecord(confirmDelete.id));
      setNotice({ type: 'info', text: 'Data peserta berhasil dihapus dari rekap lokal.' });
    }
    setConfirmDelete(null);
  };

  const sheetUrl = spreadsheetId
    ? `https://docs.google.com/spreadsheets/d/${spreadsheetId}`
    : 'https://drive.google.com';

  return (
    <div className="space-y-6">
      {/* Sync Header Card */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 shadow-md border border-slate-100 space-y-5">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-xs font-semibold text-emerald-700 bg-emerald-50 px-3 py-1 rounded-full border border-emerald-200">
                Google Sheets &amp; Drive Sync
              </span>
              {hasToken && isTargetEmail ? (
                <span className="text-xs font-semibold text-emerald-800 bg-emerald-100 px-3 py-1 rounded-full flex items-center gap-1">
                  <CheckCircle2 className="w-3.5 h-3.5" /> Terhubung: {userEmail}
                </span>
              ) : hasToken ? (
                <span className="text-xs font-semibold text-amber-800 bg-amber-100 px-3 py-1 rounded-full">
                  Terhubung ke: {userEmail}
                </span>
              ) : (
                <span className="text-xs font-semibold text-red-700 bg-red-50 px-3 py-1 rounded-full border border-red-200">
                  Google Drive Belum Terhubung
                </span>
              )}
            </div>
            <h3 className="text-xl sm:text-2xl font-extrabold text-slate-900 mt-2">
              Rekap Nilai &amp; Sinkronisasi Google Drive
            </h3>
            <p className="text-slate-600 text-xs sm:text-sm mt-1">
              Target spreadsheet: <span className="font-bold text-emerald-800">{SHEET_NAME}</span> pada akun Google{' '}
              <span className="font-bold text-slate-800">{TARGET_ADMIN_EMAIL}</span>.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2 shrink-0">
            {!hasToken ? (
              <button
                onClick={handleConnect}
                disabled={isConnecting}
                className="px-4 py-2.5 rounded-xl bg-amber-400 hover:bg-amber-300 text-emerald-950 font-bold text-xs shadow-md transition flex items-center gap-1.5 disabled:opacity-60"
              >
                {isConnecting ? <Loader2 className="w-4 h-4 animate-spin" /> : <CloudUpload className="w-4 h-4" />}
                Hubungkan Google Drive
              </button>
            ) : (
              <button
                onClick={handleSyncNow}
                disabled={isSyncing}
                className="px-4 py-2.5 rounded-xl bg-amber-400 hover:bg-amber-300 text-emerald-950 font-bold text-xs shadow-md transition flex items-center gap-1.5 disabled:opacity-60"
              >
                {isSyncing ? <Loader2 className="w-4 h-4 animate-spin" /> : <CloudUpload className="w-4 h-4" />}
                Sinkronkan ke Drive {pendingCount > 0 ? `(${pendingCount})` : ''}
              </button>
            )}

            <button
              onClick={() => exportRecordsToCsv(records)}
              disabled={records.length === 0}
              className="px-4 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold text-xs transition flex items-center gap-1.5 disabled:opacity-40"
            >
              <Download className="w-4 h-4" /> Unduh CSV
            </button>

            <a
              href={sheetUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="px-4 py-2.5 rounded-xl bg-emerald-800 hover:bg-emerald-900 text-white font-bold text-xs shadow-md transition flex items-center gap-1.5"
            >
              <FileSpreadsheet className="w-4 h-4" />
              {spreadsheetId ? 'Buka Spreadsheet' : 'Buka Drive'}
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>

        {/* Warning if not connected or wrong email */}
        {(!hasToken || !isTargetEmail) && (
          <div className="bg-amber-50 border border-amber-200 rounded-2xl p-4 flex items-start gap-3 text-xs text-amber-900">
            <ShieldAlert className="w-4 h-4 text-amber-700 shrink-0 mt-0.5" />
            <div className="space-y-1 leading-relaxed">
              <p className="font-bold">Agar rekap otomatis masuk ke Google Drive {TARGET_ADMIN_EMAIL}:</p>
              <p>
                1. Klik <strong>Hubungkan Google Drive</strong> dan pilih akun <strong>{TARGET_ADMIN_EMAIL}</strong> (sesi Google tidak tersimpan permanen setelah halaman dimuat ulang).
              </p>
              <p>
                2. Jika peserta mengerjakan dari HP masing-masing (di Vercel), atur juga <strong>Webhook Google Apps Script</strong> pada tab <strong>Pengaturan Admin</strong> agar setiap hasil ujian otomatis terkirim langsung ke spreadsheet tanpa peserta harus login ke akun admin.
              </p>
            </div>
          </div>
        )}

        {notice && (
          <div
            className={`rounded-2xl px-4 py-3 text-xs sm:text-sm font-semibold border space-y-2 ${
              notice.type === 'success'
                ? 'bg-emerald-50 border-emerald-200 text-emerald-900'
                : notice.type === 'error'
                  ? 'bg-red-50 border-red-200 text-red-800'
                  : 'bg-slate-50 border-slate-200 text-slate-800'
            }`}
          >
            <p>{notice.text}</p>
            {popupBlocked && (
              <div className="flex flex-wrap gap-2 pt-1">
                {isInIframe() ? (
                  <a
                    href={window.location.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-emerald-800 hover:bg-emerald-900 text-white text-xs font-bold transition"
                  >
                    Buka di Tab Baru <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                ) : (
                  <button
                    onClick={handleConnectRedirect}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-emerald-800 hover:bg-emerald-900 text-white text-xs font-bold transition"
                  >
                    Masuk Tanpa Pop-up
                  </button>
                )}
              </div>
            )}
          </div>
        )}
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white rounded-2xl p-4 shadow-sm border border-slate-100">
          <p className="text-xs text-slate-500 font-semibold">Total Peserta</p>
          <p className="text-2xl font-extrabold text-slate-900 mt-1">{records.length}</p>
        </div>
        <div className="bg-white rounded-2xl p-4 shadow-sm border border-slate-100">
          <p className="text-xs text-emerald-700 font-semibold">Lulus (≥ 70)</p>
          <p className="text-2xl font-extrabold text-emerald-800 mt-1">{passedCount}</p>
        </div>
        <div className="bg-white rounded-2xl p-4 shadow-sm border border-slate-100">
          <p className="text-xs text-red-600 font-semibold">Belum Lulus</p>
          <p className="text-2xl font-extrabold text-red-600 mt-1">{failedCount}</p>
        </div>
        <div className="bg-white rounded-2xl p-4 shadow-sm border border-slate-100">
          <p className="text-xs text-amber-700 font-semibold">Menunggu Sync Drive</p>
          <p className="text-2xl font-extrabold text-amber-700 mt-1">{pendingCount}</p>
        </div>
      </div>

      {/* Table of records */}
      <div className="bg-white rounded-3xl shadow-md border border-slate-100 overflow-hidden">
        <div className="p-6 border-b border-slate-100 flex flex-wrap items-center justify-between gap-3">
          <h4 className="font-bold text-slate-900 text-lg">Daftar Rekap Nilai Peserta Perorangan</h4>
          <div className="flex items-center gap-2">
            <button
              onClick={loadData}
              className="px-3 py-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold text-xs transition flex items-center gap-1"
            >
              <RefreshCw className="w-3.5 h-3.5" /> Muat Ulang
            </button>
            {records.length > 0 && (
              <button
                onClick={() =>
                  setConfirmDelete({
                    all: true,
                    label: `Hapus semua ${records.length} data rekap nilai dari penyimpanan lokal browser ini? Data yang sudah masuk di Google Drive tidak akan terhapus.`,
                  })
                }
                className="px-3 py-1.5 rounded-lg bg-red-50 hover:bg-red-100 text-red-700 font-semibold text-xs transition flex items-center gap-1"
              >
                <Trash2 className="w-3.5 h-3.5" /> Bersihkan Lokal
              </button>
            )}
          </div>
        </div>

        {records.length === 0 ? (
          <div className="p-12 text-center text-slate-500">
            <Award className="w-12 h-12 mx-auto text-slate-300 mb-3" />
            <p className="font-bold text-slate-700">Belum ada rekap nilai tersimpan</p>
            <p className="text-xs text-slate-400 mt-1">
              Data akan muncul otomatis setelah peserta menyelesaikan ujian Posttest.
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs sm:text-sm">
              <thead>
                <tr className="bg-slate-50 text-slate-600 border-b border-slate-200">
                  <th className="p-4 font-bold">Tanggal</th>
                  <th className="p-4 font-bold">Nama Peserta</th>
                  <th className="p-4 font-bold">NIK</th>
                  <th className="p-4 font-bold">No. Kontak</th>
                  <th className="p-4 font-bold text-center">Pretest</th>
                  <th className="p-4 font-bold text-center">Posttest</th>
                  <th className="p-4 font-bold">Fasilitator</th>
                  <th className="p-4 font-bold text-center">Status</th>
                  <th className="p-4 font-bold text-center">Drive</th>
                  <th className="p-4 font-bold text-center">Aksi</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {records.map((rec) => (
                  <tr key={rec.id} className="hover:bg-slate-50 transition">
                    <td className="p-4 text-slate-600 whitespace-nowrap">{rec.tanggal}</td>
                    <td className="p-4 font-bold text-slate-900">{rec.namaPeserta}</td>
                    <td className="p-4 text-slate-600">{rec.nik}</td>
                    <td className="p-4 text-slate-600">{rec.kontak}</td>
                    <td className="p-4 text-center font-semibold text-slate-700">{rec.nilaiPretest}</td>
                    <td className="p-4 text-center font-extrabold text-emerald-800">{rec.nilaiPosttest}</td>
                    <td className="p-4 text-slate-700">{rec.fasilitator}</td>
                    <td className="p-4 text-center">
                      <span
                        className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-bold whitespace-nowrap ${
                          rec.status === 'LULUS' ? 'bg-emerald-50 text-emerald-700' : 'bg-red-50 text-red-700'
                        }`}
                      >
                        {rec.status === 'LULUS' ? (
                          <CheckCircle2 className="w-3.5 h-3.5" />
                        ) : (
                          <XCircle className="w-3.5 h-3.5" />
                        )}
                        {rec.status}
                      </span>
                    </td>
                    <td className="p-4 text-center">
                      {rec.syncedToDrive ? (
                        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[11px] font-bold bg-emerald-50 text-emerald-700 border border-emerald-200 whitespace-nowrap">
                          Tersinkron
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[11px] font-bold bg-amber-50 text-amber-800 border border-amber-200 whitespace-nowrap">
                          Menunggu
                        </span>
                      )}
                    </td>
                    <td className="p-4 text-center">
                      <button
                        onClick={() =>
                          setConfirmDelete({
                            id: rec.id,
                            label: `Hapus data peserta "${rec.namaPeserta}" dari rekap lokal browser ini?`,
                          })
                        }
                        className="p-1.5 rounded-lg text-red-600 hover:bg-red-50 transition"
                        title="Hapus data"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Confirmation Modal */}
      {confirmDelete && (
        <div className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-md w-full p-6 shadow-2xl border border-slate-200 space-y-4">
            <h3 className="text-lg font-extrabold text-slate-900">Konfirmasi Hapus</h3>
            <p className="text-sm text-slate-600 leading-relaxed">{confirmDelete.label}</p>
            <div className="flex items-center justify-end gap-3 pt-2">
              <button
                onClick={() => setConfirmDelete(null)}
                className="px-4 py-2 rounded-xl text-sm font-semibold bg-slate-100 hover:bg-slate-200 text-slate-700 transition"
              >
                Batal
              </button>
              <button
                onClick={handleConfirmDelete}
                className="px-5 py-2 rounded-xl text-sm font-bold bg-red-600 hover:bg-red-700 text-white shadow transition"
              >
                Hapus
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
