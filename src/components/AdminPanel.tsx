import React, { useMemo, useRef, useState } from 'react';
import {
  BookOpen,
  CheckCircle2,
  ClipboardList,
  Download,
  Pencil,
  Plus,
  RotateCcw,
  Search,
  ShieldAlert,
  Trash2,
  Upload,
  X,
} from 'lucide-react';
import type { BimwinModule, Question } from '../data/bimwinData';
import { parseContentBundle, type BimwinContentBundle } from '../services/contentStorage';

const OFFICIAL_ADMIN_EMAIL = 'humaskuagumukmas@gmail.com';

const ICON_OPTIONS = [
  { value: 'HeartHandshake', label: 'Keluarga / Pernikahan' },
  { value: 'Users', label: 'Psikologi / Komunikasi' },
  { value: 'Activity', label: 'Kesehatan Reproduksi' },
  { value: 'ShieldCheck', label: 'Ketahanan / Hukum' },
  { value: 'BookOpen', label: 'Umum / Literasi' },
];

interface AdminPanelProps {
  userEmail?: string;
  modules: BimwinModule[];
  pretestQuestions: Question[];
  posttestQuestions: Question[];
  onSaveModules: (modules: BimwinModule[]) => void;
  onResetModules: () => void;
  onSavePretest: (questions: Question[]) => void;
  onResetPretest: () => void;
  onSavePosttest: (questions: Question[]) => void;
  onResetPosttest: () => void;
  onImportBundle: (bundle: BimwinContentBundle) => void;
}

type ConfirmAction = {
  title: string;
  description: string;
  confirmLabel: string;
  onConfirm: () => void;
};

interface ModuleFormState {
  id: string | null;
  title: string;
  subtitle: string;
  duration: string;
  instructor: string;
  iconName: string;
  summary: string[];
  keyTakeaways: string[];
}

interface QuestionFormState {
  id: number | null;
  target: 'pretest' | 'posttest';
  category: string;
  question: string;
  options: [string, string, string, string];
  correctAnswer: number;
  explanation: string;
}

const emptyModuleForm = (): ModuleFormState => ({
  id: null,
  title: '',
  subtitle: '',
  duration: '45 Menit',
  instructor: 'Penghulu / Penyuluh KUA Gumukmas',
  iconName: 'BookOpen',
  summary: [''],
  keyTakeaways: [''],
});

const emptyQuestionForm = (target: 'pretest' | 'posttest'): QuestionFormState => ({
  id: null,
  target,
  category: 'Regulasi KHI',
  question: '',
  options: ['', '', '', ''],
  correctAnswer: 0,
  explanation: '',
});

