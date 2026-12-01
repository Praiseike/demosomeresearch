import { Link } from "react-router-dom";
import CTA from "../components/CTA";
import usePageTitle from "../hooks/usePageTitle";
import { services } from "../data/services";
import { testimonials } from "../data/testimonials";

const principles = [
  {
    num: "01",
    title: "Evidence before assertion",
    body: "Every conclusion maintains a visible line back to method and source.",
  },
  {
    num: "02",
    title: "Clarity is a discipline",
    body: "Complexity is preserved, then made navigable for the people who must act.",
  },
  {
    num: "03",
    title: "Speed with a standard",
    body: "Momentum comes from systems — not shortcuts, opacity, or compromised review.",
  },
];

const audiences = [
  {
    title: "Scholars & PhDs",
    body: "Theses, methods, publication systems and scholarly positioning.",
  },
  {
    title: "Clinicians & Medical Researchers",
    body: "Clinical evidence, synthesis, modeling and manuscript development.",
  },
  {
    title: "Policy Leads & Executives",
    body: "Decision briefs, governance frameworks and institutional evidence.",
  },
  {
    title: "Thought Leaders",
    body: "Research-led platforms, books, essays and public intellectual work.",
  },
];

const nodes = [
  ["West Africa", "Field node"],
  ["United Kingdom", "Research partnerships"],
  ["Canada", "Research partnerships"],
  ["Australia", "Research partnerships"],
];

const stats = [
  ["$45k+", "Grant funding supported"],
  ["100%", "Compliance target"],
  ["3–5", "Days to rapid delivery"],
  ["7–10", "Days manuscript turnaround"],
];

export default function Home() {
  usePageTitle("Health Technology & Research");

  return (
    <>
      <section className="hero-home">
        <div className="wrap">
          <p className="eb">01 // Evidence systems for consequential work</p>
          <h1>Where intellectual work finds its authority.</h1>
          <p className="lead">
            Desmosome turns complex questions into defensible research,
            publication-ready evidence, and institutional influence — without
            surrendering rigor to speed.
          </p>
          <p>
            <Link className="btn p" to="/contact">
              Commission a project
            </Link>
            <Link className="btn" to="/partners">
              Partner with us
            </Link>
          </p>
          <ul className="meta-strip">
            <li>
              <span className="dot" />
              Live · Standards active
            </li>
            <li>Rapid response 03–05 days</li>
            <li>Quality threshold 100% compliant</li>
          </ul>
        </div>
      </section>

      <section className="sec">
        <div className="wrap">
          <p className="eb">02 // The engine</p>
          <div className="two">
            <div>
              <h2>
                Research is not content. It is infrastructure for better
                decisions.
              </h2>
            </div>
            <div>
              <p>
                Our mission is to make exacting intellectual work move at the pace
                of modern institutions. Our vision is a research culture where
                clarity, auditability and access reinforce one another.
              </p>
              <Link className="lk" to="/about">
                About Desmosome
              </Link>
            </div>
          </div>
          <div className="principle-grid">
            {principles.map((item) => (
              <div className="principle" key={item.num}>
                <span className="num">{item.num}</span>
                <h3>{item.title}</h3>
                <p>{item.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="sec">
        <div className="wrap">
          <p className="eb">03 // Who we serve</p>
          <h2>Exacting minds doing consequential work.</h2>
          <p className="intro">Four kinds of clients, one standard of evidence.</p>
          <div className="serve-grid">
            {audiences.map((item) => (
              <div className="serve" key={item.title}>
                <h3>{item.title}</h3>
                <p>{item.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="sec">
        <div className="wrap">
          <p className="eb">04 // Global footprint</p>
          <h2>A research network shaped by place.</h2>
          <p className="intro">Selected field node: West Africa.</p>
          <div className="two">
            <div>
              <h3>West Africa</h3>
              <p>
                Applied epidemiology, implementation research, and locally grounded
                evidence translation across fast-moving health systems.
              </p>
            </div>
            <div className="node-grid" style={{ gridTemplateColumns: "1fr 1fr" }}>
              {nodes.map((node, i) => (
                <div key={node[0]} className={"node" + (i === 0 ? " active" : "")}>
                  <b>{node[0]}</b>
                  <span>{node[1]}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="sec">
        <div className="wrap">
          <p className="eb">05 // Services</p>
          <h2>Five categories. Every deliverable mapped underneath.</h2>
          <p className="intro">
            Each service line is mapped to a stage of the R2I model.
          </p>
          <div className="tiles">
            {services.map((service, i) => (
              <div className="tile" key={service.slug}>
                <span className="st">Service {String(i + 1).padStart(2, "0")}</span>
                <h3>{service.title}</h3>
                <ul>
                  {service.includes.slice(0, 3).map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
                <p>{service.tag}</p>
                <p className="tt">Typical turnaround: {service.turnaround}.</p>
                <Link className="lk" to={`/services/${service.slug}`}>
                  Start a brief
                </Link>
              </div>
            ))}
          </div>
          <p className="mt-4">
            <Link className="lk" to="/services">
              See the full services page
            </Link>
          </p>
        </div>
      </section>

      <section className="sec">
        <div className="wrap">
          <p className="eb">06 // Peer testimonials</p>
          <h2>What the work earns, in their own words.</h2>
          <div className="quote-grid">
            {testimonials.slice(0, 3).map((item) => (
              <figure className="quote" key={item.name}>
                <blockquote>“{item.quote}”</blockquote>
                <figcaption className="who">
                  {item.name}
                  <span>{item.role}</span>
                </figcaption>
              </figure>
            ))}
          </div>
          <p className="mt-4">
            <Link className="lk" to="/testimonials">
              Read all testimonials
            </Link>
          </p>
        </div>
      </section>

      <section className="sec">
        <div className="wrap">
          <p className="eb">07 // Impact</p>
          <h2>Evidence aligned to durable public value.</h2>
          <div className="stat-row">
            {stats.map((stat) => (
              <div className="stat" key={stat[1]}>
                <b>{stat[0]}</b>
                <span>{stat[1]}</span>
              </div>
            ))}
          </div>
          <p className="note mt-4">
            Representative portfolio indicators; scope and delivery windows vary by
            project complexity and source readiness.
          </p>
          <p className="mt-2">
            <Link className="lk" to="/impacts">
              Explore our impact work
            </Link>
          </p>
        </div>
      </section>

      <section className="sec">
        <div className="wrap">
          <p className="eb">08 // Speed & accountability</p>
          <h2>Time should sharpen the standard, not erode it.</h2>
          <div className="scroll">
            <table className="compare">
              <thead>
                <tr>
                  <th>Stage</th>
                  <th>Traditional drag</th>
                  <th>Desmosome</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Scoping</td>
                  <td className="drag">5–10 days</td>
                  <td className="gain">24–48 hours</td>
                </tr>
                <tr>
                  <td>Evidence synthesis</td>
                  <td className="drag">3–6 weeks</td>
                  <td className="gain">3–5 days</td>
                </tr>
                <tr>
                  <td>Manuscript cycle</td>
                  <td className="drag">4–8 weeks</td>
                  <td className="gain">7–10 days</td>
                </tr>
                <tr>
                  <td>Quality ownership</td>
                  <td className="drag">Diffuse handoffs</td>
                  <td className="gain">Named accountable lead</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <CTA />
    </>
  );
}
