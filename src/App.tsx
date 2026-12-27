import React, { useState, useEffect } from 'react';
import { User } from 'firebase/auth';
import { initAuth, googleSignIn, loginAsGuest, logout } from './services/auth';
import { Header } from './components/Header';
import { AuthScreen } from './components/AuthScreen';
import { HomeDashboard } from './components/HomeDashboard';
import { ModuleList } from './components/ModuleList';
import { PretestQuiz } from './components/PretestQuiz';
import { PosttestQuiz } from './components/PosttestQuiz';
import { AdminDriveLogs } from './components/AdminDriveLogs';
import { CertificateModal } from './components/CertificateModal';
import { BIMWIN_MODULES } from './data/bimwinData';

export default function App() {
  const [user, setUser] = useState<User | null>(null);
  const [isCheckingAuth, setIsCheckingAuth] = useState(true);
  const [needsAuth, setNeedsAuth] = useState(true);
  const [isSigningIn, setIsSigningIn] = useState(false);
  const [authNotice, setAuthNotice] = useState<string | null>(null);

  const [activeTab, setActiveTab] = useState<'home' | 'modules' | 'pretest' | 'posttest' | 'logs'>('home');
  
  const [pretestResult, setPretestResult] = useState<{ score: number; passed: boolean } | null>(null);
  const [posttestResult, setPosttestResult] = useState<{ score: number; passed: boolean } | null>(null);

  const [suamiName, setSuamiName] = useState('');
  const [istriName, setIstriName] = useState('');
  const [isCertOpen, setIsCertOpen] = useState(false);

  useEffect(() => {
    const unsubscribe = initAuth(
      (signedInUser) => {
        setUser(signedInUser);
        setSuamiName(signedInUser.displayName || 'Calon Suami');
        setNeedsAuth(false);
        setIsCheckingAuth(false);
      },
      () => {
        setUser(null);
        setNeedsAuth(true);
        setIsCheckingAuth(false);
      }
    );
    return unsubscribe;
  }, []);

  const handleLogin = async () => {
    setIsSigningIn(true);
    setAuthNotice(null);
    try {
      const result = await googleSignIn();
      if (result) {
        setUser(result.user);
        setSuamiName(result.user.displayName || 'Calon Suami');
        setNeedsAuth(false);
      }
    } catch (err: any) {
      console.error('Login failed:', err);
      setAuthNotice(err.message || 'Gagal masuk. Izinkan pop-up atau periksa koneksi Google Anda.');
    } finally {
      setIsSigningIn(false);
    }
  };

  const handleGuestLogin = () => {
    const result = loginAsGuest();
    setUser(result.user);
    setSuamiName('Peserta Bimwin');
    setNeedsAuth(false);
  };

  const handleLogout = async () => {
    await logout();
    setUser(null);
    setNeedsAuth(true);
  };

  if (isCheckingAuth) {
    return (
      <div className="min-h-screen bg-emerald-950 flex items-center justify-center text-white">
        <div className="text-center space-y-4">
          <div className="w-12 h-12 rounded-xl bg-amber-400 text-emerald-950 font-bold text-2xl mx-auto flex items-center justify-center animate-bounce">
            KUA
          </div>
          <p className="text-sm text-emerald-200">Memuat Sistem Bimbingan Perkawinan...</p>
        </div>
      </div>
    );
  }

  if (needsAuth) {
    return (
      <AuthScreen
        onSignIn={handleLogin}
        onGuestLogin={handleGuestLogin}
        isSigningIn={isSigningIn}
        notice={authNotice}
      />
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col justify-between text-slate-900">
      <div>
        <Header
          activeTab={activeTab}
          setActiveTab={setActiveTab}
          user={user}
          onLogout={handleLogout}
          onSignIn={handleLogin}
          isSyncing={false}
        />

        <main className="pb-16">
          {activeTab === 'home' && (
            <HomeDashboard
              user={user}
              modules={BIMWIN_MODULES}
              setActiveTab={setActiveTab}
              pretestResult={pretestResult}
              posttestResult={posttestResult}
              onOpenCertificate={() => setIsCertOpen(true)}
            />
          )}

          {activeTab === 'modules' && (
            <ModuleList modules={BIMWIN_MODULES} setActiveTab={setActiveTab} />
          )}

          {activeTab === 'pretest' && (
            <PretestQuiz
              onComplete={(score, passed) => setPretestResult({ score, passed })}
              setActiveTab={setActiveTab}
            />
          )}

          {activeTab === 'posttest' && (
            <PosttestQuiz
              onCompletePosttest={(score, passed) => {
                setPosttestResult({ score, passed });
                if (passed) setIsCertOpen(true);
              }}
              onOpenCertificate={() => setIsCertOpen(true)}
              userName={user?.displayName || ''}
              userEmail={user?.email || ''}
            />
          )}

          {activeTab === 'logs' && <AdminDriveLogs userEmail={user?.email || ''} />}
        </main>
      </div>

      {/* Footer */}
      <footer className="bg-emerald-950 text-emerald-200 py-8 border-t border-emerald-900 text-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
          <div>
            <p className="font-bold text-white text-sm">Kantor Urusan Agama (KUA) Kecamatan Gumukmas</p>
            <p className="text-emerald-300 mt-0.5">Kabupaten Jember, Jawa Timur • Layanan Bimbingan Perkawinan Digital</p>
          </div>
          <p className="text-emerald-400">© 2026 KUA Gumukmas. Hak Cipta Dilindungi.</p>
        </div>
      </footer>

      {/* Certificate Modal */}
      <CertificateModal
        isOpen={isCertOpen}
        onClose={() => setIsCertOpen(false)}
        suamiName={suamiName}
        istriName={istriName || 'Calon Istri'}
        score={posttestResult?.score || 85}
      />
    </div>
  );
}
