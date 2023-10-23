export type GameState = {
  maxScore: null | number;
  noOfPlayers: null | number;
  players: string[];
  scores: null | {
    [key: string]: number;
  };
};
