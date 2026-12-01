import { palette, serviceIcons } from "../data/services";

function point(r, angle) {
  const a = (angle * Math.PI) / 180;
  return [200 + r * Math.cos(a), 200 + r * Math.sin(a)];
}

function wedge(r0, r1, a0, a1) {
  const p1 = point(r1, a1);
  const p0 = point(r1, a0);
  const q1 = point(r0, a1);
  const q0 = point(r0, a0);
  return `M${p0[0]} ${p0[1]} A${r1} ${r1} 0 0 1 ${p1[0]} ${p1[1]} L${q1[0]} ${q1[1]} A${r0} ${r0} 0 0 0 ${q0[0]} ${q0[1]}Z`;
}

export default function ServiceWheel({ services, active, onActive }) {
  return (
    <div className="wheel">
      <svg
        viewBox="0 0 400 400"
        role="img"
        aria-label="Rotating map of the five service lines"
      >
        <g className="spin">
          {services.map((service, i) => {
            const color = palette[i];
            const a0 = i * 72 - 89;
            const a1 = (i + 1) * 72 - 91;
            return (
              <path
                key={service.slug}
                className={"wd" + (active === i ? " on" : "")}
                fill={color[0]}
                d={wedge(95, 185, a0, a1)}
                onMouseEnter={() => onActive(i)}
                onMouseLeave={() => onActive(null)}
                style={{ cursor: "pointer" }}
              />
            );
          })}
          {services.map((service, i) => {
            const color = palette[i];
            const a0 = i * 72 - 89;
            const a1 = (i + 1) * 72 - 91;
            const label = point(140, (a0 + a1) / 2);
            return (
              <g key={service.slug} transform={`translate(${label[0]} ${label[1]})`}>
                <g className="cs" pointerEvents="none">
                  <g
                    transform="translate(-27 -10) scale(.82)"
                    fill="none"
                    stroke={color[1]}
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d={serviceIcons[i]} />
                  </g>
                  <text
                    className="nm"
                    x="5"
                    y="1"
                    dominantBaseline="central"
                    fill={color[1]}
                  >
                    {i + 1}
                  </text>
                </g>
              </g>
            );
          })}
        </g>
        <circle cx="200" cy="200" r="88" fill="var(--bg)" />
        <text className="ctr" x="200" y="208" textAnchor="middle">
          Services
        </text>
      </svg>
    </div>
  );
}
