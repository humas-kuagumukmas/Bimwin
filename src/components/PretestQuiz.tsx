import React, { useEffect, useState } from 'react';
import { Award, CheckCircle2, XCircle, ArrowRight, RotateCcw, ClipboardList } from 'lucide-react';
import type { Question } from '../data/bimwinData';
import type { AppTab } from '../services/contentStorage';

interface PretestQuizProps {
  questions: Question[];
  onComplete: (score: number, passed: boolean) => void;
  setActiveTab: (tab: AppTab) => void;
}

export const PretestQuiz: React.FC<PretestQuizProps> = ({ questions, onComplete, setActiveTab }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState<number[]>(new Array(questions.length).fill(-1));
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [score, setScore] = useState(0);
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
          <h2 className="text-xl font-bold text-slate-900">Belum Ada Soal Pretest</h2>
          <p className="text-sm text-slate-500">Tambahkan soal pretest terlebih dahulu melalui Mode Admin.</p>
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

  const safeIndex = Math.min(currentIndex, questions.length - 1);
  const question = questions[safeIndex];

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

  const handleSubmit = () => {
    let correctCount = 0;
    questions.forEach((q, idx) => {
      if (selectedAnswers[idx] === q.correctAnswer) {
        correctCount++;
      }
    });
    const finalScore = Math.round((correctCount / questions.length) * 100);
    setScore(finalScore);
    setIsSubmitted(true);
    const passed = finalScore >= 70;
    onComplete(finalScore, passed);
  };

  const handleReset = () => {
    setSelectedAnswers(new Array(questions.length).fill(-1));
    setIsSubmitted(false);
    setCurrentIndex(0);
    setShowReview(false);
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-6 flex items-center justify-between">
        <div>
          <span className="text-xs font-semibold text-emerald-700 bg-emerald-50 px-3 py-1 rounded-full border border-emerald-200">
            Evaluasi Awal
          </span>
          <h2 className="text-2xl font-extrabold text-slate-900 mt-2">Pretest Bimbingan Perkawinan</h2>
        </div>
        <div className="text-xs font-bold text-slate-500 bg-white px-3 py-1.5 rounded-xl shadow-sm border border-slate-200">
          Soal {safeIndex + 1} dari {questions.length}
        </div>
      </div>

      {!isSubmitted ? (
        <div className="bg-white rounded-3xl p-6 sm:p-10 shadow-md border border-slate-100">
          {/* Question Category & Text */}
          <div className="mb-6">
            <span className="text-[11px] font-bold text-amber-800 bg-amber-50 px-2.5 py-1 rounded-md uppercase tracking-wider">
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
                  Selesaikan Pretest
                </button>
              )}
            </div>
          </div>
        </div>
      ) : (
        /* Result & Discussion View */
        <div className="bg-white rounded-3xl p-6 sm:p-10 shadow-md border border-slate-100 text-center space-y-6">
          <div className="w-20 h-20 bg-emerald-100 text-emerald-800 rounded-3xl mx-auto flex items-center justify-center shadow-inner">
            <Award className="w-10 h-10 text-emerald-700" />
          </div>
          <div>
            <h3 className="text-2xl font-bold text-slate-900">Pretest Selesai!</h3>
            <p className="text-slate-500 text-sm mt-1">Berikut adalah hasil evaluasi awal pemahaman Anda.</p>
          </div>

          <div className="inline-block bg-slate-50 border border-slate-200 px-8 py-4 rounded-2xl">
            <span className="text-xs text-slate-500 block mb-1">Nilai Pretest Anda</span>
            <span className="text-4xl font-extrabold text-emerald-800">{score}</span>
            <span className="text-xs text-slate-400 block mt-1">Skala 0 - 100</span>
          </div>

          <div className="flex flex-wrap justify-center gap-4 pt-4">
            <button
              onClick={() => setShowReview(!showReview)}
              className="px-5 py-2.5 rounded-xl text-sm font-semibold bg-slate-100 hover:bg-slate-200 text-slate-700 transition"
            >
              {showReview ? 'Sembunyikan Pembahasan' : 'Lihat Pembahasan Soal'}
            </button>
            <button
              onClick={() => setActiveTab('posttest')}
              className="px-5 py-2.5 rounded-xl text-sm font-bold bg-amber-400 hover:bg-amber-300 text-emerald-950 shadow-md transition flex items-center gap-1"
            >
              Lanjut ke Posttest <ArrowRight className="w-4 h-4" />
            </button>
            <button
              onClick={handleReset}
              className="px-5 py-2.5 rounded-xl text-sm font-semibold text-slate-500 hover:bg-slate-100 transition flex items-center gap-1"
            >
              <RotateCcw className="w-4 h-4" /> Ulangi Pretest
            </button>
          </div>

          {/* Detailed Review Section */}
          {showReview && (
            <div className="mt-8 text-left space-y-6 border-t border-slate-100 pt-8">
              <h4 className="font-bold text-slate-900 text-lg">Pembahasan Lengkap Soal Pretest</h4>
              {questions.map((q, idx) => {
                const userAns = selectedAnswers[idx];
                const isCorrect = userAns === q.correctAnswer;
                return (
                  <div key={q.id} className="p-5 rounded-2xl bg-slate-50 border border-slate-200/80 space-y-3">
                    <div className="flex items-start justify-between">
                      <span className="text-xs font-bold text-amber-800 bg-amber-50 px-2 py-0.5 rounded">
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
