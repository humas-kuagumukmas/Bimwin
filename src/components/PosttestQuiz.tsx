import React, { useEffect, useState } from 'react';
import { ShieldCheck, CheckCircle2, XCircle, ArrowRight, RotateCcw, Award, FileSpreadsheet, Loader2, FileCheck, ClipboardList } from 'lucide-react';
import type { Question } from '../data/bimwinData';
import { saveRecordToGoogleSheets } from '../services/googleSheets';

interface PosttestQuizProps {
  questions: Question[];
  pretestScore: number;
  onCompletePosttest: (score: number, passed: boolean) => void;
  onOpenSTL: (participantName: string, nik: string, facilitatorName: string, score: number) => void;
  userName: string;
  userEmail: string;
}

export const PosttestQuiz: React.FC<PosttestQuizProps> = ({
  questions,
  pretestScore,
  onCompletePosttest,
  onOpenSTL,
  userName,
}) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState<number[]>(new Array(questions.length).fill(-1));
  
  // Perorangan participant details
  const [participantName, setParticipantName] = useState(userName || '');
  const [nik, setNik] = useState('');
  const [kontak, setKontak] = useState('');
  const [facilitatorName, setFacilitatorName] = useState('H. Ahmad Fauzi, S.Ag');
  const [formError, setFormError] = useState<string | null>(null);

  const [isStarted, setIsStarted] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [score, setScore] = useState(0);
  const [passed, setPassed] = useState(false);
  const [isSyncing, setIsSyncing] = useState(false);
  const [syncStatus, setSyncStatus] = useState<string | null>(null);
  const [showReview, setShowReview] = useState(false);

  useEffect(() => {
    setSelectedAnswers(new Array(questions.length).fill(-1));
    setCurrentIndex(0);
    setIsSubmitted(false);
    setShowReview(false);
  }, [questions]);

  if (questions.length === 0) {
    return (
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16 text-center">
        <div className="bg-white rounded-3xl p-10 shadow-md border border-slate-100 space-y-4">
          <ClipboardList className="w-12 h-12 mx-auto text-slate-300" />
          <h2 className="text-xl font-bold text-slate-900">Belum Ada Soal Posttest</h2>
          <p className="text-sm text-slate-500">Tambahkan soal posttest terlebih dahulu melalui Mode Admin.</p>
        </div>
      </div>
    );
  }

  const safeIndex = Math.min(currentIndex, questions.length - 1);
  const question = questions[safeIndex];

  const handleStart = (e: React.FormEvent) => {
    e.preventDefault();
    if (!participantName.trim() || !nik.trim() || !kontak.trim() || !facilitatorName.trim()) {
      setFormError('Mohon lengkapi Nama Peserta, NIK, No. HP, dan Nama Fasilitator.');
      return;
    }
    setFormError(null);
    setIsStarted(true);
  };

  const handleSelectOption = (optionIdx: number) => {
    if (isSubmitted) return;
    const updated = [...selectedAnswers];
    updated[safeIndex] = optionIdx;
    setSelectedAnswers(updated);
  };

  const handleNext = () => {
    if (safeIndex < questions.length - 1) {
      setCurrentIndex(safeIndex + 1);
    }
  };

  const handlePrev = () => {
    if (safeIndex > 0) {
      setCurrentIndex(safeIndex - 1);
    }
  };

  const handleSubmit = async () => {
    let correctCount = 0;
    questions.forEach((q, idx) => {
      if (selectedAnswers[idx] === q.correctAnswer) {
        correctCount++;
      }
    });
    const finalScore = Math.round((correctCount / questions.length) * 100);
    const isPassed = finalScore >= 70;
    setScore(finalScore);
    setPassed(isPassed);
    setIsSubmitted(true);
    onCompletePosttest(finalScore, isPassed);

    // Automatically record result (pushes to Google Drive/Webhook when connected; otherwise queued for Admin sync)
    setIsSyncing(true);
    setSyncStatus('Mencatat hasil evaluasi Anda...');
    const res = await saveRecordToGoogleSheets({
      tanggal: new Date().toLocaleDateString('id-ID', { day: '2-digit', month: 'long', year: 'numeric' }),
      namaPeserta: participantName.trim(),
      nik: nik.trim(),
      kontak: kontak.trim(),
      nilaiPretest: pretestScore,
      nilaiPosttest: finalScore,
      status: isPassed ? 'LULUS' : 'TIDAK LULUS',
      fasilitator: facilitatorName.trim(),
    });
    setIsSyncing(false);
    if (res.success) {
      setSyncStatus('Hasil evaluasi Anda telah tercatat dan terkirim untuk verifikasi Admin KUA Gumukmas.');
    } else {
      setSyncStatus('Hasil evaluasi Anda telah tercatat. Silakan tunjukkan STL Bimwin kepada Admin KUA Gumukmas.');
    }
  };

  const handleReset = () => {
    setSelectedAnswers(new Array(questions.length).fill(-1));
    setIsSubmitted(false);
    setCurrentIndex(0);
    setIsStarted(false);
    setShowReview(false);
  };

  if (!isStarted) {
    return (
      <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="bg-white rounded-3xl p-8 sm:p-10 shadow-xl border border-emerald-100">
          <div className="w-16 h-16 bg-emerald-100 text-emerald-800 rounded-2xl mx-auto flex items-center justify-center mb-6 shadow-inner">
            <ShieldCheck className="w-8 h-8 text-emerald-700" />
          </div>
          <div className="text-center mb-8">
            <span className="text-xs font-semibold text-emerald-700 bg-emerald-50 px-3 py-1 rounded-full">
              Ujian Perorangan & STL Bimwin
            </span>
            <h2 className="text-2xl font-bold text-slate-900 mt-2">Formulir Peserta Bimwin</h2>
            <p className="text-slate-500 text-xs mt-1">
              Masukkan data diri perorangan dan nama fasilitator KUA pengampu sebelum memulai Posttest. Kelulusan (Nilai ≥ 70) akan menerbitkan Surat Tanda Lulus (STL Bimwin).
            </p>
          </div>

          {formError && (
            <div className="mb-4 p-3 rounded-xl bg-red-50 border border-red-200 text-xs font-semibold text-red-700">
              {formError}
            </div>
          )}

          <form onSubmit={handleStart} className="space-y-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Nama Lengkap Peserta (Perorangan)</label>
              <input
                type="text"
                value={participantName}
                onChange={(e) => setParticipantName(e.target.value)}
                placeholder="cth: Ahmad Fauzi / Siti Aisyah"
                required
                className="w-full px-4 py-3 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-600"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">NIK / No. Pendaftaran Nikah</label>
              <input
                type="text"
                value={nik}
                onChange={(e) => setNik(e.target.value)}
                placeholder="cth: 350912xxxxxxxxxx"
                required
                className="w-full px-4 py-3 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-600"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">No. HP / WhatsApp Aktif</label>
              <input
                type="text"
                value={kontak}
                onChange={(e) => setKontak(e.target.value)}
                placeholder="cth: 081234567890"
                required
                className="w-full px-4 py-3 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-600"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Nama Fasilitator / Penghulu KUA Pengampu</label>
              <input
                type="text"
                value={facilitatorName}
                onChange={(e) => setFacilitatorName(e.target.value)}
                placeholder="cth: H. Ahmad Fauzi, S.Ag (Penghulu KUA Gumukmas)"
                required
                className="w-full px-4 py-3 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-600"
              />
            </div>

            <button
              type="submit"
              className="w-full mt-4 bg-emerald-800 hover:bg-emerald-900 text-white font-bold py-3.5 px-4 rounded-xl shadow-lg transition flex items-center justify-center gap-2 text-sm"
            >
              Mulai Ujian Posttest Sekarang <ArrowRight className="w-4 h-4" />
            </button>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-6 flex items-center justify-between">
        <div>
          <span className="text-xs font-semibold text-emerald-700 bg-emerald-50 px-3 py-1 rounded-full border border-emerald-200">
            Ujian Akhir (Posttest Perorangan)
          </span>
          <h2 className="text-2xl font-extrabold text-slate-900 mt-2">
            Peserta: {participantName} (NIK: {nik})
          </h2>
        </div>
        <div className="text-xs font-bold text-slate-500 bg-white px-3 py-1.5 rounded-xl shadow-sm border border-slate-200">
          Soal {safeIndex + 1} dari {questions.length}
        </div>
      </div>

      {!isSubmitted ? (
        <div className="bg-white rounded-3xl p-6 sm:p-10 shadow-md border border-slate-100">
          {/* Question Category & Text */}
          <div className="mb-6">
            <span className="text-[11px] font-bold text-emerald-800 bg-emerald-50 px-2.5 py-1 rounded-md uppercase tracking-wider">
              {question.category}
            </span>
            <h3 className="text-lg sm:text-xl font-bold text-slate-900 mt-3 leading-snug">
              {safeIndex + 1}. {question.question}
            </h3>
          </div>

          {/* Options */}
          <div className="space-y-3 mb-8">
            {question.options.map((opt, optIdx) => {
              const isSelected = selectedAnswers[safeIndex] === optIdx;
              return (
                <button
                  key={optIdx}
                  onClick={() => handleSelectOption(optIdx)}
                  className={`w-full text-left p-4 rounded-2xl transition border flex items-start space-x-3 ${
                    isSelected
                      ? 'bg-emerald-50 border-emerald-600 text-emerald-950 font-semibold shadow-sm'
                      : 'bg-slate-50 hover:bg-slate-100 border-slate-200 text-slate-700'
                  }`}
                >
                  <div
                    className={`w-6 h-6 rounded-full flex items-center justify-center font-bold text-xs shrink-0 mt-0.5 ${
                      isSelected ? 'bg-emerald-800 text-white' : 'bg-slate-200 text-slate-700'
                    }`}
                  >
                    {String.fromCharCode(65 + optIdx)}
                  </div>
                  <span className="text-sm leading-relaxed">{opt}</span>
                </button>
              );
            })}
          </div>

          {/* Pagination & Submit */}
          <div className="flex items-center justify-between pt-6 border-t border-slate-100">
            <button
              onClick={handlePrev}
              disabled={safeIndex === 0}
              className="px-4 py-2 rounded-xl text-sm font-semibold text-slate-600 bg-slate-100 hover:bg-slate-200 disabled:opacity-40 transition"
            >
              Sebelumnya
            </button>

            <div className="flex items-center space-x-2">
              {safeIndex < questions.length - 1 ? (
                <button
                  onClick={handleNext}
                  className="px-5 py-2.5 rounded-xl text-sm font-bold bg-emerald-800 hover:bg-emerald-900 text-white shadow-md transition flex items-center gap-1"
                >
                  Selanjutnya <ArrowRight className="w-4 h-4" />
                </button>
              ) : (
                <button
                  onClick={handleSubmit}
                  className="px-6 py-2.5 rounded-xl text-sm font-bold bg-amber-400 hover:bg-amber-300 text-emerald-950 shadow-md transition"
                >
                  Selesaikan Posttest
                </button>
              )}
            </div>
          </div>
        </div>
      ) : (
        /* Result & STL View */
        <div className="bg-white rounded-3xl p-6 sm:p-10 shadow-md border border-slate-100 text-center space-y-6">
          <div
            className={`w-20 h-20 rounded-3xl mx-auto flex items-center justify-center shadow-inner ${
              passed ? 'bg-emerald-100 text-emerald-800' : 'bg-red-100 text-red-800'
            }`}
          >
            {passed ? <Award className="w-10 h-10 text-emerald-700" /> : <XCircle className="w-10 h-10 text-red-700" />}
          </div>
          <div>
            <h3 className="text-2xl font-bold text-slate-900">
              {passed ? 'Selamat! Anda Lulus Bimbingan Perkawinan' : 'Mohon Maaf, Belum Mencapai Nilai Kelulusan'}
            </h3>
            <p className="text-slate-500 text-sm mt-1">
              {passed
                ? 'Surat Tanda Lulus (STL Bimwin) perorangan Anda telah diterbitkan dan ditandatangani fasilitator.'
                : 'Nilai Anda di bawah 70. Silakan pelajari kembali materi modul dan ulangi ujian posttest.'}
            </p>
          </div>

          <div className="inline-block bg-slate-50 border border-slate-200 px-8 py-4 rounded-2xl">
            <span className="text-xs text-slate-500 block mb-1">Nilai Posttest Anda</span>
            <span className={`text-4xl font-extrabold ${passed ? 'text-emerald-800' : 'text-red-600'}`}>{score}</span>
            <span className="text-xs text-slate-400 block mt-1">Status: {passed ? 'LULUS (KKM ≥ 70)' : 'REMEDIAL'}</span>
          </div>

          {/* Result record notice */}
          <div className="p-3 bg-emerald-50 border border-emerald-200 rounded-xl text-xs text-emerald-900 max-w-md mx-auto flex items-center justify-center gap-2">
            {isSyncing ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin text-emerald-700" />
                <span>Mencatat hasil evaluasi...</span>
              </>
            ) : (
              <>
                <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0" />
                <span>{syncStatus}</span>
              </>
            )}
          </div>

          <div className="flex flex-wrap justify-center gap-4 pt-4">
            {passed && (
              <button
                onClick={() => onOpenSTL(participantName, nik, facilitatorName, score)}
                className="px-6 py-3 rounded-xl text-sm font-bold bg-amber-400 hover:bg-amber-300 text-emerald-950 shadow-md transition flex items-center gap-2"
              >
                <FileCheck className="w-4 h-4" /> Lihat & Unduh Surat Tanda Lulus (STL Bimwin)
              </button>
            )}
            <button
              onClick={() => setShowReview(!showReview)}
              className="px-5 py-3 rounded-xl text-sm font-semibold bg-slate-100 hover:bg-slate-200 text-slate-700 transition"
            >
              {showReview ? 'Sembunyikan Pembahasan' : 'Lihat Pembahasan Soal'}
            </button>
            <button
              onClick={handleReset}
              className="px-5 py-3 rounded-xl text-sm font-semibold text-slate-500 hover:bg-slate-100 transition flex items-center gap-1"
            >
              <RotateCcw className="w-4 h-4" /> Ulangi Posttest
            </button>
          </div>

          {/* Detailed Review Section */}
          {showReview && (
            <div className="mt-8 text-left space-y-6 border-t border-slate-100 pt-8">
              <h4 className="font-bold text-slate-900 text-lg">Pembahasan Lengkap Soal Posttest</h4>
              {questions.map((q, idx) => {
                const userAns = selectedAnswers[idx];
                const isCorrect = userAns === q.correctAnswer;
                return (
                  <div key={q.id} className="p-5 rounded-2xl bg-slate-50 border border-slate-200/80 space-y-3">
                    <div className="flex items-start justify-between">
                      <span className="text-xs font-bold text-emerald-800 bg-emerald-50 px-2 py-0.5 rounded">
                        Soal {idx + 1} ({q.category})
                      </span>
                      {isCorrect ? (
                        <span className="text-xs font-semibold text-emerald-700 flex items-center gap-1">
                          <CheckCircle2 className="w-4 h-4" /> Benar
                        </span>
                      ) : (
                        <span className="text-xs font-semibold text-red-600 flex items-center gap-1">
                          <XCircle className="w-4 h-4" /> Salah
                        </span>
                      )}
                    </div>
                    <p className="font-bold text-slate-900 text-sm">{q.question}</p>
                    <div className="text-xs space-y-1 text-slate-600">
                      <p>Jawaban Anda: <span className={isCorrect ? 'font-bold text-emerald-700' : 'font-bold text-red-600'}>{userAns >= 0 ? q.options[userAns] : 'Tidak dijawab'}</span></p>
                      {!isCorrect && <p>Jawaban Benar: <span className="font-bold text-emerald-700">{q.options[q.correctAnswer]}</span></p>}
                    </div>
                    <div className="p-3 bg-emerald-50 rounded-xl border border-emerald-200 text-xs text-emerald-900">
                      <span className="font-bold">Pembahasan: </span>{q.explanation}
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      )}
    </div>
  );
};
