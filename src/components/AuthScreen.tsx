import React from 'react';
import { BookOpen, Award, ExternalLink, FileSpreadsheet, UserCheck } from 'lucide-react';
import { isInIframe } from '../services/auth';

interface AuthScreenProps {
  onSignIn: () => void;
  onRedirectSignIn?: () => void;
  onGuestLogin: () => void;
  isSigningIn: boolean;
  notice: string | null;
  errorCode?: string | null;
}

export const AuthScreen: React.FC<AuthScreenProps> = ({
  onSignIn,
  onRedirectSignIn,
  onGuestLogin,
  isSigningIn,
  notice,
  errorCode,
}) => {
  return (
    <div className="min-h-[85vh] bg-gradient-to-b from-emerald-50 via-teal-50 to-slate-100 flex items-center justify-center px-4 py-12">
      <div className="max-w-4xl w-full bg-white rounded-3xl shadow-2xl overflow-hidden border border-emerald-100 grid md:grid-cols-12 gap-0">
        
        {/* Left Side: Information & Branding */}
        <div className="md:col-span-7 bg-gradient-to-br from-emerald-900 via-emerald-800 to-teal-950 text-white p-8 sm:p-12 flex flex-col justify-between relative overflow-hidden">
          <div className="absolute top-0 right-0 -mr-16 -mt-16 w-64 h-64 bg-emerald-700/20 rounded-full blur-3xl pointer-events-none"></div>
          
          <div>
            <div className="inline-flex items-center space-x-2 bg-emerald-800/80 border border-emerald-600/50 px-3 py-1 rounded-full text-xs font-semibold text-amber-300 mb-6">
              <span>KANTOR URUSAN AGAMA (KUA) KEC. GUMUKMAS</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight mb-4 text-white leading-tight">
              Sistem Bimbingan Perkawinan (Bimwin) Digital
            </h2>
            <p className="text-emerald-100 text-sm sm:text-base mb-8 leading-relaxed">
              Portal resmi pelayanan bimbingan pra-nikah bagi calon pengantin di wilayah Kecamatan Gumukmas, Kabupaten Jember. Dilengkapi materi mandiri, pretest & posttest dengan pembahasan, sertifikat kelulusan otomatis, dan pencatatan nilai terintegrasi ke Google Drive.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-4 mt-6 pt-6 border-t border-emerald-700/60">
            <div className="flex items-start space-x-3">
              <div className="p-2 rounded-lg bg-emerald-800 text-amber-300">
                <BookOpen className="w-5 h-5" />
              </div>
              <div>
                <h4 className="font-bold text-sm text-white">4 Modul Utama</h4>
                <p className="text-xs text-emerald-200">Keluarga Sakinah & Kesehatan</p>
              </div>
            </div>
            <div className="flex items-start space-x-3">
              <div className="p-2 rounded-lg bg-emerald-800 text-amber-300">
                <Award className="w-5 h-5" />
              </div>
              <div>
                <h4 className="font-bold text-sm text-white">Sertifikat Otomatis</h4>
                <p className="text-xs text-emerald-200">Langsung unduh setelah lulus</p>
              </div>
            </div>
          </div>
        </div>

        {/* Right Side: Sign in Action */}
        <div className="md:col-span-5 p-8 sm:p-12 flex flex-col justify-center bg-white text-slate-800">
          <div className="text-center mb-8">
            <div className="w-20 h-20 mx-auto mb-4 shadow-md rounded-2xl overflow-hidden border-2 border-amber-400">
              <img
                src="/assets/aistudio/FB_IMG_1796700469729_c2adce06.jpg"
                alt="Logo KUA Gumukmas"
                className="w-full h-full object-cover"
              />
            </div>
            <h3 className="text-xl font-bold text-slate-900">Mulai Sesi Bimwin</h3>
            <p className="text-xs text-slate-500 mt-1">
              Masuk menggunakan akun Google Anda untuk rekap nilai otomatis ke Google Drive, atau gunakan mode cepat.
            </p>
          </div>

          {notice && (
            <div className="mb-6 p-3.5 bg-amber-50 border border-amber-200 text-amber-900 text-xs rounded-xl space-y-2">
              <p className="font-medium leading-relaxed">{notice}</p>
              {errorCode === 'auth/popup-blocked' && (
                <div className="pt-1">
                  {isInIframe() ? (
                    <a
                      href={window.location.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-emerald-800 hover:bg-emerald-900 text-white text-[11px] font-bold transition"
                    >
                      Buka di Tab Baru <ExternalLink className="w-3 h-3" />
                    </a>
                  ) : (
                    onRedirectSignIn && (
                      <button
                        type="button"
                        onClick={onRedirectSignIn}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-emerald-800 hover:bg-emerald-900 text-white text-[11px] font-bold transition"
                      >
                        Masuk Tanpa Pop-up
                      </button>
                    )
                  )}
                </div>
              )}
            </div>
          )}

          <div className="space-y-4">
            <button
              onClick={onSignIn}
              disabled={isSigningIn}
              className="w-full flex items-center justify-center gap-3 bg-white hover:bg-slate-50 text-slate-700 font-semibold py-3.5 px-4 rounded-xl border border-slate-300 shadow-md hover:shadow-lg transition disabled:opacity-50"
            >
              <svg className="w-5 h-5" viewBox="0 0 24 24">
                <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
                <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
                <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z" />
                <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z" />
              </svg>
              <span>{isSigningIn ? 'Menghubungkan...' : 'Masuk dengan Google'}</span>
            </button>

            <button
              onClick={onGuestLogin}
              className="w-full flex items-center justify-center gap-2 bg-emerald-800 hover:bg-emerald-900 text-white font-semibold py-3 px-4 rounded-xl shadow-md transition text-sm"
            >
              <UserCheck className="w-4 h-4 text-amber-300" />
              <span>Masuk sebagai Peserta (Mode Cepat)</span>
            </button>

            <div className="text-center pt-2">
              <span className="text-[11px] text-slate-400 flex items-center justify-center gap-1">
                <FileSpreadsheet className="w-3.5 h-3.5 text-emerald-600" />
                Otomatis membuat Spreadsheet rekap nilai di Google Drive Anda
              </span>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};
