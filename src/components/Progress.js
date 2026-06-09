function Progress({ numQuestions, index, answer, points, maxPossiblePoints }) {
  return (
    <header className="progress">
      <progress
        max={numQuestions}
        value={index + Number(answer !== null)}
      ></progress>
      <p>
        Question
        <strong>
          {index + 1}/{numQuestions}
        </strong>
      </p>
      <p>
        <strong>points</strong>:{points}/{maxPossiblePoints}
      </p>
    </header>
  );
}

export default Progress;
