import CTA from "../components/CTA";
import usePageTitle from "../hooks/usePageTitle";

const content = {
  privacy: {
    title: "Privacy",
    lead: "How Desmosome handles personal information shared through enquiries, briefs and research projects.",
    sections: [
      [
        "What we collect",
        "Contact details you submit through a brief or email, project materials you choose to share, and aggregate usage information from this website.",
      ],
      [
        "How we use it",
        "To respond to your enquiry, scope and deliver commissioned work, and maintain the records required for research integrity. We do not sell personal information.",
      ],
      [
        "Confidentiality",
        "Client drafts, datasets and correspondence are held confidentially and shared only with team members who need them to deliver the work.",
      ],
      [
        "Your choices",
        `You can request access, correction or deletion of your personal information by writing to desmo@desmosomeresearch.com.`,
      ],
    ],
  },
  ethics: {
    title: "Research ethics",
    lead: "The standards that govern how we collect, analyse and report evidence.",
    sections: [
      [
        "Consent",
        "Participation in our field research is voluntary. Consent is taken before any interview or questionnaire and can be withdrawn.",
      ],
      [
        "Anonymisation",
        "Responses are anonymised before analysis and shared only in aggregated form unless a participant has explicitly agreed otherwise.",
      ],
      [
        "Academic integrity",
        "We support method, analysis, structure and editing. Authors remain responsible for their work and for following their institution's policy on assistance.",
      ],
      [
        "Reporting",
        "We publish methods and limitations alongside findings, and we do not promise publication or policy outcomes.",
      ],
    ],
  },
  accessibility: {
    title: "Accessibility",
    lead: "Our commitment to making this site and our reports usable by as many people as possible.",
    sections: [
      [
        "Design choices",
        "The site uses high-contrast text, keyboard-reachable navigation and semantic headings. Motion is reduced automatically when your device requests it.",
      ],
      [
        "Documents",
        "Where we control the format, reports are structured with readable type and tagged headings. Older documents may not yet meet every standard.",
      ],
      [
        "Feedback",
        "If something here is difficult to use, tell us at desmo@desmosomeresearch.com and we will address it.",
      ],
    ],
  },
};

export default function Legal({ kind }) {
  const page = content[kind] || content.privacy;
  usePageTitle(page.title);

  return (
    <>
      <section className="hero">
        <div className="wrap">
          <p className="eb">Desmosome / {page.title}</p>
          <h1>{page.title}</h1>
          <p className="lead">{page.lead}</p>
        </div>
      </section>

      <section className="sec">
        <div className="wrap">
          {page.sections.map(([heading, body]) => (
            <div key={heading} className="legal-block">
              <h2>{heading}</h2>
              <p>{body}</p>
            </div>
          ))}
          <p className="note mt-4">
            This page is a plain-language summary, not legal advice. Last updated
            2026.
          </p>
        </div>
      </section>

      <CTA />
    </>
  );
}
