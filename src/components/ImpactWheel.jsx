import { impactPalette, projectIcons, sdgIcons } from "../data/impacts";

function point(r, angle) {
  const a = (angle * Math.PI) / 180;
  return [200 + r * Math.cos(a), 200 + r * Math.sin(a)];
}

function arc(r0, r1, a0, a1) {
  const start = point(r1, a0);
  const end = point(r1, a1);
  const innerEnd = point(r0, a1);
  const innerStart = point(r0, a0);
  return `M${start[0]} ${start[1]} A${r1} ${r1} 0 0 1 ${end[0]} ${end[1]} L${innerEnd[0]} ${innerEnd[1]} A${r0} ${r0} 0 0 0 ${innerStart[0]} ${innerStart[1]}Z`;
}

function WheelLabel({ r, angle, n, icon, color }) {
  const [x, y] = point(r, angle);
  return (
    <g transform={`translate(${x} ${y})`}>
      <g className="cs2" pointerEvents="none">
        <g
          transform="translate(-23 -8) scale(.68)"
          fill="none"
          stroke={color}
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d={icon} />
        </g>
        <text className="nm2" x="3" y="1" dominantBaseline="central" fill={color}>
          {n}
        </text>
      </g>
    </g>
  );
}

export default function ImpactWheel({ impacts, hover, setHover }) {
  return (
    <div className="wheel2">
      <svg
        viewBox="0 0 400 400"
        role="img"
        aria-label="Rotating map of Desmosome’s three impact projects and the Sustainable Development Goals they serve"
      >
        <circle cx="200" cy="200" r="195" fill="none" stroke="#BD8407" strokeWidth="4" />
        <g className="spin2">
          {impacts.map((project, i) => {
            const color = impactPalette[i];
            const group = `p${i}`;
            const groupOn = hover?.type === "group" && hover.value === group;
            return (
              <path
                key={project.slug}
                className={"wd2" + (groupOn ? " on" : "")}
                fill={color[0]}
                d={arc(102, 148, i * 120 - 89, i * 120 + 29)}
                onMouseEnter={() => setHover({ type: "group", value: group })}
                onMouseLeave={() => setHover(null)}
                style={{ cursor: "pointer" }}
              />
            );
          })}
          {impacts.map((project, i) => (
            <WheelLabel
              key={project.slug}
              r={124}
              angle={i * 120 - 30}
              n={i + 1}
              icon={projectIcons[i]}
              color={impactPalette[i][1]}
            />
          ))}
          {impacts.map((project, i) =>
            project.sdg.map((goal, j) => {
              const angle = (i * 2 + j) * 60;
              const color = j ? "#F0D58C" : "#D9A63A";
              const group = `p${i}`;
              const item = `s${i}${j}`;
              const groupOn = hover?.type === "group" && hover.value === group;
              const itemOn = hover?.type === "item" && hover.value === item;
              return (
                <path
                  key={`${project.slug}-${goal[0]}`}
                  className={"wd2" + (groupOn || itemOn ? " on" : "")}
                  fill={color}
                  d={arc(152, 188, angle - 89, angle - 31)}
                  onMouseEnter={() => setHover({ type: "group", value: group })}
                  onMouseLeave={() => setHover(null)}
                  style={{ cursor: "pointer" }}
                />
              );
            })
          )}
          {impacts.map((project, i) =>
            project.sdg.map((goal, j) => {
              const angle = (i * 2 + j) * 60;
              return (
                <WheelLabel
                  key={`${project.slug}-${goal[0]}-label`}
                  r={170}
                  angle={angle - 60}
                  n={goal[0]}
                  icon={sdgIcons[goal[0]]}
                  color="#000"
                />
              );
            })
          )}
        </g>
        <circle cx="200" cy="200" r="96" fill="var(--bg)" />
        <text className="ctr2" x="200" y="198" textAnchor="middle">
          Impact
        </text>
        <text className="sm2" x="200" y="222" textAnchor="middle">
          3 projects, 6 goals
        </text>
      </svg>
    </div>
  );
}
