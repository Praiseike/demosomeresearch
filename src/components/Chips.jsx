export default function Chips({ goals }) {
  return (
    <div className="chips">
      {goals.map((goal) => (
        <span className="chip" key={goal[0]}>
          <b>{goal[0]}</b>
          {goal[1]}
        </span>
      ))}
    </div>
  );
}
