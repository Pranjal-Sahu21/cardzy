import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { RootState } from "../redux/store";
import { useState } from "react";
import { setPlayers, setScores } from "../redux/reducers/GameState";
import { generateInitialScores, showToast } from "../helpers";
import { FormValidity } from "../types";

interface FormState {
  [key: string]: string;
}

const PlayersPage = () => {
  const [formValues, setFormValues] = useState<FormState>({});

  const { noOfPlayers } = useSelector(
    (state: RootState) => state?.gameState || {},
  );
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const _validateForm = (formValues: FormState): FormValidity => {
    let result: FormValidity = { valid: true, errorMessage: "" };

    const playerNames = Object.values(formValues);
    const normalizedPlayerNames = [...new Set(playerNames)];

    const hasDupllicateNames =
      playerNames.length !== normalizedPlayerNames.length;

    // check for empty values
    if (Boolean(playerNames.some((v) => v?.trim() === ""))) {
      result.valid = false;
      result.errorMessage = "Player names can't be empty.";
    }
    // prevent duplicate names
    else if (hasDupllicateNames) {
      result.valid = false;
      result.errorMessage = "Players can't have same name.";
    }

    return result;
  };

  const _handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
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

    const players = [] as string[];

    Object.keys(formValues).forEach((key) =>
      players.push(formValues[key]?.trim()),
    );
    dispatch(setPlayers(players));

    const scores = generateInitialScores(players);
    dispatch(setScores(scores));

    navigate("/scores");
  };

  return (
    <main className="players">
      <div className="players__wrapper">
        <h1 className="players__wrapper-heading">
          Enter Player <span>Names</span>
        </h1>

        <form className="players__wrapper-form" onSubmit={_handleSubmit}>
          {Array(noOfPlayers)
            .fill("")
            .map((_, index: number) => (
              <div key={index} className="players__form-group">
                <label htmlFor={`player${index + 1}`}>
                  Enter Player {index + 1}:
                </label>

                <input
                  type="text"
                  name={`player${index + 1}`}
                  id={`player${index + 1}`}
                  required
                  value={formValues[`player${index + 1}`] || ""}
                  onChange={_handleChange}
                />
              </div>
            ))}

          <button type="submit" className="btn-primary">
            Next
          </button>
        </form>
      </div>
    </main>
  );
};

export default PlayersPage;
