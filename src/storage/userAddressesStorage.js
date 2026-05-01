import { getItem, setItem } from './storage';

const KEY = 'user:savedAddresses';

const DEFAULT_ADDRESSES = [
  {
    id: 'addr_default_1',
    label: 'Home',
    line1: 'Flat 402, Sunrise Apartments',
    line2: 'Sector 18, Vashi',
    city: 'Mumbai',
    pin: '400703',
    phone: '+91 98765 43210',
  },
];

/**
 * @returns {Promise<Array<{id: string, label: string, line1: string, line2?: string, city: string, pin: string, phone?: string}>>}
 */
export const loadSavedAddresses = async () => {
  const raw = await getItem(KEY);
  if (raw == null) {
    await setItem(KEY, DEFAULT_ADDRESSES);
    return DEFAULT_ADDRESSES;
  }
  return Array.isArray(raw) ? raw : [];
};

/** @param {object} address */
export const appendSavedAddress = async address => {
  const list = await loadSavedAddresses();
  const id = address.id || `addr_${Date.now()}`;
  const next = [...list, { ...address, id }];
  await setItem(KEY, next);
  return next;
};
