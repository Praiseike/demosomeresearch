import { useState } from "react";
import { Link } from "react-router-dom";
import CTA from "../components/CTA";
import Chips from "../components/Chips";
import Cols from "../components/Cols";
import Gantt from "../components/Gantt";
import ImpactWheel from "../components/ImpactWheel";
import usePageTitle from "../hooks/usePageTitle";
import { impactPalette, impacts } from "../data/impacts";

const r2i = [
  {
    h: "Field research",
    rows: [
      [
        "",
        "Community meetings, interviews and questionnaires identify root causes before any solution is proposed.",
      ],
    ],
  },
  {
    h: "Analytical synthesis",
    rows: [
      [
        "",
        "Data becomes models, manuscripts, briefs and clear visuals, traceable to source.",
      ],
    ],
  },
  {
    h: "Implementation",
    rows: [
      [
        "",
        "Findings return to communities, institutions and funders who can act on them.",
      ],
    ],
  },
];

export default function Impacts() {
  usePageTitle("Impact");
  const [hover, setHover] = useState(null);

  return (
    <>
      <section className="hero">
        <div className="wrap">
          <h1>Research that travels to implementation.</h1>
          <p className="lead">
            Our research-to-impact (R2I) model runs three projects around Abuja’s
            food, climate and learning needs. One is under way and two are being
            designed.
          </p>
        </div>
      </section>

      <div className="wrap band2">
        <ImpactWheel impacts={impacts} hover={hover} setHover={setHover} />
        <ul className="lg2">
          {impacts.map((project, i) => {
            const color = impactPalette[i];
            const groupOn = hover?.type === "group" && hover.value === `p${i}`;
            return (
              <li
                key={project.slug}
                className={groupOn ? "on" : ""}
                onMouseEnter={() => setHover({ type: "group", value: `p${i}` })}
                onMouseLeave={() => setHover(null)}
              >
                <div className="ph">
                  <span
                    className="n2"
                    style={{ "--c": color[0], "--tc": color[1] }}
                  >
                    {i + 1}
                  </span>
                  <div>
                    <span className={"badge " + project.statusClass}>
                      {project.status}
                    </span>
                    <b>{project.title}</b>
                    <span className="d">{project.tag}</span>
                    <Link className="lk2" to={`/impacts/${project.slug}`}>
                      {i ? "View the project" : "Follow the pilot"}
                    </Link>
                  </div>
                </div>
                <ul className="sdgs">
                  {project.sdg.map((goal, j) => {
                    const item = `s${i}${j}`;
                    const itemOn =
                      hover?.type === "item" && hover.value === item;
                    return (
                      <li
                        key={goal[0]}
                        className={itemOn ? "on" : ""}
                        onMouseEnter={() =>
                          setHover({ type: "item", value: item })
                        }
                        onMouseLeave={() => setHover(null)}
                      >
                        <span
                          className="n2 s"
                          style={{
                            "--c": j ? "#F0D58C" : "#D9A63A",
                            "--tc": "#000",
                          }}
                        >
                          {goal[0]}
                        </span>
                        SDG {goal[0]}: {goal[1]}
                      </li>
                    );
                  })}
                </ul>
              </li>
            );
          })}
          <li className="rn">
            <span className="n2 s" style={{ "--c": "#BD8407", "--tc": "#000" }}>
              17
            </span>
            <div>
              <b>SDG 17: Partnerships for the goals</b>
              <span className="d">Partnerships run through all three projects.</span>
            </div>
          </li>
        </ul>
      </div>

      <section className="sec">
        <div className="wrap">
          <h2>How R2I works</h2>
          <p className="intro">
            Every project follows the same three stages, delivered by Desmosome’s
            own service lines.
          </p>
          <Cols items={r2i} />
        </div>
      </section>

      <section className="sec">
        <div className="wrap">
          <h2>Our projects</h2>
          <p className="intro">Partnerships (SDG 17) run through all three.</p>
          <div className="cards">
            {impacts.map((project) => (
              <div className="card" key={project.slug}>
                <span
                  className={"badge " + project.statusClass}
                  style={{ alignSelf: "flex-start" }}
                >
                  {project.status}
                </span>
                <h3>{project.title}</h3>
                <p>{project.tag}</p>
                <Chips goals={project.sdg} />
                <Link className="go" to={`/impacts/${project.slug}`}>
                  View project
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="sec">
        <div className="wrap">
          <h2>Portfolio timeline</h2>
          <p className="intro">Later stages depend on funding and partners.</p>
          <Gantt
            rows={[
              [impacts[0].title, 0, 4, "a"],
              [impacts[1].title, 1, 4, "d"],
              [impacts[2].title, 1, 4, "p"],
            ]}
          />
        </div>
      </section>

      <CTA
        title="Partner with us on implementation."
        text="If you work with farming communities, food systems, climate adaptation or youth research in Nigeria, we would like to hear from you."
        primaryTo="/partners"
        primaryLabel="Partner with us"
        secondaryTo="/contact"
        secondaryLabel="Commission a project"
      />
    </>
  );
}
