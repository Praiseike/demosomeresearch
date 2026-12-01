import CTA from "../components/CTA";
import usePageTitle from "../hooks/usePageTitle";

const stages = [
  ["01", "Frame", "Define the decision, claim boundary, audience and evidence threshold."],
  ["02", "Interrogate", "Search, model, test, triangulate and document every material choice."],
  ["03", "Construct", "Translate the evidence into a coherent artifact without flattening nuance."],
  ["04", "Assure", "Independent review, compliance checks, source audit and controlled release."],
];

const previews = [
  ["R / Model", "01", "Biostatistical model", "Reproducible analysis · Annotated code"],
  ["Synthesis", "02", "Scoping review matrix", "Evidence mapping · PRISMA aligned"],
  ["Operations", "03", "High-impact SOP", "Controlled document · Audit ready"],
  ["Policy", "04", "Executive policy brief", "Decision design · 12 pages"],
];

const reports = [
  [
    "Built environment / 2026",
    "From Compliance to Confidence",
    "A policy framework for evidence-led building safety governance after Grenfell.",
  ],
  [
    "Climate health / 2026",
    "The WUI Is a Health System",
    "Reframing wildfire adaptation through infrastructure, population health and spatial equity.",
  ],
  [
    "Research practice / 2025",
    "The Accountable Manuscript",
    "A field guide to audit-ready evidence synthesis and publication workflows.",
  ],
];

export default function Repository() {
  usePageTitle("Repository & Reports");

  return (
    <>
      <section className="hero">
        <div className="wrap">
          <p className="eb">R1 // The Rigor Protocol</p>
          <h1>A certified path from question to authority.</h1>
          <p className="lead">
            Four controlled stages sit behind every deliverable. Each one leaves a
            record that can be inspected, rerun and defended.
          </p>
        </div>
      </section>

      <section className="sec">
        <div className="wrap">
          <p className="eb">01 // The protocol</p>
          <div className="protocol">
            {stages.map(([num, title, body]) => (
              <div className="step" key={num}>
                <span className="num">{num}</span>
                <b>{title}</b>
                <p>{body}</p>
              </div>
            ))}
          </div>
          <p className="note mt-4">
            Every assumption is interrogated before it reaches an audience — this is
            what “Interrogate” looks like in practice.
          </p>
        </div>
      </section>

      <section className="sec">
        <div className="wrap">
          <p className="eb">R2 // Work repository</p>
          <h2>Inside the work.</h2>
          <p className="intro">
            Preview the systems behind the final deliverable. Representative
            structures shown; client work remains confidential.
          </p>
          <div className="repo-grid four">
            {previews.map(([tag, idx, title, sub]) => (
              <div className="repo-card" key={idx}>
                <span className="tag">{tag}</span>
                <span className="idx">{idx}</span>
                <h3>{title}</h3>
                <p className="sub">{sub}</p>
                <a className="lk" href="#top">
                  Open preview
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="sec">
        <div className="wrap">
          <p className="eb">R3 // Open reports</p>
          <h2>White papers and policy briefs, open for preview.</h2>
          <p className="intro">
            Every report is retained; nothing is published without a controlled
            record behind it.
          </p>
          <ul className="report-list">
            {reports.map(([tag, title, body]) => (
              <li key={title}>
                <span className="tag">{tag}</span>
                <div>
                  <h3>{title}</h3>
                  <p>{body}</p>
                </div>
                <a className="lk" href="#top">
                  Preview report
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <CTA />
    </>
  );
}
