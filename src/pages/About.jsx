import { Link } from "react-router-dom";
import CTA from "../components/CTA";
import usePageTitle from "../hooks/usePageTitle";
import { founder } from "../data/team";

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

const nodes = [
  ["West Africa", "Field node"],
  ["United Kingdom", "Research partnerships"],
  ["Canada", "Research partnerships"],
  ["Australia", "Research partnerships"],
];

export default function About() {
  usePageTitle("About");

  return (
    <>
      <section className="hero">
        <div className="wrap">
          <p className="eb">About Desmosome</p>
          <h1>Exacting work, without the friction.</h1>
          <p className="lead">
            We are a health technology and research studio built to move rigorous
            intellectual work at institutional speed — from first question to
            defensible evidence.
          </p>
        </div>
      </section>

      <section className="sec">
        <div className="wrap">
          <p className="eb">01 // Mission & vision</p>
          <div className="two">
            <div>
              <h2>Mission</h2>
              <p>
                To make exacting intellectual work move at the pace of modern
                institutions by pairing research method with publication-grade
                delivery.
              </p>
            </div>
            <div>
              <h2>Vision</h2>
              <p>
                A research culture where clarity, auditability and access reinforce
                one another, and where rigorous evidence is not trapped behind
                unnecessary friction.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="sec">
        <div className="wrap">
          <p className="eb">02 // What we believe</p>
          <h2>Three commitments sit behind every commission.</h2>
          <p className="intro">
            They are not values on a wall; they are the checks we run before
            anything is delivered.
          </p>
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
          <p className="eb">03 // Founder & research lead</p>
          <div className="profile">
            <div className="portrait">
              <span className="initials">{founder.initials}</span>
              <b>{founder.name.split(" ").slice(0, 2).join(" ")}</b>
              <span>{founder.role}</span>
            </div>
            <div>
              <h2>{founder.name}</h2>
              {founder.paragraphs.map((paragraph) => (
                <p key={paragraph.slice(0, 40)}>{paragraph}</p>
              ))}
              <Link className="lk" to="/leadership">
                Meet the team
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="sec">
        <div className="wrap">
          <p className="eb">04 // Global footprint</p>
          <h2>A research network shaped by place.</h2>
          <div className="node-grid">
            {nodes.map((node, i) => (
              <div key={node[0]} className={"node" + (i === 0 ? " active" : "")}>
                <b>{node[0]}</b>
                <span>{node[1]}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CTA />
    </>
  );
}
