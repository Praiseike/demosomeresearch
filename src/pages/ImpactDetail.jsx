import { Link, useParams } from "react-router-dom";
import CTA from "../components/CTA";
import Chips from "../components/Chips";
import Cols from "../components/Cols";
import Gantt from "../components/Gantt";
import usePageTitle from "../hooks/usePageTitle";
import { findImpact, resultStages } from "../data/impacts";
import NotFound from "./NotFound";

export default function ImpactDetail() {
  const { slug } = useParams();
  const project = findImpact(slug);
  usePageTitle(project ? project.title : "Impact project");

  if (!project) {
    return <NotFound />;
  }

  const matrix = project.matrix.cols.map((col) => ({
    h: col[0],
    rows: [
      [project.matrix.labels[0], col[1]],
      [project.matrix.labels[1], col[2]],
    ],
  }));

  return (
    <>
      <section className="hero">
        <div className="wrap">
          <Link className="back" to="/impacts">
            All impact projects
          </Link>
          <br />
          <span className={"badge " + project.statusClass}>{project.status}</span>
          <h1 style={{ marginTop: 20 }}>{project.title}</h1>
          <p className="lead">{project.tag}</p>
          <Chips goals={project.sdg} />
        </div>
      </section>

      <section className="sec">
        <div className="wrap two">
          <div>
            <h2>About</h2>
            <p>{project.about}</p>
          </div>
          <div>
            <h2>Mission</h2>
            <p>{project.mission}</p>
            <h2 style={{ marginTop: 28 }}>Objectives</h2>
            <ol className="obj">
              {project.objectives.map((objective) => (
                <li key={objective}>{objective}</li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      <section className="sec">
        <div className="wrap">
          <h2>Step by step</h2>
          <p className="intro">What each stage involves and what it produces.</p>
          <ol className="steps">
            {project.steps.map((step, i) => (
              <li key={step[0]} className={step[2] === "In progress" ? "a" : ""}>
                <h3>
                  {i + 1}. {step[0]}
                </h3>
                <p className="w">
                  {step[1]} · {step[2]}
                </p>
                <p>{step[3]}</p>
                <p>
                  <b>What it entails:</b> {step[4]}
                </p>
                <p>
                  <b>Output:</b> {step[5]}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="sec">
        <div className="wrap">
          <h2>{project.matrix.heading}</h2>
          <p className="intro">{project.matrix.note}</p>
          <Cols items={matrix} />
        </div>
      </section>

      <section className="sec">
        <div className="wrap">
          <h2>Results chain</h2>
          <p className="intro">
            How inputs lead to the impact we are working toward.
          </p>
          <Cols
            items={resultStages(project.results).map((stage) => ({
              h: stage.heading,
              rows: [["", stage.body]],
            }))}
          />
        </div>
      </section>

      <section className="sec">
        <div className="wrap">
          <h2>Timeline</h2>
          <p className="intro">
            Dates beyond the current stage are plans, not commitments.
          </p>
          <Gantt rows={project.gantt} />
        </div>
      </section>

      <section className="sec">
        <div className="wrap">
          <h2>Next 90 days</h2>
          <ul className="kv">
            {project.next.map((item) => (
              <li key={item[0]}>
                <b>{item[0]}</b>
                <span>{item[1]}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="sec">
        <div className="wrap">
          <h2>Deliverables and expected impact</h2>
          <p className="intro">Who each output serves, and when.</p>
          <div className="scroll">
            <table>
              <thead>
                <tr>
                  <th>Deliverable</th>
                  <th>Who benefits</th>
                  <th>Timing</th>
                </tr>
              </thead>
              <tbody>
                {project.deliverables.map((row) => (
                  <tr key={row[0]}>
                    <td>{row[0]}</td>
                    <td>{row[1]}</td>
                    <td>{row[2]}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section className="sec">
        <div className="wrap two">
          <div>
            <h2>What we will report</h2>
            <p className="note">Figures are published only once collected.</p>
            <ul className="kv">
              {project.indicators.map((indicator) => (
                <li key={indicator}>
                  <b>Planned</b>
                  <span>{indicator}</span>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2>Partners and safeguards</h2>
            <p>
              <b>Partners to approach:</b> {project.partners} None are confirmed
              yet.
            </p>
            <p className="note">{project.safeguards}</p>
          </div>
        </div>
      </section>

      <CTA
        title="Help us take this further."
        text="We are seeking funding and implementation partners for this project."
        primaryTo="/partners"
        primaryLabel="Partner with us"
        secondaryTo="/impacts"
        secondaryLabel="All impact projects"
      />
    </>
  );
}
