import React from "react";

function NextButton({
  answer,
  dispatch,
  numQuestions,
  index,
  highscore,
  points,
}) {
  if (answer === null) return null;
  if (index < numQuestions - 1)
    return (
      <button
        className="btn btn-ui"
        onClick={() => dispatch({ type: "nextQuestion" })}
      >
        Next
      </button>
    );
  if (index === numQuestions - 1) {
    return (
      <button
        className="btn btn-ui"
        onClick={() => dispatch({ type: "finish", payload: points })}
      >
        Finish
      </button>
    );
  }
}

export default NextButton;
