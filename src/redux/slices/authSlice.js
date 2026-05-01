import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  isAuthenticated: false,
  hasCompletedOnboarding: false,
  phoneNumber: '',
  token: '',
  addresses: [],
};

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    setAuthState: (state, action) => {
      const { isAuthenticated, hasCompletedOnboarding, phoneNumber, token } =
        action.payload || {};
      state.isAuthenticated = Boolean(isAuthenticated);
      state.hasCompletedOnboarding = Boolean(hasCompletedOnboarding);
      state.phoneNumber = phoneNumber || '';
      state.token = token || '';
      if (Array.isArray(action.payload?.addresses)) {
        state.addresses = action.payload.addresses;
      }
    },
    verifyMobile: (state, action) => {
      const phone = action.payload?.phoneNumber || '';
      state.phoneNumber = phone;
      state.isAuthenticated = true;
      state.hasCompletedOnboarding = false;
      state.token = action.payload?.token || '';
    },
    completeOnboarding: state => {
      state.hasCompletedOnboarding = true;
    },
    logout: state => {
      state.isAuthenticated = false;
      state.hasCompletedOnboarding = false;
      state.phoneNumber = '';
      state.token = '';
      state.addresses = [];
    },
    setUserAddresses: (state, action) => {
      state.addresses = Array.isArray(action.payload) ? action.payload : [];
    },
    addUserAddress: (state, action) => {
      const address = action.payload;
      if (!address || !address.id) {
        return;
      }
      if (address.is_default) {
        state.addresses = state.addresses.map(a => ({ ...a, is_default: false }));
      }
      state.addresses = state.addresses.filter(a => String(a.id) !== String(address.id));
      state.addresses.unshift(address);
    },
    removeUserAddress: (state, action) => {
      const id = action.payload;
      state.addresses = state.addresses.filter(a => String(a.id) !== String(id));
    },
    setDefaultUserAddress: (state, action) => {
      const id = action.payload;
      state.addresses = state.addresses.map(a => ({
        ...a,
        is_default: String(a.id) === String(id),
      }));
    },
  },
});

export const {
  setAuthState,
  verifyMobile,
  completeOnboarding,
  logout,
  setUserAddresses,
  addUserAddress,
  removeUserAddress,
  setDefaultUserAddress,
} = authSlice.actions;
export default authSlice.reducer;

