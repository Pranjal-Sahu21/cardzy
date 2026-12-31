import { useState } from "react";
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import { setMaxScore, setNoOfPlayers } from "../redux/reducers/GameState";
import { showToast } from "../helpers";

interface FormState {
  [key: string]: string;
}

type FormValidity = { valid: boolean; errorMessage: string };

const HomePage = () => {
  const [formValues, setFormValues] = useState<FormState>({
    maxScore: "",
    noOfPlayers: "",
  });

  const navigate = useNavigate();
  const dispatch = useDispatch();

  const _validateForm = (formValues: FormState): FormValidity => {
    let result: FormValidity = { valid: true, errorMessage: "" };

    // check for empty values
    if (
      formValues["maxScore"]?.trim() === "" ||
      formValues["noOfPlayers"]?.trim() === ""
    ) {
      result.valid = false;
      result.errorMessage = "All fields are required.";
    }
    // max score validation
    else if (+formValues["maxScore"] < 1) {
      result.valid = false;
      result.errorMessage = "Max score must be greater than 0.";
    }
    // no. of players validation
    else if (+formValues["noOfPlayers"] < 2) {
      result.valid = false;
      result.errorMessage = "Atleast 2 players are required.";
    }

    return result;
  };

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

    const { valid, errorMessage } = _validateForm({ ...formValues });

    if (!valid) {
      showToast(errorMessage);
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
