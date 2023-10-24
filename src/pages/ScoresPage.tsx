import { useNavigate } from "react-router-dom";
import PlayerScores from "../components/PlayerScores";
import { useSelector } from "react-redux";
import { RootState } from "../redux/store";
import { isGameOver, showToast } from "../helpers";

const ScoresPage = () => {
  const { players, scores } = useSelector(
    (state: RootState) => state?.gameState || {}
  );
  const navigate = useNavigate();

  const _handleSaveScore = () => {
    const isOver = isGameOver(scores);

    if (!isOver) {
      showToast("Scores saved successfully", "success", 2000, "saveScore");
      return;
    }

    navigate("/winner");
  };

  return (
    <main className="scores">
      <h1 className="scores__heading">
        Player <span>Scores</span>
      </h1>

      <div className="scores__wrapper">
        {players?.length
          ? players.map((player: string, index: number) => (
              <PlayerScores
                key={index}
                name={player}
                scores={scores[player]?.scores}
              />
            ))
          : null}
      </div>

      <button className="btn-primary save-btn" onClick={_handleSaveScore}>
        Save Scores
      </button>
    </main>
  );
};

export default ScoresPage;