export const AdminPanel: React.FC<AdminPanelProps> = ({
  userEmail,
  modules,
  pretestQuestions,
  posttestQuestions,
  onSaveModules,
  onResetModules,
  onSavePretest,
  onResetPretest,
  onSavePosttest,
  onResetPosttest,
  onImportBundle,
}) => {
  const [section, setSection] = useState<'materi' | 'soal'>('materi');
  const [quizTarget, setQuizTarget] = useState<'pretest' | 'posttest'>('pretest');
  const [searchTerm, setSearchTerm] = useState('');
  const [statusMessage, setStatusMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

  const [moduleForm, setModuleForm] = useState<ModuleFormState | null>(null);
  const [moduleError, setModuleError] = useState<string | null>(null);

  const [questionForm, setQuestionForm] = useState<QuestionFormState | null>(null);
  const [questionError, setQuestionError] = useState<string | null>(null);

  const [confirmAction, setConfirmAction] = useState<ConfirmAction | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const isOfficialAdmin = userEmail?.toLowerCase() === OFFICIAL_ADMIN_EMAIL;

  const activeQuestions = quizTarget === 'pretest' ? pretestQuestions : posttestQuestions;

  const filteredQuestions = useMemo(() => {
    const q = searchTerm.trim().toLowerCase();
    if (!q) return activeQuestions;
    return activeQuestions.filter(
      (item) =>
        item.question.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q) ||
        item.explanation.toLowerCase().includes(q) ||
        item.options.some((opt) => opt.toLowerCase().includes(q))
    );
  }, [activeQuestions, searchTerm]);

  const showToast = (type: 'success' | 'error', text: string) => {
    setStatusMessage({ type, text });
    window.setTimeout(() => {
      setStatusMessage((prev) => (prev?.text === text ? null : prev));
    }, 4000);
  };

  // --- Module handlers ---
  const openAddModule = () => {
    setModuleError(null);
    setModuleForm(emptyModuleForm());
  };

  const openEditModule = (mod: BimwinModule) => {
    setModuleError(null);
    setModuleForm({
      id: mod.id,
      title: mod.title,
      subtitle: mod.subtitle,
      duration: mod.duration,
      instructor: mod.instructor,
      iconName: mod.iconName || 'BookOpen',
      summary: mod.summary.length > 0 ? [...mod.summary] : [''],
      keyTakeaways: mod.keyTakeaways.length > 0 ? [...mod.keyTakeaways] : [''],
    });
  };

  const handleSaveModuleForm = (e: React.FormEvent) => {
    e.preventDefault();
    if (!moduleForm) return;

    const cleanTitle = moduleForm.title.trim();
    const cleanSubtitle = moduleForm.subtitle.trim();
    const cleanDuration = moduleForm.duration.trim();
    const cleanInstructor = moduleForm.instructor.trim();
    const cleanSummary = moduleForm.summary.map((s) => s.trim()).filter(Boolean);
    const cleanTakeaways = moduleForm.keyTakeaways.map((t) => t.trim()).filter(Boolean);

    if (!cleanTitle || !cleanSubtitle || !cleanDuration || !cleanInstructor) {
      setModuleError('Judul, subjudul, durasi, dan pengampu wajib diisi.');
      return;
    }
    if (cleanSummary.length === 0) {
      setModuleError('Minimal isi 1 paragraf ringkasan materi.');
      return;
    }

    const savedItem: BimwinModule = {
      id: moduleForm.id || `modul-${Date.now()}`,
      title: cleanTitle,
      subtitle: cleanSubtitle,
      duration: cleanDuration,
      instructor: cleanInstructor,
      iconName: moduleForm.iconName,
      summary: cleanSummary,
      keyTakeaways: cleanTakeaways.length > 0 ? cleanTakeaways : ['Pahami dan terapkan materi dalam rumah tangga.'],
    };

    if (moduleForm.id) {
      onSaveModules(modules.map((m) => (m.id === moduleForm.id ? savedItem : m)));
      showToast('success', 'Modul materi berhasil diperbarui.');
    } else {
      onSaveModules([...modules, savedItem]);
      showToast('success', 'Modul materi baru berhasil ditambahkan.');
    }
    setModuleForm(null);
  };

  const requestDeleteModule = (mod: BimwinModule) => {
    setConfirmAction({
      title: 'Hapus Modul Materi?',
      description: `Modul "${mod.title}" akan dihapus dari daftar materi Bimwin.`,
      confirmLabel: 'Hapus Modul',
      onConfirm: () => {
        onSaveModules(modules.filter((m) => m.id !== mod.id));
        showToast('success', 'Modul materi berhasil dihapus.');
        setConfirmAction(null);
      },
    });
  };

  const requestResetModules = () => {
    setConfirmAction({
      title: 'Kembalikan Materi Bawaan?',
      description: 'Semua perubahan dan modul tambahan akan diganti kembali ke 4 modul resmi KUA Gumukmas bawaan.',
      confirmLabel: 'Reset Materi',
      onConfirm: () => {
        onResetModules();
        showToast('success', 'Daftar materi dikembalikan ke pengaturan bawaan.');
        setConfirmAction(null);
      },
    });
  };

  // --- Question handlers ---
  const openAddQuestion = () => {
    setQuestionError(null);
    setQuestionForm(emptyQuestionForm(quizTarget));
  };

  const openEditQuestion = (q: Question) => {
    setQuestionError(null);
    setQuestionForm({
      id: q.id,
      target: quizTarget,
      category: q.category,
      question: q.question,
      options: [q.options[0] || '', q.options[1] || '', q.options[2] || '', q.options[3] || ''],
      correctAnswer: q.correctAnswer,
      explanation: q.explanation,
    });
  };

  const handleSaveQuestionForm = (e: React.FormEvent) => {
    e.preventDefault();
    if (!questionForm) return;

    const cleanCategory = questionForm.category.trim();
    const cleanQuestion = questionForm.question.trim();
    const cleanOptions = questionForm.options.map((o) => o.trim());
    const cleanExplanation = questionForm.explanation.trim();

    if (!cleanCategory || !cleanQuestion || !cleanExplanation) {
      setQuestionError('Kategori, teks pertanyaan, dan pembahasan wajib diisi.');
      return;
    }
    if (cleanOptions.some((o) => !o)) {
      setQuestionError('Keempat pilihan jawaban (A, B, C, D) wajib diisi.');
      return;
    }

    const list = questionForm.target === 'pretest' ? pretestQuestions : posttestQuestions;
    const saveFn = questionForm.target === 'pretest' ? onSavePretest : onSavePosttest;
    const label = questionForm.target === 'pretest' ? 'Pretest' : 'Posttest';

    if (questionForm.id !== null) {
      const updated: Question = {
        id: questionForm.id,
        category: cleanCategory,
        question: cleanQuestion,
        options: cleanOptions,
        correctAnswer: questionForm.correctAnswer,
        explanation: cleanExplanation,
      };
      saveFn(list.map((item) => (item.id === questionForm.id ? updated : item)));
      showToast('success', `Soal ${label} berhasil diperbarui.`);
    } else {
      const nextId = list.reduce((max, item) => Math.max(max, item.id), 0) + 1;
      const created: Question = {
        id: nextId,
        category: cleanCategory,
        question: cleanQuestion,
        options: cleanOptions,
        correctAnswer: questionForm.correctAnswer,
        explanation: cleanExplanation,
      };
      saveFn([...list, created]);
      showToast('success', `Soal ${label} baru berhasil ditambahkan.`);
    }

    setQuizTarget(questionForm.target);
    setQuestionForm(null);
  };

  const requestDeleteQuestion = (q: Question) => {
    const label = quizTarget === 'pretest' ? 'Pretest' : 'Posttest';
    const list = quizTarget === 'pretest' ? pretestQuestions : posttestQuestions;
    const saveFn = quizTarget === 'pretest' ? onSavePretest : onSavePosttest;

    setConfirmAction({
      title: `Hapus Soal ${label}?`,
      description: `Soal "${q.question.slice(0, 90)}${q.question.length > 90 ? '...' : ''}" akan dihapus dari bank soal ${label}.`,
      confirmLabel: 'Hapus Soal',
      onConfirm: () => {
        saveFn(list.filter((item) => item.id !== q.id));
        showToast('success', `Soal ${label} berhasil dihapus.`);
        setConfirmAction(null);
      },
    });
  };

  const requestResetQuestions = () => {
    const label = quizTarget === 'pretest' ? 'Pretest' : 'Posttest';
    setConfirmAction({
      title: `Kembalikan Soal ${label} Bawaan?`,
      description: `Semua perubahan dan soal tambahan pada ${label} akan diganti kembali ke bank soal bawaan.`,
      confirmLabel: `Reset Soal ${label}`,
      onConfirm: () => {
        if (quizTarget === 'pretest') {
          onResetPretest();
        } else {
          onResetPosttest();
        }
        showToast('success', `Bank soal ${label} dikembalikan ke pengaturan bawaan.`);
        setConfirmAction(null);
      },
    });
  };

  // --- Backup JSON handlers ---
  const handleExport = () => {
    const bundle: BimwinContentBundle = {
      modules,
      pretestQuestions,
      posttestQuestions,
    };
    const blob = new Blob([JSON.stringify(bundle, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `bimwin_kua_gumukmas_backup_${new Date().toISOString().slice(0, 10)}.json`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
    showToast('success', 'Cadangan Materi & Soal berhasil diunduh (.json).');
  };

  const handleImportFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const content = typeof reader.result === 'string' ? reader.result : '';
      const parsed = parseContentBundle(content);
      if (!parsed) {
        showToast('error', 'Format file JSON tidak valid. Gunakan file hasil ekspor aplikasi ini.');
        return;
      }
      onImportBundle(parsed);
      showToast(
        'success',
        `Berhasil mengimpor ${parsed.modules.length} modul, ${parsed.pretestQuestions.length} soal pretest, dan ${parsed.posttestQuestions.length} soal posttest.`
      );
    };
    reader.readAsText(file);
    e.target.value = '';
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      {/* Header Banner */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 shadow-md border border-slate-100 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs font-bold uppercase tracking-wider bg-amber-100 text-amber-900 px-3 py-1 rounded-full border border-amber-300">
              Mode Admin
            </span>
            {isOfficialAdmin ? (
              <span className="text-xs font-semibold bg-emerald-50 text-emerald-800 px-3 py-1 rounded-full border border-emerald-200 flex items-center gap-1">
                <CheckCircle2 className="w-3.5 h-3.5" /> Terverifikasi: {userEmail}
              </span>
            ) : (
              <span className="text-xs font-semibold bg-slate-100 text-slate-600 px-3 py-1 rounded-full border border-slate-200">
                Penyimpanan Lokal Browser
              </span>
            )}
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mt-2">
            Kelola Materi & Bank Soal Bimwin
          </h2>
          <p className="text-slate-600 text-sm mt-1">
            Tambah, ubah, atau hapus modul materi dan soal Pretest/Posttest beserta pembahasan. Perubahan langsung aktif di seluruh aplikasi dan tersimpan di browser ini.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2 shrink-0">
          <button
            onClick={handleExport}
            className="px-4 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold text-xs transition flex items-center gap-1.5"
          >
            <Download className="w-4 h-4" /> Ekspor JSON
          </button>
          <button
            onClick={() => fileInputRef.current?.click()}
            className="px-4 py-2.5 rounded-xl bg-emerald-800 hover:bg-emerald-900 text-white font-bold text-xs shadow-md transition flex items-center gap-1.5"
          >
            <Upload className="w-4 h-4" /> Impor JSON
          </button>
          <input
            ref={fileInputRef}
            type="file"
            accept="application/json,.json"
            onChange={handleImportFile}
            className="hidden"
          />
        </div>
      </div>

      {/* Info Notice when not official email */}
      {!isOfficialAdmin && (
        <div className="bg-amber-50 border border-amber-200 rounded-2xl p-4 flex items-start gap-3 text-xs text-amber-900">
          <ShieldAlert className="w-4 h-4 text-amber-700 shrink-0 mt-0.5" />
          <p className="leading-relaxed">
            Perubahan Materi &amp; Soal disimpan pada browser perangkat ini. Gunakan tombol <strong>Ekspor JSON</strong> untuk mencadangkan atau memindahkan data ke perangkat lain. Masuk dengan akun Google resmi <strong>{OFFICIAL_ADMIN_EMAIL}</strong> untuk sinkronisasi rekap nilai ke Google Drive.
          </p>
        </div>
      )}

      {/* Toast Message */}
      {statusMessage && (
        <div
          className={`rounded-2xl px-4 py-3 text-xs sm:text-sm font-semibold border flex items-center justify-between ${
            statusMessage.type === 'success'
              ? 'bg-emerald-50 border-emerald-200 text-emerald-900'
              : 'bg-red-50 border-red-200 text-red-800'
          }`}
        >
          <span>{statusMessage.text}</span>
          <button onClick={() => setStatusMessage(null)} className="p-1 hover:opacity-70">
            <X className="w-4 h-4" />
          </button>
        </div>
      )}

      {/* Section Switcher */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="inline-flex bg-white p-1.5 rounded-2xl border border-slate-200 shadow-sm">
          <button
            onClick={() => setSection('materi')}
            className={`px-4 py-2.5 rounded-xl text-sm font-bold transition flex items-center gap-2 ${
              section === 'materi'
                ? 'bg-emerald-800 text-white shadow'
                : 'text-slate-600 hover:bg-slate-100'
            }`}
          >
            <BookOpen className="w-4 h-4" /> Kelola Materi ({modules.length})
          </button>
          <button
            onClick={() => setSection('soal')}
            className={`px-4 py-2.5 rounded-xl text-sm font-bold transition flex items-center gap-2 ${
              section === 'soal'
                ? 'bg-emerald-800 text-white shadow'
                : 'text-slate-600 hover:bg-slate-100'
            }`}
          >
            <ClipboardList className="w-4 h-4" /> Kelola Soal ({pretestQuestions.length + posttestQuestions.length})
          </button>
        </div>

        {section === 'materi' ? (
          <div className="flex items-center gap-2">
            <button
              onClick={requestResetModules}
              className="px-4 py-2.5 rounded-xl text-xs font-semibold bg-white border border-slate-200 text-slate-600 hover:bg-slate-50 transition flex items-center gap-1.5"
            >
              <RotateCcw className="w-3.5 h-3.5" /> Reset Bawaan
            </button>
            <button
              onClick={openAddModule}
              className="px-5 py-2.5 rounded-xl text-xs sm:text-sm font-bold bg-amber-400 hover:bg-amber-300 text-emerald-950 shadow-md transition flex items-center gap-1.5"
            >
              <Plus className="w-4 h-4" /> Tambah Modul
            </button>
          </div>
        ) : (
          <div className="flex items-center gap-2">
            <button
              onClick={requestResetQuestions}
              className="px-4 py-2.5 rounded-xl text-xs font-semibold bg-white border border-slate-200 text-slate-600 hover:bg-slate-50 transition flex items-center gap-1.5"
            >
              <RotateCcw className="w-3.5 h-3.5" /> Reset {quizTarget === 'pretest' ? 'Pretest' : 'Posttest'}
            </button>
            <button
              onClick={openAddQuestion}
              className="px-5 py-2.5 rounded-xl text-xs sm:text-sm font-bold bg-amber-400 hover:bg-amber-300 text-emerald-950 shadow-md transition flex items-center gap-1.5"
            >
              <Plus className="w-4 h-4" /> Tambah Soal
            </button>
          </div>
        )}
      </div>

      {/* MATERI SECTION */}
      {section === 'materi' && (
        <div className="space-y-4">
          {modules.length === 0 ? (
            <div className="bg-white rounded-3xl p-12 text-center border border-slate-100 shadow-sm">
              <BookOpen className="w-12 h-12 mx-auto text-slate-300 mb-3" />
              <p className="font-bold text-slate-700">Belum ada modul materi</p>
              <p className="text-xs text-slate-500 mt-1 mb-4">Klik tombol Tambah Modul untuk membuat materi baru atau Reset Bawaan.</p>
              <button
                onClick={openAddModule}
                className="px-5 py-2.5 rounded-xl text-xs font-bold bg-emerald-800 text-white hover:bg-emerald-900 transition"
              >
                + Tambah Modul Pertama
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {modules.map((mod, idx) => (
                <div
                  key={mod.id}
                  className="bg-white rounded-2xl p-6 shadow-md border border-slate-100 flex flex-col justify-between gap-4"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-3">
                      <span className="text-xs font-bold bg-emerald-100 text-emerald-800 px-2.5 py-1 rounded-full">
                        Modul {idx + 1}
                      </span>
                      <span className="text-xs text-slate-500">{mod.duration}</span>
                    </div>
                    <h3 className="font-bold text-slate-900 text-base leading-snug">{mod.title}</h3>
                    <p className="text-xs text-slate-600 mt-1">{mod.subtitle}</p>
                    <p className="text-[11px] font-semibold text-emerald-700 mt-3">
                      Pengampu: {mod.instructor}
                    </p>
                    <div className="flex items-center gap-3 mt-2 text-[11px] text-slate-500">
                      <span>{mod.summary.length} paragraf ringkasan</span>
                      <span>•</span>
                      <span>{mod.keyTakeaways.length} poin penting</span>
                    </div>
                  </div>
                  <div className="pt-4 border-t border-slate-100 flex items-center justify-end gap-2">
                    <button
                      onClick={() => openEditModule(mod)}
                      className="px-3.5 py-2 rounded-xl text-xs font-bold bg-emerald-50 hover:bg-emerald-100 text-emerald-800 transition flex items-center gap-1.5"
                    >
                      <Pencil className="w-3.5 h-3.5" /> Edit
                    </button>
                    <button
                      onClick={() => requestDeleteModule(mod)}
                      className="px-3.5 py-2 rounded-xl text-xs font-bold bg-red-50 hover:bg-red-100 text-red-700 transition flex items-center gap-1.5"
                    >
                      <Trash2 className="w-3.5 h-3.5" /> Hapus
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* SOAL SECTION */}
      {section === 'soal' && (
        <div className="bg-white rounded-3xl shadow-md border border-slate-100 overflow-hidden">
          <div className="p-5 sm:p-6 border-b border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="inline-flex bg-slate-100 p-1 rounded-xl">
              <button
                onClick={() => setQuizTarget('pretest')}
                className={`px-4 py-2 rounded-lg text-xs font-bold transition ${
                  quizTarget === 'pretest' ? 'bg-white text-emerald-900 shadow-sm' : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                Bank Soal Pretest ({pretestQuestions.length})
              </button>
              <button
                onClick={() => setQuizTarget('posttest')}
                className={`px-4 py-2 rounded-lg text-xs font-bold transition ${
                  quizTarget === 'posttest' ? 'bg-white text-emerald-900 shadow-sm' : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                Bank Soal Posttest ({posttestQuestions.length})
              </button>
            </div>

            <div className="relative w-full sm:w-72">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Cari pertanyaan atau kategori..."
                className="w-full pl-9 pr-3 py-2 rounded-xl border border-slate-200 text-xs focus:outline-none focus:ring-2 focus:ring-emerald-600"
              />
            </div>
          </div>

          {filteredQuestions.length === 0 ? (
            <div className="p-12 text-center text-slate-500">
              <ClipboardList className="w-12 h-12 mx-auto text-slate-300 mb-3" />
              <p className="font-bold text-slate-700">Tidak ada soal ditemukan</p>
              <p className="text-xs text-slate-400 mt-1">
                {searchTerm ? 'Coba kata kunci pencarian lain.' : 'Klik tombol Tambah Soal untuk menambahkan pertanyaan baru.'}
              </p>
            </div>
          ) : (
            <div className="divide-y divide-slate-100">
              {filteredQuestions.map((q, idx) => (
                <div key={q.id} className="p-5 sm:p-6 hover:bg-slate-50/70 transition space-y-3">
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div className="space-y-1 flex-1 min-w-[220px]">
                      <div className="flex items-center gap-2">
                        <span className="text-[11px] font-bold bg-emerald-100 text-emerald-900 px-2 py-0.5 rounded">
                          #{idx + 1}
                        </span>
                        <span className="text-[11px] font-bold bg-amber-50 text-amber-800 px-2 py-0.5 rounded border border-amber-200">
                          {q.category}
                        </span>
                      </div>
                      <h4 className="font-bold text-slate-900 text-sm sm:text-base leading-snug">{q.question}</h4>
                    </div>
                    <div className="flex items-center gap-2 shrink-0">
                      <button
                        onClick={() => openEditQuestion(q)}
                        className="px-3 py-1.5 rounded-lg text-xs font-bold bg-emerald-50 hover:bg-emerald-100 text-emerald-800 transition flex items-center gap-1"
                      >
                        <Pencil className="w-3.5 h-3.5" /> Edit
                      </button>
                      <button
                        onClick={() => requestDeleteQuestion(q)}
                        className="px-3 py-1.5 rounded-lg text-xs font-bold bg-red-50 hover:bg-red-100 text-red-700 transition flex items-center gap-1"
                      >
                        <Trash2 className="w-3.5 h-3.5" /> Hapus
                      </button>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {q.options.map((opt, optIdx) => {
                      const isKey = optIdx === q.correctAnswer;
                      return (
                        <div
                          key={optIdx}
                          className={`text-xs px-3 py-2 rounded-xl border flex items-start gap-2 ${
                            isKey
                              ? 'bg-emerald-50 border-emerald-300 text-emerald-950 font-semibold'
                              : 'bg-white border-slate-200 text-slate-600'
                          }`}
                        >
                          <span className="font-bold shrink-0">{String.fromCharCode(65 + optIdx)}.</span>
                          <span>{opt}</span>
                        </div>
                      );
                    })}
                  </div>

                  <div className="text-xs text-slate-600 bg-slate-50 border border-slate-200/80 rounded-xl px-3.5 py-2.5">
                    <span className="font-bold text-emerald-800">Pembahasan: </span>
                    {q.explanation}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* MODULE EDITOR MODAL */}
      {moduleForm && (
        <div className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-white rounded-3xl max-w-2xl w-full p-6 sm:p-8 shadow-2xl border border-slate-200 my-8 max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between pb-4 border-b border-slate-100 mb-5">
              <h3 className="text-xl font-extrabold text-slate-900">
                {moduleForm.id ? 'Edit Modul Materi' : 'Tambah Modul Materi Baru'}
              </h3>
              <button
                onClick={() => setModuleForm(null)}
                className="p-2 rounded-full hover:bg-slate-100 text-slate-600 transition"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {moduleError && (
              <div className="mb-4 p-3 rounded-xl bg-red-50 border border-red-200 text-xs font-semibold text-red-700">
                {moduleError}
              </div>
            )}

            <form onSubmit={handleSaveModuleForm} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Judul Modul</label>
                <input
                  type="text"
                  value={moduleForm.title}
                  onChange={(e) => setModuleForm({ ...moduleForm, title: e.target.value })}
                  placeholder="cth: Modul 5: Literasi Digital Keluarga Sakinah"
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-600"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Subjudul / Fokus Bahasan</label>
                <input
                  type="text"
                  value={moduleForm.subtitle}
                  onChange={(e) => setModuleForm({ ...moduleForm, subtitle: e.target.value })}
                  placeholder="Ringkasan singkat topik modul"
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-600"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Durasi</label>
                  <input
                    type="text"
                    value={moduleForm.duration}
                    onChange={(e) => setModuleForm({ ...moduleForm, duration: e.target.value })}
                    placeholder="cth: 45 Menit"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-600"
                  />
                </div>
                <div className="sm:col-span-2">
                  <label className="block text-xs font-bold text-slate-700 mb-1">Pengampu / Narasumber</label>
                  <input
                    type="text"
                    value={moduleForm.instructor}
                    onChange={(e) => setModuleForm({ ...moduleForm, instructor: e.target.value })}
                    placeholder="cth: Penyuluh Agama Islam KUA Gumukmas"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-600"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Kategori Ikon</label>
                <select
                  value={moduleForm.iconName}
                  onChange={(e) => setModuleForm({ ...moduleForm, iconName: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-emerald-600"
                >
                  {ICON_OPTIONS.map((opt) => (
                    <option key={opt.value} value={opt.value}>
                      {opt.label}
                    </option>
                  ))}
                </select>
              </div>

              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <label className="text-xs font-bold text-slate-700">Ringkasan Materi Utama (Paragraf)</label>
                  <button
                    type="button"
                    onClick={() => setModuleForm({ ...moduleForm, summary: [...moduleForm.summary, ''] })}
                    className="text-xs font-bold text-emerald-700 hover:text-emerald-900 flex items-center gap-1"
                  >
                    <Plus className="w-3.5 h-3.5" /> Tambah Paragraf
                  </button>
                </div>
                {moduleForm.summary.map((para, i) => (
                  <div key={i} className="flex items-start gap-2">
                    <textarea
                      rows={3}
                      value={para}
                      onChange={(e) => {
                        const next = [...moduleForm.summary];
                        next[i] = e.target.value;
                        setModuleForm({ ...moduleForm, summary: next });
                      }}
                      placeholder={`Paragraf ${i + 1}...`}
                      className="flex-1 px-3.5 py-2 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-600"
                    />
                    {moduleForm.summary.length > 1 && (
                      <button
                        type="button"
                        onClick={() => {
                          const next = moduleForm.summary.filter((_, idx) => idx !== i);
                          setModuleForm({ ...moduleForm, summary: next });
                        }}
                        className="p-2 rounded-lg text-red-600 hover:bg-red-50 transition"
                        title="Hapus paragraf"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    )}
                  </div>
                ))}
              </div>

              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <label className="text-xs font-bold text-slate-700">Poin Penting (Key Takeaways)</label>
                  <button
                    type="button"
                    onClick={() => setModuleForm({ ...moduleForm, keyTakeaways: [...moduleForm.keyTakeaways, ''] })}
                    className="text-xs font-bold text-emerald-700 hover:text-emerald-900 flex items-center gap-1"
                  >
                    <Plus className="w-3.5 h-3.5" /> Tambah Poin
                  </button>
                </div>
                {moduleForm.keyTakeaways.map((point, i) => (
                  <div key={i} className="flex items-center gap-2">
                    <input
                      type="text"
                      value={point}
                      onChange={(e) => {
                        const next = [...moduleForm.keyTakeaways];
                        next[i] = e.target.value;
                        setModuleForm({ ...moduleForm, keyTakeaways: next });
                      }}
                      placeholder={`Poin penting ${i + 1}...`}
                      className="flex-1 px-3.5 py-2 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-600"
                    />
                    {moduleForm.keyTakeaways.length > 1 && (
                      <button
                        type="button"
                        onClick={() => {
                          const next = moduleForm.keyTakeaways.filter((_, idx) => idx !== i);
                          setModuleForm({ ...moduleForm, keyTakeaways: next });
                        }}
                        className="p-2 rounded-lg text-red-600 hover:bg-red-50 transition"
                        title="Hapus poin"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    )}
                  </div>
                ))}
              </div>

              <div className="pt-4 border-t border-slate-100 flex items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setModuleForm(null)}
                  className="px-5 py-2.5 rounded-xl text-sm font-semibold bg-slate-100 hover:bg-slate-200 text-slate-700 transition"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  className="px-6 py-2.5 rounded-xl text-sm font-bold bg-emerald-800 hover:bg-emerald-900 text-white shadow-md transition"
                >
                  {moduleForm.id ? 'Simpan Perubahan' : 'Tambahkan Modul'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* QUESTION EDITOR MODAL */}
      {questionForm && (
        <div className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-white rounded-3xl max-w-2xl w-full p-6 sm:p-8 shadow-2xl border border-slate-200 my-8 max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between pb-4 border-b border-slate-100 mb-5">
              <h3 className="text-xl font-extrabold text-slate-900">
                {questionForm.id !== null ? 'Edit Soal' : 'Tambah Soal Baru'} (
                {questionForm.target === 'pretest' ? 'Pretest' : 'Posttest'})
              </h3>
              <button
                onClick={() => setQuestionForm(null)}
                className="p-2 rounded-full hover:bg-slate-100 text-slate-600 transition"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {questionError && (
              <div className="mb-4 p-3 rounded-xl bg-red-50 border border-red-200 text-xs font-semibold text-red-700">
                {questionError}
              </div>
            )}

            <form onSubmit={handleSaveQuestionForm} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Jenis Evaluasi</label>
                  <select
                    value={questionForm.target}
                    disabled={questionForm.id !== null}
                    onChange={(e) =>
                      setQuestionForm({ ...questionForm, target: e.target.value as 'pretest' | 'posttest' })
                    }
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm bg-white disabled:bg-slate-100 focus:outline-none focus:ring-2 focus:ring-emerald-600"
                  >
                    <option value="pretest">Pretest</option>
                    <option value="posttest">Posttest</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Kategori Soal</label>
                  <input
                    type="text"
                    value={questionForm.category}
                    onChange={(e) => setQuestionForm({ ...questionForm, category: e.target.value })}
                    placeholder="cth: Regulasi KHI, Kesehatan Reproduksi"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-600"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Teks Pertanyaan</label>
                <textarea
                  rows={3}
                  value={questionForm.question}
                  onChange={(e) => setQuestionForm({ ...questionForm, question: e.target.value })}
                  placeholder="Tuliskan pertanyaan di sini..."
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-600"
                />
              </div>

              <div className="space-y-2.5">
                <label className="block text-xs font-bold text-slate-700">
                  Pilihan Jawaban (pilih tombol bulat untuk kunci jawaban benar)
                </label>
                {questionForm.options.map((opt, idx) => (
                  <div
                    key={idx}
                    className={`flex items-center gap-3 p-2.5 rounded-xl border ${
                      questionForm.correctAnswer === idx
                        ? 'bg-emerald-50 border-emerald-400'
                        : 'bg-slate-50 border-slate-200'
                    }`}
                  >
                    <input
                      type="radio"
                      name="correctAnswer"
                      checked={questionForm.correctAnswer === idx}
                      onChange={() => setQuestionForm({ ...questionForm, correctAnswer: idx })}
                      className="w-4 h-4 accent-emerald-700 cursor-pointer shrink-0"
                    />
                    <span className="text-xs font-bold text-slate-700 w-4 shrink-0">
                      {String.fromCharCode(65 + idx)}.
                    </span>
                    <input
                      type="text"
                      value={opt}
                      onChange={(e) => {
                        const next: [string, string, string, string] = [...questionForm.options];
                        next[idx] = e.target.value;
                        setQuestionForm({ ...questionForm, options: next });
                      }}
                      placeholder={`Pilihan ${String.fromCharCode(65 + idx)}`}
                      className="flex-1 bg-white px-3 py-2 rounded-lg border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-600"
                    />
                  </div>
                ))}
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Pembahasan Jawaban Benar</label>
                <textarea
                  rows={3}
                  value={questionForm.explanation}
                  onChange={(e) => setQuestionForm({ ...questionForm, explanation: e.target.value })}
                  placeholder="Jelaskan dasar hukum / alasan jawaban yang benar..."
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-600"
                />
              </div>

              <div className="pt-4 border-t border-slate-100 flex items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setQuestionForm(null)}
                  className="px-5 py-2.5 rounded-xl text-sm font-semibold bg-slate-100 hover:bg-slate-200 text-slate-700 transition"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  className="px-6 py-2.5 rounded-xl text-sm font-bold bg-emerald-800 hover:bg-emerald-900 text-white shadow-md transition"
                >
                  {questionForm.id !== null ? 'Simpan Perubahan' : 'Tambahkan Soal'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* CONFIRMATION MODAL */}
      {confirmAction && (
        <div className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-md w-full p-6 shadow-2xl border border-slate-200 space-y-4">
            <h3 className="text-lg font-extrabold text-slate-900">{confirmAction.title}</h3>
            <p className="text-sm text-slate-600 leading-relaxed">{confirmAction.description}</p>
            <div className="flex items-center justify-end gap-3 pt-2">
              <button
                onClick={() => setConfirmAction(null)}
                className="px-4 py-2 rounded-xl text-sm font-semibold bg-slate-100 hover:bg-slate-200 text-slate-700 transition"
              >
                Batal
              </button>
              <button
                onClick={confirmAction.onConfirm}
                className="px-5 py-2 rounded-xl text-sm font-bold bg-red-600 hover:bg-red-700 text-white shadow transition"
              >
                {confirmAction.confirmLabel}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
