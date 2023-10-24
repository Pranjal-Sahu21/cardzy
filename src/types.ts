export type GameState = {
  maxScore: null | number;
  noOfPlayers: null | number;
  players: string[];
  scores: null | Scores;
};

export type Scores = {
  [key: string]: {
    scores: number[];
    totalScore: number;
  };
};
