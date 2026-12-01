import { years } from "../data/impacts";

export default function Gantt({ rows }) {
  return (
    <>
      <div className="scroll">
        <div className="gantt">
          <span />
          {years.map((year) => (
            <span key={year} className="y">
              {year}
            </span>
          ))}
          {rows.map((row) => (
            <Row key={row[0]} row={row} />
          ))}
        </div>
      </div>
      <div className="legend">
        <span>
          <i className="a" />
          In progress
        </span>
        <span>
          <i />
          In design
        </span>
        <span>
          <i className="p" />
          Planned
        </span>
      </div>
    </>
  );
}

function Row({ row }) {
  const [, start, end, type] = row;
  const className = type === "a" ? "bar a" : type === "p" ? "bar p" : "bar";
  return (
    <>
      <span className="l">{row[0]}</span>
      <span
        className={className}
        style={{ gridColumn: `${start + 2} / ${end + 3}` }}
      />
    </>
  );
}
