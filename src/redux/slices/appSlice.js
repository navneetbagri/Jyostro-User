import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  username: '',
};

const appSlice = createSlice({
  name: 'app',
  initialState,
  reducers: {
    setUsername: (state, action) => {
      state.username = action.payload;
    },
  },
});

export const { setUsername } = appSlice.actions;
export default appSlice.reducer;
