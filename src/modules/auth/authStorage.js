import { getItem, setItem } from '../../storage/storage';

const AUTH_KEYS = {
  isAuthenticated: 'auth:isAuthenticated',
  hasCompletedOnboarding: 'auth:hasCompletedOnboarding',
  phoneNumber: 'auth:phoneNumber',
};

export const loadAuthFromStorage = async () => {
  const [isAuthenticatedRaw, hasCompletedOnboardingRaw, phoneNumberRaw] =
    await Promise.all([
      getItem(AUTH_KEYS.isAuthenticated),
      getItem(AUTH_KEYS.hasCompletedOnboarding),
      getItem(AUTH_KEYS.phoneNumber),
    ]);

  return {
    isAuthenticated: Boolean(isAuthenticatedRaw),
    hasCompletedOnboarding: Boolean(hasCompletedOnboardingRaw),
    phoneNumber: typeof phoneNumberRaw === 'string' ? phoneNumberRaw : '',
  };
};

export const markOnboardingCompletedForUser = async ({
  phoneNumber = '',
} = {}) => {
  await Promise.all([
    setItem(AUTH_KEYS.hasCompletedOnboarding, true),
    setItem(AUTH_KEYS.phoneNumber, phoneNumber),
  ]);
};

export const markMobileVerifiedForUser = async phoneNumber => {
  await Promise.all([
    setItem(AUTH_KEYS.isAuthenticated, true),
    setItem(AUTH_KEYS.hasCompletedOnboarding, true),
    setItem(AUTH_KEYS.phoneNumber, phoneNumber || ''),
  ]);
};

