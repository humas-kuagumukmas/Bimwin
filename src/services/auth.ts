import { initializeApp, getApps } from 'firebase/app';
import { getAuth, signInWithPopup, GoogleAuthProvider, onAuthStateChanged, User, signOut } from 'firebase/auth';
import firebaseConfig from '../../firebase-applet-config.json';

const app = getApps().length === 0 ? initializeApp(firebaseConfig) : getApps()[0];
const auth = getAuth(app);

const provider = new GoogleAuthProvider();
provider.addScope('https://www.googleapis.com/auth/spreadsheets');
provider.addScope('https://www.googleapis.com/auth/drive.file');

let isSigningIn = false;
let cachedAccessToken: string | null = null;
let guestUser: User | null = null;

export const initAuth = (
  onAuthSuccess: (user: User, token: string) => void,
  onAuthFailure: () => void
) => {
  return onAuthStateChanged(auth, async (user: User | null) => {
    if (user) {
      if (cachedAccessToken) {
        onAuthSuccess(user, cachedAccessToken);
      } else {
        onAuthSuccess(user, cachedAccessToken || '');
      }
    } else if (guestUser) {
      onAuthSuccess(guestUser, '');
    } else {
      cachedAccessToken = null;
      onAuthFailure();
    }
  });
};

export const googleSignIn = async (): Promise<{ user: User; accessToken: string }> => {
  try {
    isSigningIn = true;
    const result = await signInWithPopup(auth, provider);
    const credential = GoogleAuthProvider.credentialFromResult(result);
    if (!credential?.accessToken) {
      throw new Error('Gagal mendapatkan Google OAuth Access Token dari Firebase.');
    }
    cachedAccessToken = credential.accessToken;
    guestUser = null;
    return { user: result.user, accessToken: cachedAccessToken };
  } catch (error: any) {
    console.error('Sign in error:', error);
    if (error.code === 'auth/popup-closed-by-user' || error.code === 'auth/cancelled-popup-request') {
      throw new Error('Jendela login Google ditutup sebelum selesai. Silakan coba lagi.');
    }
    if (error.code === 'auth/popup-blocked') {
      throw new Error('Pop-up Google login diblokir oleh browser. Harap izinkan pop-up untuk situs ini.');
    }
    throw error;
  } finally {
    isSigningIn = false;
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
  } catch (e) {
    // ignore
  }
  cachedAccessToken = null;
  guestUser = null;
};
