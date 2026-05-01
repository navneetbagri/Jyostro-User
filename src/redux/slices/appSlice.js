import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  username: '',
  /** Product ids saved to wishlist from Shop (persisted when you add redux-persist later). */
  shopWishlistIds: [],
};

const appSlice = createSlice({
  name: 'app',
  initialState,
  reducers: {
    setUsername: (state, action) => {
      state.username = action.payload;
    },
    toggleShopWishlist: (state, action) => {
      const id = String(action.payload);
      const idx = state.shopWishlistIds.indexOf(id);
      if (idx >= 0) {
        state.shopWishlistIds.splice(idx, 1);
      } else {
        state.shopWishlistIds.push(id);
      }
    },
  },
});

export const { setUsername, toggleShopWishlist } = appSlice.actions;
export default appSlice.reducer;
