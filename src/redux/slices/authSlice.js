import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  isAuthenticated: false,
  hasCompletedOnboarding: false,
  phoneNumber: '',
};

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    setAuthState: (state, action) => {
      const { isAuthenticated, hasCompletedOnboarding, phoneNumber } =
        action.payload || {};
      state.isAuthenticated = Boolean(isAuthenticated);
      state.hasCompletedOnboarding = Boolean(hasCompletedOnboarding);
      state.phoneNumber = phoneNumber || '';
    },
    verifyMobile: (state, action) => {
      const phone = action.payload?.phoneNumber || '';
      state.phoneNumber = phone;
      state.isAuthenticated = true;
      state.hasCompletedOnboarding = true;
    },
    logout: state => {
      state.isAuthenticated = false;
      state.hasCompletedOnboarding = false;
      state.phoneNumber = '';
    },
  },
});

export const { setAuthState, verifyMobile, logout } = authSlice.actions;
export default authSlice.reducer;

