import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  gameMode: null, // 'classic' or 'story'
  gameStatus: 'setup', // 'setup', 'playing', 'paused', 'finished'
  currentPlayerIndex: 0,
  totalPlayers: 0,
  diceRolled: null,
  gameHistory: [],
  saveData: [],
  timestamp: null,
};

const gameSlice = createSlice({
  name: 'game',
  initialState,
  reducers: {
    setGameMode: (state, action) => {
      state.gameMode = action.payload;
    },
    setGameStatus: (state, action) => {
      state.gameStatus = action.payload;
    },
    setCurrentPlayer: (state, action) => {
      state.currentPlayerIndex = action.payload;
    },
    setTotalPlayers: (state, action) => {
      state.totalPlayers = action.payload;
    },
    rollDice: (state, action) => {
      state.diceRolled = action.payload;
    },
    addToHistory: (state, action) => {
      state.gameHistory.push(action.payload);
    },
    saveGame: (state, action) => {
      state.saveData.push({
        timestamp: new Date().toISOString(),
        gameState: action.payload,
      });
    },
    resetGame: (state) => {
      Object.assign(state, initialState);
    },
  },
});

export const {
  setGameMode,
  setGameStatus,
  setCurrentPlayer,
  setTotalPlayers,
  rollDice,
  addToHistory,
  saveGame,
  resetGame,
} = gameSlice.actions;

export default gameSlice.reducer;
