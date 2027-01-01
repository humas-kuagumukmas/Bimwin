import React from 'react';
import { BookOpen, Award, FileSpreadsheet, Home, LogOut, User as UserIcon, ShieldCheck, Settings } from 'lucide-react';
import { User } from 'firebase/auth';
import type { AppTab } from '../services/contentStorage';

interface HeaderProps {
  activeTab: AppTab;
  setActiveTab: (tab: AppTab) => void;
  user: User | null;
  onLogout: () => void;
  onSignIn: () => void;
  isSyncing: boolean;
}

export const Header: React.FC<HeaderProps> = ({
  activeTab,
  setActiveTab,
  user,
  onLogout,
  onSignIn,
  isSyncing,
}) => {
  return (
    <header className="bg-gradient-to-r from-emerald-900 via-emerald-800 to-teal-900 text-white shadow-xl sticky top-0 z-40 border-b border-emerald-700/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo & Title */}
          <div className="flex items-center space-x-3 cursor-pointer" onClick={() => setActiveTab('home')}>
            <img
              src="/assets/aistudio/FB_IMG_1796700469729_c2adce06.jpg"
              alt="Logo KUA Gumukmas"
              className="w-12 h-12 rounded-xl object-cover shadow-lg border-2 border-amber-300"
            />
            <div>
              <div className="flex items-center space-x-2">
                <span className="text-xs uppercase tracking-wider bg-emerald-700/80 text-amber-300 px-2 py-0.5 rounded font-semibold">
                  KANTOR KEMENAG JEMBER
                </span>
                <span className="text-xs text-emerald-200">KUA GUMUKMAS</span>
              </div>
              <h1 className="text-lg sm:text-xl font-bold tracking-tight text-white flex items-center gap-1.5">
                Bimbingan Perkawinan (Bimwin)
              </h1>
            </div>
          </div>

          {/* Navigation Tabs */}
          <nav className="hidden xl:flex items-center space-x-1">
            <button
              onClick={() => setActiveTab('home')}
              className={`px-3 py-2 rounded-lg text-sm font-medium whitespace-nowrap transition flex items-center gap-1.5 ${
                activeTab === 'home'
                  ? 'bg-emerald-700 text-white shadow-inner'
                  : 'text-emerald-100 hover:bg-emerald-800/60'
              }`}
            >
              <Home className="w-4 h-4" />
              Beranda
            </button>
            <button
              onClick={() => setActiveTab('modules')}
              className={`px-3 py-2 rounded-lg text-sm font-medium whitespace-nowrap transition flex items-center gap-1.5 ${
                activeTab === 'modules'
                  ? 'bg-emerald-700 text-white shadow-inner'
                  : 'text-emerald-100 hover:bg-emerald-800/60'
              }`}
            >
              <BookOpen className="w-4 h-4" />
              Modul Materi
            </button>
            <button
              onClick={() => setActiveTab('pretest')}
              className={`px-3 py-2 rounded-lg text-sm font-medium whitespace-nowrap transition flex items-center gap-1.5 ${
                activeTab === 'pretest'
                  ? 'bg-emerald-700 text-white shadow-inner'
                  : 'text-emerald-100 hover:bg-emerald-800/60'
              }`}
            >
              <Award className="w-4 h-4" />
              Pretest
            </button>
            <button
              onClick={() => setActiveTab('posttest')}
              className={`px-3 py-2 rounded-lg text-sm font-medium whitespace-nowrap transition flex items-center gap-1.5 ${
                activeTab === 'posttest'
                  ? 'bg-emerald-700 text-white shadow-inner'
                  : 'text-emerald-100 hover:bg-emerald-800/60'
              }`}
            >
              <ShieldCheck className="w-4 h-4" />
              Posttest
            </button>
            <button
              onClick={() => setActiveTab('logs')}
              className={`px-3 py-2 rounded-lg text-sm font-medium whitespace-nowrap transition flex items-center gap-1.5 ${
                activeTab === 'logs'
                  ? 'bg-emerald-700 text-white shadow-inner'
                  : 'text-emerald-100 hover:bg-emerald-800/60'
              }`}
            >
              <FileSpreadsheet className="w-4 h-4" />
              Rekap Drive
            </button>
            <button
              onClick={() => setActiveTab('admin')}
              className={`px-3 py-2 rounded-lg text-sm font-semibold whitespace-nowrap transition flex items-center gap-1.5 border ${
                activeTab === 'admin'
                  ? 'bg-amber-400 text-emerald-950 border-amber-300 shadow-inner'
                  : 'text-amber-200 border-amber-400/30 hover:bg-emerald-800/60'
              }`}
            >
              <Settings className="w-4 h-4" />
              Mode Admin
            </button>
          </nav>

          {/* User Auth Info */}
          <div className="flex items-center space-x-3">
            {isSyncing && (
              <span className="hidden lg:inline-flex text-xs bg-amber-500/20 text-amber-300 px-2 py-1 rounded-full animate-pulse border border-amber-400/30">
                Menyimpan ke Drive...
              </span>
            )}
            {user ? (
              <div className="flex items-center space-x-3 bg-emerald-950/40 px-3 py-1.5 rounded-xl border border-emerald-700/40">
                <div className="w-8 h-8 rounded-full bg-emerald-700 text-emerald-100 flex items-center justify-center font-bold text-sm">
                  {user.displayName?.[0] || user.email?.[0] || 'U'}
                </div>
                <div className="hidden sm:block text-left text-xs">
                  <p className="font-semibold text-white truncate max-w-[120px]">
                    {user.displayName || 'Peserta Bimwin'}
                  </p>
                  <p className="text-emerald-300 text-[10px] truncate max-w-[120px]">{user.email}</p>
                </div>
                <button
                  onClick={onLogout}
                  title="Keluar"
                  className="p-1.5 rounded-lg hover:bg-emerald-800 text-emerald-200 hover:text-white transition"
                >
                  <LogOut className="w-4 h-4" />
                </button>
              </div>
            ) : (
              <button
                onClick={onSignIn}
                className="flex items-center gap-2 bg-white text-emerald-950 px-4 py-2 rounded-xl text-sm font-bold shadow-md hover:bg-emerald-50 transition border border-emerald-200"
              >
                <UserIcon className="w-4 h-4 text-emerald-800" />
                Masuk Google
              </button>
            )}
          </div>
        </div>

        {/* Mobile & Tablet Navigation bar */}
        <div className="xl:hidden flex overflow-x-auto py-2 space-x-2 border-t border-emerald-700/40">
          <button
            onClick={() => setActiveTab('home')}
            className={`px-3 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap flex items-center gap-1 ${
              activeTab === 'home' ? 'bg-emerald-700 text-white' : 'text-emerald-100 hover:bg-emerald-800'
            }`}
          >
            <Home className="w-3.5 h-3.5" /> Beranda
          </button>
          <button
            onClick={() => setActiveTab('modules')}
            className={`px-3 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap flex items-center gap-1 ${
              activeTab === 'modules' ? 'bg-emerald-700 text-white' : 'text-emerald-100 hover:bg-emerald-800'
            }`}
          >
            <BookOpen className="w-3.5 h-3.5" /> Materi
          </button>
          <button
            onClick={() => setActiveTab('pretest')}
            className={`px-3 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap flex items-center gap-1 ${
              activeTab === 'pretest' ? 'bg-emerald-700 text-white' : 'text-emerald-100 hover:bg-emerald-800'
            }`}
          >
            <Award className="w-3.5 h-3.5" /> Pretest
          </button>
          <button
            onClick={() => setActiveTab('posttest')}
            className={`px-3 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap flex items-center gap-1 ${
              activeTab === 'posttest' ? 'bg-emerald-700 text-white' : 'text-emerald-100 hover:bg-emerald-800'
            }`}
          >
            <ShieldCheck className="w-3.5 h-3.5" /> Posttest
          </button>
          <button
            onClick={() => setActiveTab('logs')}
            className={`px-3 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap flex items-center gap-1 ${
              activeTab === 'logs' ? 'bg-emerald-700 text-white' : 'text-emerald-100 hover:bg-emerald-800'
            }`}
          >
            <FileSpreadsheet className="w-3.5 h-3.5" /> Rekap Drive
          </button>
          <button
            onClick={() => setActiveTab('admin')}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap flex items-center gap-1 ${
              activeTab === 'admin' ? 'bg-amber-400 text-emerald-950' : 'text-amber-200 hover:bg-emerald-800'
            }`}
          >
            <Settings className="w-3.5 h-3.5" /> Mode Admin
          </button>
        </div>
      </div>
    </header>
  );
};
