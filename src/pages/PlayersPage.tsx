import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { RootState } from "../redux/store";
import { useState } from "react";
import { setPlayers, setScores } from "../redux/reducers/GameState";
import { generateInitialScores } from "../helpers";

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

  // Check form validity
  const IS_FORM_VALID = Boolean(
    Object.values(formValues)?.length &&
    Object.values(formValues).every((v) => v?.trim() !== ""),
  );

  const _handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    const newFormValues = { ...formValues };

    newFormValues[name] = value;
    setFormValues(newFormValues);
  };

  const _handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    if (e) e.preventDefault();

    if (!IS_FORM_VALID) return;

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

          <button
            disabled={!IS_FORM_VALID}
            type="submit"
            className="btn-primary"
          >
            Next
          </button>
        </form>
      </div>
    </main>
  );
};

export default PlayersPage;
