import { palette } from "../data/services";

export default function ProcessChart({ variant, steps }) {
  const n = steps.length;
  const points = steps
    .map((_, i) => `${((i + 0.5) / n) * 1000},${260 - (50 + i * 24) - 26}`)
    .join(" ");
  const markerId = `arrow-${variant}`;

  return (
    <div className="proto">
      {variant === "A" ? (
        <div className="rise">
          <svg
            viewBox="0 0 1000 260"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <defs>
              <marker
                id={markerId}
                markerWidth="8"
                markerHeight="8"
                refX="6"
                refY="4"
                orient="auto"
              >
                <path d="M0 0L8 4L0 8Z" fill="#BD8407" />
              </marker>
            </defs>
            <polyline
              points={points}
              fill="none"
              stroke="#BD8407"
              strokeWidth="2"
              strokeDasharray="7 6"
              vectorEffect="non-scaling-stroke"
              markerEnd={`url(#${markerId})`}
            />
          </svg>
          <div className="bars" style={{ "--n": n }}>
            {steps.map((step, i) => (
              <div
                key={step[0]}
                className="b"
                style={{
                  "--i": i,
                  "--c": palette[i][0],
                  "--tc": palette[i][1],
                }}
              >
                {i + 1}
              </div>
            ))}
          </div>
        </div>
      ) : null}

      {variant === "B" ? (
        <>
          <div className="tabs" style={{ "--n": n }}>
            {steps.map((step, i) => (
              <div
                key={step[0]}
                className="tb"
                style={{
                  "--i": i,
                  "--c": palette[i][0],
                  "--tc": palette[i][1],
                }}
              >
                <b>{i + 1}</b>
                <span>{step[0]}</span>
              </div>
            ))}
          </div>
          <div className="base" />
        </>
      ) : null}

      {variant === "C" ? (
        <div className="chev" style={{ "--n": n }}>
          {steps.map((step, i) => (
            <div
              key={step[0]}
              className="cv"
              style={{ "--c": palette[i][0], "--tc": palette[i][1] }}
            >
              <b>{i + 1}</b>
              {step[0]}
            </div>
          ))}
        </div>
      ) : null}

      <div className="sc" style={{ "--n": n }}>
        {steps.map((step, i) => (
          <div key={step[0]} className="s" style={{ "--c": palette[i][0] }}>
            <h4>
              {i + 1}. {step[0]}
            </h4>
            <p>{step[1]}</p>
            <small>Why</small>
            <p>{step[2]}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
