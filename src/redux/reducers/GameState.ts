import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { GameState, Scores } from "../../types";

const initialState: GameState = {
  maxScore: null,
  noOfPlayers: null,
  players: [],
  scores: null,
};

const GameStateSlice = createSlice({
  name: "gameState",
  initialState,
  reducers: {
    setMaxScore(state, action: PayloadAction<number>) {
      state.maxScore = action.payload;
    },

    setNoOfPlayers(state, action: PayloadAction<number>) {
      state.noOfPlayers = action.payload;
    },

    setPlayers(state, action: PayloadAction<string[]>) {
      state.players = action.payload;
    },

    setScores(state, action: PayloadAction<Scores>) {
      state.scores = action.payload;
    },

    resetGameState() {
      return initialState;
    },
  },
});

export const {
  setMaxScore,
  setNoOfPlayers,
  setPlayers,
  setScores,
  resetGameState,
} = GameStateSlice.actions;

export const gameStateReducer = GameStateSlice.reducer;
