import { getItem, removeItem, setItem } from '../../storage/storage';
import { clearApiAuthToken, setApiAuthToken } from '../../Services/apiService';

const AUTH_KEYS = {
  isAuthenticated: 'auth:isAuthenticated',
  hasCompletedOnboarding: 'auth:hasCompletedOnboarding',
  phoneNumber: 'auth:phoneNumber',
  token: 'auth:token',
  /** Digits-only phone -> true; kept across logout so returning users skip address onboarding */
  profileCompletePhones: 'auth:profileCompletePhones',
};

export const normalizeAuthPhone = phone =>
  String(phone ?? '').replace(/\D/g, '');

/** Keys we store so 10-digit and +91… logins match the same profile. */
const profileCompleteKeysForPhone = norm => {
  const keys = new Set();
  if (!norm) {
    return keys;
  }
  keys.add(norm);
  if (norm.length >= 10) {
    keys.add(norm.slice(-10));
  }
  if (norm.length === 10) {
    keys.add(`91${norm}`);
  }
  if (norm.startsWith('91') && norm.length >= 12) {
    keys.add(norm.slice(2));
  }
  return keys;
};

const readProfileCompleteMap = async () => {
  const raw = await getItem(AUTH_KEYS.profileCompletePhones);
  let map =
    raw && typeof raw === 'object' && !Array.isArray(raw) ? { ...raw } : {};
  let changed = false;
  for (const key of Object.keys(map)) {
    if (!map[key]) {
      continue;
    }
    for (const k of profileCompleteKeysForPhone(normalizeAuthPhone(key))) {
      if (k && !map[k]) {
        map[k] = true;
        changed = true;
      }
    }
  }
  if (changed) {
    await setItem(AUTH_KEYS.profileCompletePhones, map);
  }
  return map;
};

export const recordProfileCompleteForPhone = async phoneNumber => {
  const norm = normalizeAuthPhone(phoneNumber);
  if (!norm) {
    return;
  }
  const map = await readProfileCompleteMap();
  for (const key of profileCompleteKeysForPhone(norm)) {
    map[key] = true;
  }
  await setItem(AUTH_KEYS.profileCompletePhones, map);
};

export const hasCompletedAddressForPhone = async phoneNumber => {
  const norm = normalizeAuthPhone(phoneNumber);
  if (!norm) {
    return false;
  }
  const map = await readProfileCompleteMap();
  for (const key of profileCompleteKeysForPhone(norm)) {
    if (map[key]) {
      return true;
    }
  }
  return false;
};

export const loadAuthFromStorage = async () => {
  const [isAuthenticatedRaw, hasCompletedOnboardingRaw, phoneNumberRaw, tokenRaw] =
    await Promise.all([
      getItem(AUTH_KEYS.isAuthenticated),
      getItem(AUTH_KEYS.hasCompletedOnboarding),
      getItem(AUTH_KEYS.phoneNumber),
      getItem(AUTH_KEYS.token),
    ]);

  const phoneNumber =
    typeof phoneNumberRaw === 'string' ? phoneNumberRaw : '';
  const hasCompletedOnboarding = Boolean(hasCompletedOnboardingRaw);
  const token = typeof tokenRaw === 'string' ? tokenRaw : '';

  setApiAuthToken(token);

  if (hasCompletedOnboarding && phoneNumber) {
    await recordProfileCompleteForPhone(phoneNumber);
  }

  return {
    isAuthenticated: Boolean(isAuthenticatedRaw),
    hasCompletedOnboarding,
    phoneNumber,
    token,
  };
};

export const saveAuthToken = async token => {
  const safeToken = token ? String(token) : '';
  await setItem(AUTH_KEYS.token, safeToken);
  setApiAuthToken(safeToken);
};

export const markOnboardingCompletedForUser = async ({
  phoneNumber = '',
} = {}) => {
  let phone = phoneNumber;
  if (!normalizeAuthPhone(phone)) {
    const stored = await getItem(AUTH_KEYS.phoneNumber);
    phone = typeof stored === 'string' ? stored : '';
  }
  await setItem(AUTH_KEYS.hasCompletedOnboarding, true);
  await setItem(AUTH_KEYS.phoneNumber, phone);
  await recordProfileCompleteForPhone(phone);
};

/**
 * After OTP is verified: user is signed in but must finish location / address onboarding.
 * Survives app kill so the next launch opens the location step.
 */
export const markAuthenticatedAwaitingLocation = async phoneNumber => {
  await Promise.all([
    setItem(AUTH_KEYS.isAuthenticated, true),
    setItem(AUTH_KEYS.hasCompletedOnboarding, false),
    setItem(AUTH_KEYS.phoneNumber, phoneNumber || ''),
  ]);
};

/** @deprecated Prefer markAuthenticatedAwaitingLocation + markOnboardingCompletedForUser */
export const markMobileVerifiedForUser = async phoneNumber => {
  await Promise.all([
    setItem(AUTH_KEYS.isAuthenticated, true),
    setItem(AUTH_KEYS.hasCompletedOnboarding, true),
    setItem(AUTH_KEYS.phoneNumber, phoneNumber || ''),
    recordProfileCompleteForPhone(phoneNumber),
  ]);
};

/**
 * Returning user after OTP: signed in with address onboarding already done for this number.
 */
export const markFullyAuthenticatedUser = async phoneNumber => {
  await Promise.all([
    setItem(AUTH_KEYS.isAuthenticated, true),
    setItem(AUTH_KEYS.hasCompletedOnboarding, true),
    setItem(AUTH_KEYS.phoneNumber, phoneNumber || ''),
  ]);
};

/**
 * Clears session only. Does not clear profileCompletePhones — same number skips address next login.
 */
export const clearAuthSession = async () => {
  await Promise.all([
    removeItem(AUTH_KEYS.isAuthenticated),
    removeItem(AUTH_KEYS.hasCompletedOnboarding),
    removeItem(AUTH_KEYS.phoneNumber),
    removeItem(AUTH_KEYS.token),
  ]);
  clearApiAuthToken();
};

