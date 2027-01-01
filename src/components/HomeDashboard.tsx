import React from 'react';
import { BookOpen, Award, ShieldCheck, FileCheck, CheckCircle2, ArrowRight } from 'lucide-react';
import type { User } from 'firebase/auth';
import type { BimwinModule } from '../data/bimwinData';
import type { AppTab } from '../services/contentStorage';

interface HomeDashboardProps {
  user: User | null;
  modules: BimwinModule[];
  setActiveTab: (tab: AppTab) => void;
  pretestResult: { score: number; passed: boolean } | null;
  posttestResult: { score: number; passed: boolean } | null;
  onOpenCertificate: () => void;
}

export const HomeDashboard: React.FC<HomeDashboardProps> = ({
  user,
  modules,
  setActiveTab,
  pretestResult,
  posttestResult,
  onOpenCertificate,
}) => {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      {/* Welcome Banner */}
      <div className="bg-gradient-to-r from-emerald-800 via-emerald-700 to-teal-800 rounded-3xl p-6 sm:p-10 text-white shadow-xl relative overflow-hidden">
        <div className="absolute right-0 bottom-0 opacity-10 translate-x-8 translate-y-8 pointer-events-none">
          <BookOpen className="w-96 h-96 text-white" />
        </div>
        <div className="relative z-10 max-w-2xl">
          <div className="inline-flex items-center space-x-2 bg-emerald-900/60 px-3 py-1 rounded-full text-xs font-semibold text-amber-300 mb-4 border border-emerald-600/40">
            <span>KUA Kecamatan Gumukmas, Kabupaten Jember</span>
          </div>
          <h2 className="text-2xl sm:text-4xl font-extrabold tracking-tight mb-3">
            Selamat Datang, {user?.displayName || 'Calon Pengantin'}!
          </h2>
          <p className="text-emerald-100 text-sm sm:text-base leading-relaxed mb-6">
            Ikuti seluruh rangkaian Bimbingan Perkawinan (Bimwin) mandiri, kerjakan pretest dan posttest untuk menguji pemahaman Anda, lalu unduh Surat Tanda Lulus (STL Bimwin) untuk ditunjukkan kepada Admin KUA Gumukmas.
          </p>
          <div className="flex flex-wrap gap-3">
            <button
              onClick={() => setActiveTab('modules')}
              className="bg-amber-400 hover:bg-amber-300 text-emerald-950 font-bold px-5 py-3 rounded-xl shadow-md transition flex items-center gap-2 text-sm"
            >
              <BookOpen className="w-4 h-4" />
              Mulai Baca Materi
              <ArrowRight className="w-4 h-4" />
            </button>
            <button
              onClick={() => setActiveTab(pretestResult ? 'posttest' : 'pretest')}
              className="bg-emerald-900/80 hover:bg-emerald-900 text-white font-semibold px-5 py-3 rounded-xl border border-emerald-600 shadow-md transition flex items-center gap-2 text-sm"
            >
              <Award className="w-4 h-4" />
              {pretestResult ? 'Lanjut Posttest' : 'Kerjakan Pretest'}
            </button>
          </div>
        </div>
      </div>

      {/* Progress Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {/* Card 1: Modules */}
        <div className="bg-white rounded-2xl p-6 shadow-md border border-slate-100 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-4">
              <div className="w-12 h-12 rounded-xl bg-emerald-100 text-emerald-800 flex items-center justify-center font-bold">
                <BookOpen className="w-6 h-6" />
              </div>
              <span className="text-xs font-semibold text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-full">
                {modules.length} Modul
              </span>
            </div>
            <h3 className="font-bold text-slate-900 text-lg mb-1">Materi Bimwin</h3>
            <p className="text-xs text-slate-500 mb-4">Panduan lengkap keluarga sakinah & kesehatan reproduksi.</p>
          </div>
          <button
            onClick={() => setActiveTab('modules')}
            className="text-xs font-bold text-emerald-700 hover:text-emerald-900 flex items-center gap-1"
          >
            Buka Materi <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* Card 2: Pretest */}
        <div className="bg-white rounded-2xl p-6 shadow-md border border-slate-100 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-4">
              <div className="w-12 h-12 rounded-xl bg-teal-100 text-teal-800 flex items-center justify-center font-bold">
                <Award className="w-6 h-6" />
              </div>
              {pretestResult ? (
                <span className="text-xs font-semibold text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-full flex items-center gap-1">
                  <CheckCircle2 className="w-3.5 h-3.5" /> Selesai ({pretestResult.score})
                </span>
              ) : (
                <span className="text-xs font-semibold text-amber-700 bg-amber-50 px-2.5 py-1 rounded-full">
                  Belum
                </span>
              )}
            </div>
            <h3 className="font-bold text-slate-900 text-lg mb-1">Ujian Pretest</h3>
            <p className="text-xs text-slate-500 mb-4">Evaluasi awal pemahaman materi perkawinan.</p>
          </div>
          <button
            onClick={() => setActiveTab('pretest')}
            className="text-xs font-bold text-emerald-700 hover:text-emerald-900 flex items-center gap-1"
          >
            {pretestResult ? 'Ulangi / Lihat Hasil' : 'Mulai Pretest'} <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* Card 3: Posttest */}
        <div className="bg-white rounded-2xl p-6 shadow-md border border-slate-100 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-4">
              <div className="w-12 h-12 rounded-xl bg-emerald-100 text-emerald-800 flex items-center justify-center font-bold">
                <ShieldCheck className="w-6 h-6" />
              </div>
              {posttestResult ? (
                <span className={`text-xs font-semibold px-2.5 py-1 rounded-full flex items-center gap-1 ${
                  posttestResult.passed ? 'bg-emerald-50 text-emerald-700' : 'bg-red-50 text-red-700'
                }`}>
                  {posttestResult.passed ? <CheckCircle2 className="w-3.5 h-3.5" /> : null}
                  {posttestResult.score} ({posttestResult.passed ? 'Lulus' : 'Remedial'})
                </span>
              ) : (
                <span className="text-xs font-semibold text-slate-500 bg-slate-100 px-2.5 py-1 rounded-full">
                  Menunggu Pretest
                </span>
              )}
            </div>
            <h3 className="font-bold text-slate-900 text-lg mb-1">Ujian Posttest</h3>
            <p className="text-xs text-slate-500 mb-4">Evaluasi akhir penentu kelulusan sertifikat Bimwin.</p>
          </div>
          <button
            onClick={() => setActiveTab('posttest')}
            className="text-xs font-bold text-emerald-700 hover:text-emerald-900 flex items-center gap-1"
          >
            {posttestResult ? 'Lihat Posttest' : 'Mulai Posttest'} <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* Card 4: STL Bimwin */}
        <div className="bg-white rounded-2xl p-6 shadow-md border border-slate-100 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-4">
              <div className="w-12 h-12 rounded-xl bg-amber-100 text-amber-800 flex items-center justify-center font-bold">
                <FileCheck className="w-6 h-6" />
              </div>
              <span
                className={`text-xs font-semibold px-2.5 py-1 rounded-full ${
                  posttestResult?.passed
                    ? 'bg-emerald-50 text-emerald-700'
                    : 'bg-amber-50 text-amber-800'
                }`}
              >
                {posttestResult?.passed ? 'Siap Cetak' : 'Perorangan'}
              </span>
            </div>
            <h3 className="font-bold text-slate-900 text-lg mb-1">STL Bimwin</h3>
            <p className="text-xs text-slate-500 mb-4">
              Unduh Surat Tanda Lulus setelah lulus Posttest untuk ditunjukkan kepada Admin KUA.
            </p>
          </div>
          {posttestResult?.passed ? (
            <button
              onClick={onOpenCertificate}
              className="text-xs font-bold text-amber-700 hover:text-amber-900 flex items-center gap-1"
            >
              Lihat STL Bimwin <ArrowRight className="w-3.5 h-3.5" />
            </button>
          ) : (
            <button
              onClick={() => setActiveTab('posttest')}
              className="text-xs font-bold text-emerald-700 hover:text-emerald-900 flex items-center gap-1"
            >
              Kerjakan Posttest <ArrowRight className="w-3.5 h-3.5" />
            </button>
          )}
        </div>
      </div>

      {/* Modules Overview */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 shadow-md border border-slate-100">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h3 className="text-xl font-bold text-slate-900">Kurikulum Bimbingan Perkawinan</h3>
            <p className="text-xs text-slate-500">Materi resmi yang wajib dipelajari oleh calon pengantin KUA Gumukmas.</p>
          </div>
          <button
            onClick={() => setActiveTab('modules')}
            className="text-xs font-bold text-emerald-700 hover:text-emerald-900 flex items-center gap-1"
          >
            Lihat Semua Materi <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {modules.map((mod, idx) => (
            <div key={mod.id} className="p-5 rounded-2xl bg-slate-50 border border-slate-200/80 hover:border-emerald-300 transition flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-3">
                  <span className="text-xs font-bold bg-emerald-100 text-emerald-800 px-2.5 py-1 rounded-full">
                    Modul {idx + 1}
                  </span>
                  <span className="text-xs text-slate-500">{mod.duration}</span>
                </div>
                <h4 className="font-bold text-slate-900 text-base mb-1">{mod.title}</h4>
                <p className="text-xs text-slate-600 mb-3">{mod.subtitle}</p>
              </div>
              <button
                onClick={() => setActiveTab('modules')}
                className="mt-4 text-xs font-semibold text-emerald-700 hover:text-emerald-900 flex items-center gap-1"
              >
                Baca Modul <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
