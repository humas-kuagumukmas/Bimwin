import React, { useEffect, useState } from 'react';
import { BookOpen, Clock, CheckCircle2, ChevronRight, Award } from 'lucide-react';
import type { BimwinModule } from '../data/bimwinData';
import type { AppTab } from '../services/contentStorage';

interface ModuleListProps {
  modules: BimwinModule[];
  setActiveTab: (tab: AppTab) => void;
}

export const ModuleList: React.FC<ModuleListProps> = ({ modules, setActiveTab }) => {
  const [selectedModId, setSelectedModId] = useState<string>(modules[0]?.id || '');
  const [completedModules, setCompletedModules] = useState<string[]>([]);

  useEffect(() => {
    if (modules.length > 0 && !modules.some((m) => m.id === selectedModId)) {
      setSelectedModId(modules[0].id);
    }
  }, [modules, selectedModId]);

  if (modules.length === 0) {
    return (
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16 text-center">
        <div className="bg-white rounded-3xl p-10 shadow-md border border-slate-100 space-y-4">
          <BookOpen className="w-12 h-12 mx-auto text-slate-300" />
          <h2 className="text-xl font-bold text-slate-900">Belum Ada Modul Materi</h2>
          <p className="text-sm text-slate-500">Tambahkan modul materi melalui menu Mode Admin.</p>
          <button
            onClick={() => setActiveTab('admin')}
            className="px-5 py-2.5 rounded-xl text-sm font-bold bg-emerald-800 hover:bg-emerald-900 text-white transition"
          >
            Buka Mode Admin
          </button>
        </div>
      </div>
    );
  }

  const currentModule = modules.find((m) => m.id === selectedModId) || modules[0];

  const toggleCompleted = (id: string) => {
    if (completedModules.includes(id)) {
      setCompletedModules(completedModules.filter((mId) => mId !== id));
    } else {
      setCompletedModules([...completedModules, id]);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8">
        <span className="text-xs font-semibold text-emerald-700 bg-emerald-50 px-3 py-1 rounded-full border border-emerald-200">
          Kurikulum Resmi KUA Gumukmas
        </span>
        <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mt-2">
          Modul Materi Bimbingan Perkawinan
        </h2>
        <p className="text-slate-600 text-sm mt-1">
          Pelajari seluruh materi di bawah ini sebelum mengerjakan Ujian Posttest untuk memastikan kelulusan dan pemahaman keluarga sakinah.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Sidebar module list */}
        <div className="lg:col-span-4 space-y-3">
          {modules.map((mod, idx) => {
            const isSelected = mod.id === selectedModId;
            const isDone = completedModules.includes(mod.id);
            return (
              <button
                key={mod.id}
                onClick={() => setSelectedModId(mod.id)}
                className={`w-full text-left p-4 rounded-2xl transition border flex items-center justify-between shadow-sm ${
                  isSelected
                    ? 'bg-emerald-900 text-white border-emerald-900 shadow-md'
                    : 'bg-white hover:bg-slate-50 text-slate-800 border-slate-200'
                }`}
              >
                <div className="flex items-center space-x-3">
                  <div
                    className={`w-8 h-8 rounded-xl flex items-center justify-center font-bold text-xs ${
                      isSelected ? 'bg-amber-400 text-emerald-950' : 'bg-emerald-100 text-emerald-800'
                    }`}
                  >
                    {idx + 1}
                  </div>
                  <div>
                    <h4 className={`font-bold text-sm ${isSelected ? 'text-white' : 'text-slate-900'}`}>
                      {mod.title.split(':')[1] || mod.title}
                    </h4>
                    <span className={`text-[11px] ${isSelected ? 'text-emerald-200' : 'text-slate-500'}`}>
                      {mod.duration}
                    </span>
                  </div>
                </div>
                {isDone && <CheckCircle2 className={`w-5 h-5 ${isSelected ? 'text-amber-300' : 'text-emerald-600'}`} />}
              </button>
            );
          })}

          <div className="p-5 bg-gradient-to-br from-amber-50 to-orange-50 rounded-2xl border border-amber-200 text-amber-900 mt-6">
            <h4 className="font-bold text-sm mb-1 flex items-center gap-1.5">
              <Award className="w-4 h-4 text-amber-700" /> Tips Kelulusan Bimwin
            </h4>
            <p className="text-xs text-amber-800 leading-relaxed">
              Pastikan Anda membaca seluruh ringkasan modul dan mencatat poin-poin penting agar dapat lulus Posttest dengan nilai minimal 70.
            </p>
          </div>
        </div>

        {/* Main Content Detail */}
        <div className="lg:col-span-8 bg-white rounded-3xl p-6 sm:p-8 shadow-md border border-slate-100 flex flex-col justify-between">
          <div>
            <div className="flex flex-wrap items-center justify-between gap-2 pb-6 border-b border-slate-100 mb-6">
              <div>
                <span className="text-xs font-semibold bg-emerald-100 text-emerald-800 px-3 py-1 rounded-full">
                  {currentModule.instructor}
                </span>
                <h3 className="text-xl sm:text-2xl font-extrabold text-slate-900 mt-2">
                  {currentModule.title}
                </h3>
                <p className="text-slate-600 text-sm mt-1">{currentModule.subtitle}</p>
              </div>
              <div className="flex items-center text-xs text-slate-500 bg-slate-100 px-3 py-1.5 rounded-xl">
                <Clock className="w-4 h-4 mr-1 text-slate-600" />
                {currentModule.duration}
              </div>
            </div>

            {/* Summary Points */}
            <div className="space-y-4 mb-8">
              <h4 className="font-bold text-slate-900 text-base">Ringkasan Materi Utama</h4>
              {currentModule.summary.map((para, i) => (
                <div key={i} className="flex items-start space-x-3 bg-slate-50 p-4 rounded-2xl border border-slate-200/60">
                  <div className="w-6 h-6 rounded-full bg-emerald-800 text-white flex items-center justify-center font-bold text-xs shrink-0 mt-0.5">
                    {i + 1}
                  </div>
                  <p className="text-slate-700 text-sm leading-relaxed">{para}</p>
                </div>
              ))}
            </div>

            {/* Key Takeaways */}
            <div className="bg-emerald-50/60 border border-emerald-200 p-5 rounded-2xl mb-8">
              <h4 className="font-bold text-emerald-900 text-sm mb-3">Poin Penting (Key Takeaways)</h4>
              <ul className="space-y-2">
                {currentModule.keyTakeaways.map((item, idx) => (
                  <li key={idx} className="flex items-start space-x-2 text-xs sm:text-sm text-emerald-900">
                    <span className="text-emerald-700 font-bold">•</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="pt-6 border-t border-slate-100 flex items-center justify-between">
            <button
              onClick={() => toggleCompleted(currentModule.id)}
              className={`px-4 py-2.5 rounded-xl font-semibold text-xs sm:text-sm transition flex items-center gap-2 ${
                completedModules.includes(currentModule.id)
                  ? 'bg-emerald-100 text-emerald-800 border border-emerald-300'
                  : 'bg-emerald-800 text-white hover:bg-emerald-900 shadow-md'
              }`}
            >
              <CheckCircle2 className="w-4 h-4" />
              {completedModules.includes(currentModule.id) ? 'Modul Telah Dibaca' : 'Tandai Sudah Dibaca'}
            </button>

            <button
              onClick={() => setActiveTab('pretest')}
              className="px-4 py-2.5 rounded-xl font-semibold text-xs sm:text-sm bg-amber-400 hover:bg-amber-300 text-emerald-950 transition flex items-center gap-1 shadow-md"
            >
              Lanjut ke Pretest <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
