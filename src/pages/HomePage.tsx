import { useNavigate } from "react-router-dom";

const HomePage = () => {
  const navigate = useNavigate();

  const _handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    if (e) e.preventDefault();
    navigate("/players");
  };

  return (
    <main className="home">
      <div className="home__wrapper">
        <h1 className="home__wrapper-heading">
          Welcome To <span>Cardzy</span>
        </h1>

        <form className="home__wrapper-form" onSubmit={_handleSubmit}>
          <div className="home__form-group">
            <label htmlFor="max-score">Enter max score:</label>
            <input type="text" id="max-score" />
          </div>

          <div className="home__form-group">
            <label htmlFor="players">Enter no. of players:</label>
            <input type="text" id="players" />
          </div>

          <button type="submit" className="btn-primary">
            Next
          </button>
        </form>
      </div>
    </main>
  );
};

export default HomePage;
