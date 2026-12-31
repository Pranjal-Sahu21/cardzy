import toast from "react-hot-toast";
import { Scores } from "../types";
import store from "../redux/store";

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

export const showToast = (
  message: string,
  type = "error" as string,
  duration = 2000 as number,
  id?: unknown,
) => {
  toast.dismiss();

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  (toast as any)[type](message, { duration, id }) as unknown;
};

export const isGameOver = (scores: Scores) => {
  let isOver = false;
  const { gameState } = store.getState();

  Object.keys(scores).forEach((player) => {
    if (scores[player].totalScore >= gameState?.maxScore) {
      isOver = true;
    }
  });

  return isOver;
};

export const findWinners = (scores: Scores) => {
  let winners: String[] = [];
  let lowestScore = Number.MAX_VALUE;

  Object.keys(scores).forEach((player) => {
    if (scores[player].totalScore <= lowestScore) {
      lowestScore = scores[player].totalScore;
      winners.push(player);
    }
  });

  return winners;
};
