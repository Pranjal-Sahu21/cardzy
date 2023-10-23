import { useState } from "react";

type PlayerScoreProps = {
  name: string;
  scores: number[];
};

const PlayerScores = ({ name, scores }: PlayerScoreProps) => {
  const [showInput, setShowInput] = useState(false);

  return (
    <div className="scores__wrapper-player">
      <div className="name">
        <p>{name}</p>
      </div>

      {scores?.length
        ? scores?.map((score) => <p className="score">{score}</p>)
        : null}

      {showInput && (
        <input
          type="text"
          className="player__score-input"
          autoFocus
          onBlur={() => setShowInput(false)}
        />
      )}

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
