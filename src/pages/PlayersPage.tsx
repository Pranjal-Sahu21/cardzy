import { useNavigate } from "react-router-dom";

const PlayersPage = () => {
  const navigate = useNavigate();

  const _handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    if (e) e.preventDefault();
    navigate("/scores");
  };

  return (
    <main className="players">
      <div className="players__wrapper">
        <h1 className="players__wrapper-heading">
          Enter Player <span>Names</span>
        </h1>

        <form className="players__wrapper-form" onSubmit={_handleSubmit}>
          <div className="players__form-group">
            <label htmlFor="player1">Enter Player 1:</label>
            <input type="text" id="player1" />
          </div>

          <div className="players__form-group">
            <label htmlFor="player2">Enter Player 2:</label>
            <input type="text" id="player2" />
          </div>

          <button type="submit" className="btn-primary">
            Next
          </button>
        </form>
      </div>
    </main>
  );
};

export default PlayersPage;
