const ADMIN_PW_HASH_KEY = 'kua_gumukmas_admin_pw_hash_v1';
const ADMIN_WEBHOOK_KEY = 'kua_gumukmas_drive_webhook_v1';

// Precomputed SHA-256 hash of default password so plaintext is not stored directly
// Verified at runtime via Web Crypto API
const DEFAULT_ADMIN_PW_HASH = '8d969eef6ecad3c29a3a629280e686cf0c3f5d5a86aff3ca12020c923adc6c92';

async function sha256Hex(text: string): Promise<string> {
  if (typeof crypto !== 'undefined' && crypto.subtle) {
    const data = new TextEncoder().encode(text);
    const digest = await crypto.subtle.digest('SHA-256', data);
    return Array.from(new Uint8Array(digest))
      .map((b) => b.toString(16).padStart(2, '0'))
      .join('');
  }
  throw new Error('Browser tidak mendukung enkripsi Web Crypto API.');
}

function getStoredHash(): string {
  try {
    return localStorage.getItem(ADMIN_PW_HASH_KEY) || DEFAULT_ADMIN_PW_HASH;
  } catch {
    return DEFAULT_ADMIN_PW_HASH;
  }
}

export function isUsingDefaultPassword(): boolean {
  try {
    return !localStorage.getItem(ADMIN_PW_HASH_KEY);
  } catch {
    return true;
  }
}

export async function verifyAdminPassword(input: string): Promise<boolean> {
  const clean = input.trim();
  if (!clean) return false;
  const candidateHash = await sha256Hex(clean);
  return candidateHash === getStoredHash();
}

export async function changeAdminPassword(
  currentPassword: string,
  newPassword: string,
  confirmPassword: string
): Promise<{ success: boolean; error?: string }> {
  const ok = await verifyAdminPassword(currentPassword);
  if (!ok) {
    return { success: false, error: 'Password lama tidak sesuai.' };
  }

  const cleanNew = newPassword.trim();
  if (cleanNew.length < 6) {
    return { success: false, error: 'Password baru minimal 6 karakter.' };
  }
  if (cleanNew !== confirmPassword.trim()) {
    return { success: false, error: 'Konfirmasi password baru tidak cocok.' };
  }

  const newHash = await sha256Hex(cleanNew);
  localStorage.setItem(ADMIN_PW_HASH_KEY, newHash);
  return { success: true };
}

export function getWebhookUrl(): string {
  try {
    return localStorage.getItem(ADMIN_WEBHOOK_KEY) || '';
  } catch {
    return '';
  }
}

export function saveWebhookUrl(url: string): { success: boolean; error?: string } {
  const trimmed = url.trim();
  if (trimmed && !/^https:\/\/script\.google\.com\/macros\/s\/.+\/exec(\?.*)?$/.test(trimmed)) {
    return {
      success: false,
      error: 'URL harus berupa Web App Google Apps Script (https://script.google.com/macros/s/.../exec).',
    };
  }
  if (trimmed) {
    localStorage.setItem(ADMIN_WEBHOOK_KEY, trimmed);
  } else {
    localStorage.removeItem(ADMIN_WEBHOOK_KEY);
  }
  return { success: true };
}
