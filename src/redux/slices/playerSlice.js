import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  players: [],
  leaderboard: [],
};

const playerSlice = createSlice({
  name: 'players',
  initialState,
  reducers: {
    initializePlayers: (state, action) => {
      state.players = action.payload;
    },
    updatePlayerPosition: (state, action) => {
      const { playerId, position } = action.payload;
      const player = state.players.find((p) => p.id === playerId);
      if (player) {
        player.position = position;
      }
    },
    updatePlayerMoney: (state, action) => {
      const { playerId, amount } = action.payload;
      const player = state.players.find((p) => p.id === playerId);
      if (player) {
        player.money += amount;
      }
    },
    addProperty: (state, action) => {
      const { playerId, property } = action.payload;
      const player = state.players.find((p) => p.id === playerId);
      if (player) {
        player.properties.push(property);
      }
    },
    removeProperty: (state, action) => {
      const { playerId, propertyId } = action.payload;
      const player = state.players.find((p) => p.id === playerId);
      if (player) {
        player.properties = player.properties.filter(
          (p) => p.id !== propertyId
        );
      }
    },
    updatePlayerJailStatus: (state, action) => {
      const { playerId, inJail, turnsInJail } = action.payload;
      const player = state.players.find((p) => p.id === playerId);
      if (player) {
        player.inJail = inJail;
        if (turnsInJail !== undefined) {
          player.turnsInJail = turnsInJail;
        }
      }
    },
    eliminatePlayer: (state, action) => {
      const playerId = action.payload;
      const player = state.players.find((p) => p.id === playerId);
      if (player) {
        player.isEliminated = true;
      }
    },
    updateLeaderboard: (state, action) => {
      state.leaderboard = action.payload.sort((a, b) => b.money - a.money);
    },
  },
});

export const {
  initializePlayers,
  updatePlayerPosition,
  updatePlayerMoney,
  addProperty,
  removeProperty,
  updatePlayerJailStatus,
  eliminatePlayer,
  updateLeaderboard,
} = playerSlice.actions;

export default playerSlice.reducer;
