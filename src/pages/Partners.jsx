import { Link } from "react-router-dom";
import CTA from "../components/CTA";
import usePageTitle from "../hooks/usePageTitle";

const fields = [
  ["Public health", true],
  ["Climate systems", false],
  ["Built environment", false],
  ["Biostatistics", false],
  ["Academic press", false],
  ["Policy labs", false],
  ["Clinical research", false],
  ["Health economics", false],
];

const partners = [
  {
    badge: "prog",
    label: "Public health",
    title: "Health systems & implementation",
    body: "Applied epidemiology, implementation research and evidence translation across fast-moving health systems.",
  },
  {
    badge: "",
    label: "Academic",
    title: "Universities & research groups",
    body: "Method design, analysis, co-authorship and publication support for scholarly teams.",
  },
  {
    badge: "plan",
    label: "Policy",
    title: "Policy labs & institutions",
    body: "Decision briefs, governance frameworks and audit-ready evidence for public and institutional decision-makers.",
  },
];

export default function Partners() {
  usePageTitle("Partners");

  return (
    <>
      <section className="hero">
        <div className="wrap">
          <p className="eb">P // Partners</p>
          <h1>Trust is negotiated once. Then it is maintained by evidence.</h1>
          <p className="lead">
            Every relationship begins the same way — a shared brief, a named
            accountable lead, and a standard neither side has to police.
          </p>
          <p>
            <Link className="btn p" to="/contact">
              Partner with us
            </Link>
          </p>
        </div>
      </section>

      <section className="sec">
        <div className="wrap">
          <p className="eb">01 // Network fields</p>
          <h2>Where our work meets other disciplines.</h2>
          <p className="intro">
            Network fields shown by discipline; institutional affiliations are
            disclosed project by project.
          </p>
          <div className="field-grid">
            {fields.map(([label, on]) => (
              <span key={label} className={on ? "on" : ""}>
                {label}
              </span>
            ))}
          </div>
        </div>
      </section>

      <section className="sec">
        <div className="wrap">
          <p className="eb">02 // Our partners</p>
          <h2>Institutions we work alongside.</h2>
          <p className="intro">
            We collaborate with research groups, universities, health bodies and
            policy teams. Because client work remains confidential, we describe the
            kinds of partnerships rather than naming affiliations by default.
          </p>
          <div className="cards">
            {partners.map((partner) => (
              <div className="card" key={partner.title}>
                <span className={"badge " + partner.badge}>{partner.label}</span>
                <h3>{partner.title}</h3>
                <p>{partner.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="sec">
        <div className="wrap">
          <div className="portal">
            <div>
              <p className="eb">Institutional Portal</p>
              <h3>Build the evidence together</h3>
              <p>
                For institutions, research groups and subject-matter co-authors.
                Bring a question, a dataset or a mandate; we will scope the
                evidence path with you.
              </p>
            </div>
            <p>
              <Link className="btn gold" to="/contact">
                Start a conversation
              </Link>
            </p>
          </div>
        </div>
      </section>

      <CTA />
    </>
  );
}
