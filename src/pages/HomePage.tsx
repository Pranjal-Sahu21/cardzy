import { useState } from "react";
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import { setMaxScore, setNoOfPlayers } from "../redux/reducers/GameState";
import { showToast } from "../helpers";

interface FormState {
  [key: string]: string;
}

const HomePage = () => {
  const [formValues, setFormValues] = useState<FormState>({
    maxScore: "",
    noOfPlayers: "",
  });

  const navigate = useNavigate();
  const dispatch = useDispatch();

  const _handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;

    // Add validation for non numeric values
    const normalizedVal = value?.trim();
    const isNumber = !isNaN(+normalizedVal);

    if (!isNumber) return;

    const newFormValues = { ...formValues };

    newFormValues[name] = value;
    setFormValues(newFormValues);
  };

  const _handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    if (e) e.preventDefault();

    // check for empty values
    const isFormValid =
      formValues["maxScore"]?.trim() && formValues["noOfPlayers"]?.trim();

    if (!isFormValid) {
      showToast("All fields are required.");
      return;
    }

    dispatch(setMaxScore(+formValues["maxScore"]));
    dispatch(setNoOfPlayers(+formValues["noOfPlayers"]));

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
            <input
              type="tel"
              name="maxScore"
              id="max-score"
              value={formValues["maxScore"]}
              onChange={_handleChange}
              required
            />
          </div>

          <div className="home__form-group">
            <label htmlFor="players">Enter no. of players:</label>
            <input
              type="tel"
              name="noOfPlayers"
              id="players"
              value={formValues["noOfPlayers"]}
              onChange={_handleChange}
              required
            />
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
