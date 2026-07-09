import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  user: null,
  isAuthenticated: false,
  isLoading: true,
  error: null,
  userStats: {
    totalGamesPlayed: 0,
    totalGamesWon: 0,
    totalMoneyEarned: 0,
    storyModeProgress: 0,
  },
};

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    setUser: (state, action) => {
      state.user = action.payload;
      state.isAuthenticated = !!action.payload;
      state.error = null;
    },
    setLoading: (state, action) => {
      state.isLoading = action.payload;
    },
    setError: (state, action) => {
      state.error = action.payload;
      state.isLoading = false;
    },
    logout: (state) => {
      state.user = null;
      state.isAuthenticated = false;
      state.error = null;
    },
    updateUserStats: (state, action) => {
      state.userStats = { ...state.userStats, ...action.payload };
    },
  },
});

export const { setUser, setLoading, setError, logout, updateUserStats } =
  authSlice.actions;

export default authSlice.reducer;
