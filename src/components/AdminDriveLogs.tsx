import React, { useEffect, useState } from 'react';
import { FileSpreadsheet, CheckCircle2, XCircle, RefreshCw, ExternalLink, Award } from 'lucide-react';
import { getLocalRecords, BimwinRecord } from '../services/googleSheets';

interface AdminDriveLogsProps {
  userEmail?: string;
}

export const AdminDriveLogs: React.FC<AdminDriveLogsProps> = ({ userEmail }) => {
  const [records, setRecords] = useState<BimwinRecord[]>([]);

  const loadData = () => {
    const data = getLocalRecords();
    setRecords(data);
  };

  useEffect(() => {
    loadData();
  }, []);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-6 sm:p-8 rounded-3xl shadow-md border border-slate-100">
        <div>
          <div className="flex items-center space-x-2">
            <span className="text-xs font-semibold text-emerald-700 bg-emerald-50 px-3 py-1 rounded-full border border-emerald-200">
              Google Sheets & Drive Sync
            </span>
          </div>
          <h2 className="text-2xl font-extrabold text-slate-900 mt-2">Rekap Nilai Otomatis Bimbingan Perkawinan</h2>
          <p className="text-slate-600 text-sm mt-1">
            Setiap peserta yang menyelesaikan posttest otomatis tersimpan ke Google Spreadsheet berjuluk <span className="font-bold text-emerald-800">KUA_Gumukmas_Rekap_Bimwin</span> di Google Drive akun Anda {userEmail ? `(${userEmail})` : ''}.
          </p>
        </div>
        <div className="flex items-center space-x-3">
          <button
            onClick={loadData}
            className="px-4 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold text-xs transition flex items-center gap-1.5"
          >
            <RefreshCw className="w-4 h-4" /> Muat Ulang
          </button>
          <a
            href="https://drive.google.com"
            target="_blank"
            rel="noopener noreferrer"
            className="px-5 py-2.5 rounded-xl bg-emerald-800 hover:bg-emerald-900 text-white font-bold text-xs shadow-md transition flex items-center gap-1.5"
          >
            <FileSpreadsheet className="w-4 h-4" /> Buka Google Drive <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </div>
      </div>

      {/* Table of records */}
      <div className="bg-white rounded-3xl shadow-md border border-slate-100 overflow-hidden">
        <div className="p-6 border-b border-slate-100 flex items-center justify-between">
          <h3 className="font-bold text-slate-900 text-lg">Daftar Rekap Nilai Peserta Perorangan</h3>
          <span className="text-xs font-semibold text-slate-500 bg-slate-100 px-3 py-1 rounded-full">
            Total: {records.length} Peserta
          </span>
        </div>

        {records.length === 0 ? (
          <div className="p-12 text-center text-slate-500">
            <Award className="w-12 h-12 mx-auto text-slate-300 mb-3" />
            <p className="font-bold text-slate-700">Belum ada rekap nilai tersimpan</p>
            <p className="text-xs text-slate-400 mt-1">Selesaikan ujian posttest terlebih dahulu untuk mencatat rekap nilai.</p>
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
                  <th className="p-4 font-bold text-center">Nilai Posttest</th>
                  <th className="p-4 font-bold">Fasilitator</th>
                  <th className="p-4 font-bold text-center">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {records.map((rec, idx) => (
                  <tr key={idx} className="hover:bg-slate-50 transition">
                    <td className="p-4 text-slate-600 whitespace-nowrap">{rec.tanggal}</td>
                    <td className="p-4 font-bold text-slate-900">{rec.namaPeserta}</td>
                    <td className="p-4 text-slate-600">{rec.nik}</td>
                    <td className="p-4 text-slate-600">{rec.kontak}</td>
                    <td className="p-4 text-center font-extrabold text-emerald-800">{rec.nilaiPosttest}</td>
                    <td className="p-4 text-slate-700">{rec.fasilitator}</td>
                    <td className="p-4 text-center">
                      <span
                        className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-bold ${
                          rec.status === 'LULUS' ? 'bg-emerald-50 text-emerald-700' : 'bg-red-50 text-red-700'
                        }`}
                      >
                        {rec.status === 'LULUS' ? <CheckCircle2 className="w-3.5 h-3.5" /> : <XCircle className="w-3.5 h-3.5" />}
                        {rec.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};
