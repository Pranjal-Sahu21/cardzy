import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { RootState } from "../redux/store";
import { setScores } from "../redux/reducers/GameState";

type PlayerScoreProps = {
  name: string;
  scores: number[];
};

const PlayerScores = ({ name, scores }: PlayerScoreProps) => {
  const [showInput, setShowInput] = useState(false);
  const [score, setScore] = useState("");

  const { scores: globalScores } = useSelector(
    (state: RootState) => state?.gameState || {}
  );
  const dispatch = useDispatch();

  const _handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { value } = e.target;

    // Add validation for non numeric values
    const normalizedVal = value?.trim();
    const isNumber = !isNaN(+normalizedVal);

    if (!isNumber) return;

    setScore(value);
  };

  const _handleBlur = () => {
    setShowInput(false);
    if (!score) return;

    const scoresCopy = structuredClone(globalScores);
    scoresCopy[name]?.scores?.push(+score);
    scoresCopy[name].totalScore += +score;
    dispatch(setScores(scoresCopy));
    setScore("");
  };

  return (
    <div className="scores__wrapper-player">
      <div className="name">
        <p>{name}</p>
      </div>

      {scores?.length
        ? scores?.map((score, index: number) => (
            <p key={index} className="score">
              {score}
            </p>
          ))
        : null}

      {showInput && (
        <input
          type="tel"
          className="player__score-input"
          autoFocus
          value={score}
          onChange={_handleChange}
          onBlur={_handleBlur}
          required
        />
      )}

      <p className="player__score-total">
        Total: <span>{globalScores[name]?.totalScore}</span>
      </p>

      <button
        className="btn-primary add-btn"
        onClick={() => setShowInput(true)}
      >
        +
      </button>
    </div>
  );
};

export default PlayerScores;
