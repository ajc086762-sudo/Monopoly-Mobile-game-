import { configureStore } from '@reduxjs/toolkit';
import gameReducer from './slices/gameSlice';
import playerReducer from './slices/playerSlice';
import boardReducer from './slices/boardSlice';
import authReducer from './slices/authSlice';

const store = configureStore({
  reducer: {
    game: gameReducer,
    players: playerReducer,
    board: boardReducer,
    auth: authReducer,
  },
});

export default store;
