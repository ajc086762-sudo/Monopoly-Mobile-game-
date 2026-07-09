import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  tiles: [],
  properties: [],
  chanceCards: [],
  communityChestCards: [],
  currentTile: 0,
};

const boardSlice = createSlice({
  name: 'board',
  initialState,
  reducers: {
    initializeBoard: (state, action) => {
      state.tiles = action.payload.tiles;
      state.properties = action.payload.properties;
    },
    initializeCards: (state, action) => {
      state.chanceCards = action.payload.chanceCards;
      state.communityChestCards = action.payload.communityChestCards;
    },
    updateTile: (state, action) => {
      const { tileId, data } = action.payload;
      const tile = state.tiles.find((t) => t.id === tileId);
      if (tile) {
        Object.assign(tile, data);
      }
    },
    updateProperty: (state, action) => {
      const { propertyId, data } = action.payload;
      const property = state.properties.find((p) => p.id === propertyId);
      if (property) {
        Object.assign(property, data);
      }
    },
    drawChanceCard: (state) => {
      if (state.chanceCards.length > 0) {
        return state.chanceCards.pop();
      }
    },
    drawCommunityChestCard: (state) => {
      if (state.communityChestCards.length > 0) {
        return state.communityChestCards.pop();
      }
    },
  },
});

export const {
  initializeBoard,
  initializeCards,
  updateTile,
  updateProperty,
  drawChanceCard,
  drawCommunityChestCard,
} = boardSlice.actions;

export default boardSlice.reducer;
