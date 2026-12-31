import { useDispatch, useSelector } from "react-redux";
import { RootState } from "../redux/store";
import { findWinners } from "../helpers";
import { resetGameState } from "../redux/reducers/GameState";
import { useNavigate } from "react-router-dom";

const WinnerPage = () => {
  const { scores } = useSelector((state: RootState) => state?.gameState || {});
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const _isWinner = (player: string) => {
    const winners = findWinners(scores);

    return winners.includes(player);
  };

  return (
    <main className="winner">
      <div className="winner__wrapper">
        <h1 className="winner__wrapper-heading">
          Game <span>Over!</span>
        </h1>

        <div className="winner__wrapper-scores">
          {Object.keys(scores).map((player, index: number) => (
            <div key={index} className="winner__score">
              <p>
                {player}: <span>{scores[player]?.totalScore}</span>
              </p>
              {_isWinner(player) && <span className="won">(Winner)</span>}
            </div>
          ))}
        </div>

        <button
          className="btn-primary"
          onClick={() => {
            dispatch(resetGameState());
            navigate("/");
          }}
        >
          Restart
        </button>
      </div>
    </main>
  );
};

export default WinnerPage;
