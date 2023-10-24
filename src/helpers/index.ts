import { Scores } from "../types";

export const generateInitialScores = (players: string[]) => {
  const result: Scores = {};
  players.forEach((player) => {
    result[player] = {
      scores: [],
      totalScore: 0,
    };
  });

  return result;
};
