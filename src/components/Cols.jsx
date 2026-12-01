export default function Cols({ items }) {
  return (
    <div className="cols" style={{ "--n": items.length }}>
      {items.map((item) => (
        <div className="col" key={item.h}>
          <h4>{item.h}</h4>
          {item.rows.map((row, i) => (
            <p key={`${item.h}-${i}`}>
              {row[0] ? <small>{row[0]}</small> : null}
              {row[1]}
            </p>
          ))}
        </div>
      ))}
    </div>
  );
}
