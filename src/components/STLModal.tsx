import React from 'react';
import { Award, X, Printer, CheckCircle2, FileCheck } from 'lucide-react';

interface STLModalProps {
  isOpen: boolean;
  onClose: () => void;
  participantName: string;
  nik: string;
  facilitatorName: string;
  score: number;
}

export const STLModal: React.FC<STLModalProps> = ({
  isOpen,
  onClose,
  participantName,
  nik,
  facilitatorName,
  score,
}) => {
  if (!isOpen) return null;

  const currentYear = new Date().getFullYear();
  const randomNo = Math.floor(100 + Math.random() * 900);
  const stlNumber = `No. B- ${randomNo} /STL.Bimwin/3509041/${currentYear}`;

  const handlePrint = () => {
    window.print();
  };

  const currentDate = new Date().toLocaleDateString('id-ID', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto">
      <div className="relative bg-white rounded-3xl max-w-3xl w-full p-6 sm:p-10 shadow-2xl border-2 border-emerald-800 print:shadow-none print:border-none">
        
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-6 right-6 p-2 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-700 transition print:hidden"
        >
          <X className="w-5 h-5" />
        </button>

        {/* STL Content */}
        <div id="stl-printable-area" className="border border-emerald-900/40 rounded-2xl p-6 sm:p-8 bg-gradient-to-b from-emerald-50/30 via-white to-amber-50/20 text-center">
          
          {/* Header */}
          <div className="flex items-center justify-center space-x-3 mb-3">
            <img
              src="/assets/aistudio/FB_IMG_1796700469729_c2adce06.jpg"
              alt="Logo KUA Gumukmas"
              className="w-14 h-14 rounded-xl object-cover shadow border-2 border-amber-400"
            />
            <div className="text-left">
              <h3 className="text-xs font-bold uppercase tracking-wider text-emerald-900">
                Kementerian Agama Republik Indonesia
              </h3>
              <p className="text-xs text-slate-700 font-semibold">Kantor Urusan Agama (KUA) Kecamatan Gumukmas</p>
              <p className="text-[11px] text-slate-500">Kabupaten Jember, Jawa Timur</p>
            </div>
          </div>

          <hr className="border-emerald-800/30 my-4" />

          <div className="space-y-2">
            <span className="text-xs font-bold uppercase tracking-widest bg-emerald-100 text-emerald-900 px-3 py-1 rounded-full inline-flex items-center gap-1">
              <FileCheck className="w-3.5 h-3.5" /> Surat Tanda Lulus (STL Bimwin) Perorangan
            </span>
            <h2 className="text-xl sm:text-2xl font-extrabold text-emerald-950 font-serif">
              SURAT TANDA LULUS BIMBINGAN PERKAWINAN
            </h2>
            <p className="text-xs font-bold text-emerald-900">{stlNumber}</p>
          </div>

          <div className="my-6 space-y-3 text-left bg-white p-5 rounded-2xl border border-slate-200/80 shadow-sm">
            <p className="text-xs sm:text-sm text-slate-700 leading-relaxed font-medium">
              Berdasarkan hasil Evaluasi Bimbingan Perkawinan mandiri, dinyatakan bahwa:
            </p>
            <div className="py-3 px-4 bg-emerald-50/80 rounded-xl border border-emerald-200 space-y-1">
              <p className="text-sm sm:text-base font-bold text-emerald-950">Nama: {participantName || 'Peserta Bimwin'}</p>
              <p className="text-xs text-slate-600">NIK / No. Pendaftaran: {nik || '-'}</p>
              <p className="text-xs text-slate-600">Nilai Posttest: <span className="font-bold text-emerald-800">{score} / 100</span> (LULUS)</p>
            </div>
            <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
              Peserta tersebut di atas telah menyelesaikan seluruh modul pembinaan dan evaluasi bimbingan pra-nikah sesuai regulasi Kementerian Agama. STL Bimwin ini wajib ditunjukkan kepada <span className="font-semibold text-emerald-900">Admin KUA Gumukmas</span> guna mendapatkan Sertifikat Resmi Bimbingan Perkawinan.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-between pt-6 border-t border-slate-200 text-xs text-slate-600">
            <div className="text-left mb-6 sm:mb-0">
              <p>Dikeluarkan di: Gumukmas, Jember</p>
              <p className="font-semibold text-slate-800 mt-1">Tanggal: {currentDate}</p>
            </div>
            <div className="text-center sm:text-right min-w-[200px]">
              <p className="font-bold text-emerald-950 mb-12">Fasilitator,</p>
              <p className="font-bold text-slate-900 underline">{facilitatorName || 'H. Ahmad Fauzi, S.Ag'}</p>
            </div>
          </div>

        </div>

        {/* Actions */}
        <div className="mt-6 flex flex-wrap items-center justify-end gap-3 print:hidden">
          <button
            onClick={onClose}
            className="px-5 py-2.5 rounded-xl text-sm font-semibold bg-slate-100 hover:bg-slate-200 text-slate-700 transition"
          >
            Tutup
          </button>
          <button
            onClick={handlePrint}
            className="px-5 py-2.5 rounded-xl text-sm font-bold bg-emerald-800 hover:bg-emerald-900 text-white shadow-md transition flex items-center gap-2"
          >
            <Printer className="w-4 h-4" /> Cetak / Simpan ke PDF
          </button>
        </div>

      </div>
    </div>
  );
};
