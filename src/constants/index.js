export const API_TIMEOUT_MS = 15000;
export const API_BASE_URL = 'https://panditapp.24livehost.com';

export const SCREEN_NAMES = {
  home: 'Home',
  shop: 'Shop',
  pooja: 'Pooja',
  history: 'History',
  profile: 'Profile',
  settings: 'Settings',
  policiesDocuments: 'PoliciesDocuments',
  accountPrivacyFlow: 'AccountPrivacyFlow',
  faq: 'FAQ',
  support: 'Support',
  myAddresses: 'MyAddresses',
  notifications: 'Notifications',
  wallet: 'Wallet',
  tabs: 'MainTabs',
  panditList: 'PanditList',
  panditDetail: 'PanditDetail',
  serviceDetail: 'ServiceDetail',
  selectAddress: 'SelectAddress',
  addAddress: 'AddAddress',
  anusandhanLocation: 'AnusandhanLocation',
  onlinePoojaService: 'OnlinePoojaService',
  scheduleBooking: 'ScheduleBooking',
  poojaKitSelection: 'PoojaKitSelection',
  customizeKit: 'CustomizeKit',
  bookingPayment: 'BookingPayment',
  bookingConfirmed: 'BookingConfirmed',
  bookingDetail: 'BookingDetail',
  shopItemDetail: 'ShopItemDetail',
  shopCart: 'ShopCart',
};

/** Routes inside `AccountPrivacyFlow` stack */
export const ACCOUNT_PRIVACY_SCREENS = {
  main: 'AccountPrivacyMain',
  reasons: 'DeleteAccountReasons',
  confirm: 'DeleteAccountConfirm',
};

/** Support form — “Report issue” dropdown options */
export const SUPPORT_ISSUE_OPTIONS = [
  'Booking not confirmed',
  'Payment or refund issue',
  'App crash or technical bug',
  'Service quality concern',
  'Account, login, or profile',
  'Suggestion or feedback',
  'Other',
];

/** Web URLs for Policies & Documents — replace with your CMS / legal pages. */
export const POLICY_DOCUMENT_LINKS = {
  terms: `${API_BASE_URL}/terms-and-conditions`,
  privacy: `${API_BASE_URL}/privacy-policy`,
  refund: `${API_BASE_URL}/cancellation-refund`,
};

/** Where the pooja will be performed — used on service detail → address flow */
export const LOCATION_TYPE = {
  premises: 'premises',
  anusandhan: 'anusandhan',
  online: 'online',
};
