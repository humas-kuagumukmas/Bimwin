import React from 'react';
import { Award, X, Printer, Download, CheckCircle2 } from 'lucide-react';

interface CertificateModalProps {
  isOpen: boolean;
  onClose: () => void;
  suamiName: string;
  istriName: string;
  score: number;
}

export const CertificateModal: React.FC<CertificateModalProps> = ({
  isOpen,
  onClose,
  suamiName,
  istriName,
  score,
}) => {
  if (!isOpen) return null;

  const handlePrint = () => {
    window.print();
  };

  const currentDate = new Date().toLocaleDateString('id-ID', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });

  const certNumber = `KUA.35.09.12/BIMWIN/${Math.floor(1000 + Math.random() * 9000)}/2026`;

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto">
      <div className="relative bg-white rounded-3xl max-w-4xl w-full p-6 sm:p-12 shadow-2xl border-4 border-amber-400 print:shadow-none print:border-none">
        
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-6 right-6 p-2 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-700 transition print:hidden"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Certificate Border Frame */}
        <div className="border-2 border-emerald-900/30 rounded-2xl p-6 sm:p-10 relative bg-gradient-to-b from-amber-50/40 via-white to-emerald-50/30 text-center">
          
          {/* Header */}
          <div className="flex items-center justify-center space-x-3 mb-4">
            <img
              src="/assets/aistudio/FB_IMG_1796700469729_c2adce06.jpg"
              alt="Logo KUA Gumukmas"
              className="w-14 h-14 rounded-xl object-cover shadow border-2 border-amber-400"
            />
            <div className="text-left">
              <h3 className="text-xs font-bold uppercase tracking-wider text-emerald-900">
                Kementerian Agama Republik Indonesia
              </h3>
              <p className="text-xs text-slate-600 font-semibold">Kantor Urusan Agama (KUA) Kecamatan Gumukmas</p>
            </div>
          </div>

          <hr className="border-amber-300/60 my-6" />

          <div className="space-y-3">
            <span className="text-xs font-bold uppercase tracking-widest bg-emerald-100 text-emerald-900 px-3 py-1 rounded-full">
              Sertifikat Kelulusan Bimbingan Perkawinan
            </span>
            <h2 className="text-2xl sm:text-4xl font-extrabold text-emerald-950 font-serif">
              SERTIFIKAT KELULUSAN
            </h2>
            <p className="text-xs text-slate-500">Nomor: {certNumber}</p>
          </div>

          <div className="my-8 space-y-4">
            <p className="text-slate-600 text-sm italic">
              Diberikan dengan penuh bangga kepada pasangan calon pengantin:
            </p>
            <div className="py-4 px-6 bg-white rounded-2xl shadow-sm border border-emerald-100 max-w-xl mx-auto">
              <h3 className="text-2xl sm:text-3xl font-bold text-emerald-950 font-serif mb-1">
                {suamiName || 'Calon Suami'} & {istriName || 'Calon Istri'}
              </h3>
              <p className="text-xs text-slate-500">
                Telah sukses menyelesaikan seluruh rangkaian materi & Ujian Posttest Bimbingan Perkawinan
              </p>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-4 max-w-lg mx-auto mb-8 text-xs bg-emerald-900/5 p-4 rounded-2xl border border-emerald-900/10">
            <div>
              <p className="text-slate-500">Nilai Posttest</p>
              <p className="font-bold text-emerald-900 text-lg">{score} / 100</p>
            </div>
            <div>
              <p className="text-slate-500">Predikat</p>
              <p className="font-bold text-emerald-900 text-lg">SANGAT BAIK</p>
            </div>
            <div>
              <p className="text-slate-500">Status</p>
              <p className="font-bold text-emerald-700 text-lg flex items-center justify-center gap-1">
                <CheckCircle2 className="w-4 h-4" /> LULUS
              </p>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-between pt-8 border-t border-slate-200 text-xs text-slate-600">
            <div className="text-left mb-4 sm:mb-0">
              <p>Diterbitkan di: Kecamatan Gumukmas</p>
              <p>Tanggal: {currentDate}</p>
            </div>
            <div className="text-center sm:text-right">
              <p className="font-bold text-emerald-950">Kepala KUA Kecamatan Gumukmas</p>
              <div className="h-16 flex items-center justify-center">
                <span className="font-serif italic text-emerald-800 text-sm font-bold opacity-80">
                  [Tanda Tangan & Cap Resmi]
                </span>
              </div>
              <p className="font-bold text-slate-900">H. Tim Pengampu Bimwin KUA</p>
            </div>
          </div>

        </div>

        {/* Actions */}
        <div className="mt-6 flex items-center justify-end space-x-3 print:hidden">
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
            <Printer className="w-4 h-4" /> Cetak / Unduh PDF
          </button>
        </div>

      </div>
    </div>
  );
};
