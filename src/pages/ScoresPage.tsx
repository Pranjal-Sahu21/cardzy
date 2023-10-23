import { useNavigate } from "react-router-dom";
import PlayerScores from "../components/PlayerScores";

const ScoresPage = () => {
  const navigate = useNavigate();

  const _handleSaveScore = () => {
    navigate("/winner");
  };

  return (
    <main className="scores">
      <h1 className="scores__heading">
        Player <span>Scores</span>
      </h1>

      <div className="scores__wrapper">
        <PlayerScores name="Pratik" scores={[25, 25, 25, 25]} />
        <PlayerScores name="Pranjal" scores={[25, 25, 25, 25]} />
        <PlayerScores name="Pradeep" scores={[25, 25, 25, 25]} />
        <PlayerScores name="Renu" scores={[25, 25, 25, 25]} />
      </div>

      <button className="btn-primary save-btn" onClick={_handleSaveScore}>
        Save Scores
      </button>
    </main>
  );
};

export default ScoresPage;
