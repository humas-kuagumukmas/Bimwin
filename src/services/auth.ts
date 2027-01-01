import { initializeApp, getApps } from 'firebase/app';
import {
  getAuth,
  getRedirectResult,
  GoogleAuthProvider,
  onAuthStateChanged,
  signInWithPopup,
  signInWithRedirect,
  signOut,
  type User,
} from 'firebase/auth';
import firebaseConfig from '../../firebase-applet-config.json';

const app = getApps().length === 0 ? initializeApp(firebaseConfig) : getApps()[0];
const auth = getAuth(app);

const provider = new GoogleAuthProvider();
provider.addScope('https://www.googleapis.com/auth/spreadsheets');
provider.addScope('https://www.googleapis.com/auth/drive.file');
provider.setCustomParameters({ prompt: 'select_account' });

let isSigningIn = false;
let cachedAccessToken: string | null = null;
let guestUser: User | null = null;

export interface GoogleSignInOutcome {
  ok: boolean;
  user?: User;
  accessToken?: string;
  code?: string;
  error?: string;
}

export const isInIframe = (): boolean => {
  try {
    return window.self !== window.top;
  } catch {
    return true;
  }
};

function mapAuthError(error: any): { code: string; message: string } {
  const code = typeof error?.code === 'string' ? error.code : 'unknown';
  if (code === 'auth/popup-closed-by-user' || code === 'auth/cancelled-popup-request') {
    return {
      code,
      message: 'Jendela login Google ditutup sebelum selesai. Silakan klik kembali untuk masuk.',
    };
  }
  if (code === 'auth/popup-blocked') {
    return {
      code,
      message: isInIframe()
        ? 'Pop-up Google diblokir oleh browser di tampilan pratinjau. Izinkan pop-up di bilah alamat browser atau buka aplikasi di tab baru.'
        : 'Pop-up Google diblokir oleh browser. Izinkan pop-up di bilah alamat atau gunakan opsi Masuk Tanpa Pop-up.',
    };
  }
  if (code === 'auth/unauthorized-domain') {
    return {
      code,
      message: 'Domain ini belum terdaftar di Authorized domains Firebase Authentication.',
    };
  }
  return {
    code,
    message: error?.message || 'Gagal menghubungkan akun Google. Silakan coba lagi.',
  };
}

export const initAuth = (
  onAuthSuccess: (user: User, token: string) => void,
  onAuthFailure: () => void
) => {
  // Capture token if returning from a top-level redirect sign-in
  getRedirectResult(auth)
    .then((result) => {
      if (result) {
        const credential = GoogleAuthProvider.credentialFromResult(result);
        if (credential?.accessToken) {
          cachedAccessToken = credential.accessToken;
          guestUser = null;
          onAuthSuccess(result.user, cachedAccessToken);
        }
      }
    })
    .catch((err) => {
      console.warn('Redirect sign-in result warning:', err?.code || err?.message);
    });

  return onAuthStateChanged(auth, async (user: User | null) => {
    if (user) {
      onAuthSuccess(user, cachedAccessToken || '');
    } else if (guestUser) {
      onAuthSuccess(guestUser, '');
    } else {
      cachedAccessToken = null;
      onAuthFailure();
    }
  });
};

export const googleSignIn = async (): Promise<GoogleSignInOutcome> => {
  if (isSigningIn) {
    return { ok: false, code: 'auth/cancelled-popup-request', error: 'Proses login Google sedang berjalan.' };
  }

  try {
    isSigningIn = true;
    // Trigger popup immediately inside the click event turn to reduce popup-blocker triggers
    const result = await signInWithPopup(auth, provider);
    const credential = GoogleAuthProvider.credentialFromResult(result);
    if (!credential?.accessToken) {
      return {
        ok: false,
        code: 'missing-access-token',
        error: 'Gagal mendapatkan izin akses Google Drive/Sheets dari akun Google Anda.',
      };
    }
    cachedAccessToken = credential.accessToken;
    guestUser = null;
    return { ok: true, user: result.user, accessToken: cachedAccessToken };
  } catch (error: any) {
    const mapped = mapAuthError(error);
    if (
      mapped.code === 'auth/popup-blocked' ||
      mapped.code === 'auth/popup-closed-by-user' ||
      mapped.code === 'auth/cancelled-popup-request'
    ) {
      console.warn('Google sign-in interrupted:', mapped.code);
    } else {
      console.error('Google sign-in error:', error);
    }
    return { ok: false, code: mapped.code, error: mapped.message };
  } finally {
    isSigningIn = false;
  }
};

export const googleSignInWithRedirect = async (): Promise<GoogleSignInOutcome> => {
  if (isInIframe()) {
    return {
      ok: false,
      code: 'iframe-redirect-unsupported',
      error: 'Buka aplikasi di tab baru terlebih dahulu untuk menggunakan login tanpa pop-up.',
    };
  }
  try {
    await signInWithRedirect(auth, provider);
    return { ok: true };
  } catch (error: any) {
    const mapped = mapAuthError(error);
    console.warn('Google redirect sign-in error:', mapped.code);
    return { ok: false, code: mapped.code, error: mapped.message };
  }
};

export const loginAsGuest = (): { user: User; accessToken: string } => {
  const dummyUser = {
    uid: 'guest-' + Date.now(),
    displayName: 'Peserta Tamu (KUA Gumukmas)',
    email: 'tamu.bimwin@kuagumukmas.go.id',
    photoURL: null,
  } as unknown as User;

  guestUser = dummyUser;
  cachedAccessToken = null;
  return { user: dummyUser, accessToken: '' };
};

export const getAccessToken = async (): Promise<string | null> => {
  return cachedAccessToken;
};

export const logout = async () => {
  try {
    await signOut(auth);
  } catch {
    // ignore
  }
  cachedAccessToken = null;
  guestUser = null;
};
