export const palette = [
  ["#BD8407", "#000"],
  ["#8A5F00", "#fff"],
  ["#D9A63A", "#000"],
  ["#F0D58C", "#000"],
  ["#6B4A12", "#fff"],
  ["#3B2F1E", "#fff"],
  ["#BD8407", "#000"],
];

export const serviceIcons = [
  "M2 9l10-5 10 5-10 5-10-5ZM6 11.5V16c0 1.5 3 3 6 3s6-1.5 6-3v-4.5",
  "M4 20V10M10 20V4M16 20v-7M22 20H2",
  "M4 20l1-4L17 4l3 3L8 19l-4 1ZM14 7l3 3",
  "M6 3h9l4 4v14H6V3ZM15 3v4h4M9 14l2 2 4-4",
  "M3 5h18v14H3ZM3 16l5-5 4 4 3-3 6 5",
];

export const S1 = "R2I stage 1: Field research";
export const S2 = "R2I stage 2: Analytical synthesis";

export const services = [
  {
    slug: "svc-academic",
    n: "01",
    variant: "A",
    title: "Academic & Thesis Support",
    stage: S1,
    tag: "From proposal to defense, grounded in method and evidence.",
    includes: [
      "Thesis and dissertation support",
      "Literature and scoping reviews",
      "Empirical research",
      "Proposal papers",
      "Case studies",
      "Academic essays",
    ],
    who: "MSc and PhD candidates facing tight deadlines and committee review.",
    turnaround: "5 to 10 business days",
    note:
      "Integrity standard: we support your work with method, analysis, structure and editing. You remain the author and follow your institution’s policy.",
    steps: [
      [
        "Method and evidence plan",
        "We agree research questions, design and sources with you.",
        "Method choices stay defensible at committee.",
      ],
      [
        "Draft and review",
        "Sections are built, cited and checked against your institution’s rules.",
        "You remain the author and understand every choice.",
      ],
    ],
    receive: [
      "Structured, fully cited sections",
      "Method and analysis notes you can defend",
      "A short revision window",
    ],
    need: [
      "Topic, degree level and supervisor guidance",
      "Institution formatting and referencing rules",
      "Data, drafts or literature you hold",
    ],
  },
  {
    slug: "svc-research",
    n: "02",
    variant: "B",
    title: "Research, Analysis & Modeling",
    stage: "R2I stages 1 and 3: Field research, implementation",
    tag: "Reproducible analysis and decision-grade interpretation.",
    includes: [
      "Empirical and statistical modeling",
      "Policy papers",
      "Report writing",
      "Comparative and data synthesis",
    ],
    who: "Researchers, policy leads and institutions that need evidence that holds up.",
    turnaround: "3 to 7 business days",
    steps: [
      [
        "Data audit",
        "We check data quality, missing values and assumptions before modeling.",
        "Weak data caught early saves weeks later.",
      ],
      [
        "Model and interpret",
        "Reproducible analysis in R or SPSS with annotated code and plain-language findings.",
        "Results survive scrutiny and can be rerun.",
      ],
    ],
    receive: [
      "Report with findings in plain language",
      "Annotated code and a reproducible workflow",
      "Publication-ready tables and figures",
    ],
    need: [
      "The question or decision to support",
      "Your dataset and a data dictionary",
      "Audience, format and deadline",
    ],
  },
  {
    slug: "svc-writing",
    n: "03",
    variant: "C",
    title: "Writing & Professional Documents",
    stage: S2,
    tag: "Voice-matched writing for documents that carry weight.",
    includes: [
      "Statements of purpose",
      "Motivation letters",
      "Professional essays",
      "Speech writing",
      "Ghostwriting and book drafting",
    ],
    who: "Applicants, professionals, executives and authors.",
    turnaround: "3 to 5 business days",
    note:
      "Your story and decisions stay yours. Where a body requires disclosure of assistance, you are responsible for making it.",
    steps: [
      [
        "Voice and audience",
        "We capture your story, voice and the reader you must persuade.",
        "The document sounds like you, not a template.",
      ],
      [
        "Draft and refine",
        "A structured draft, your feedback, then a polished final.",
        "High-stakes documents need iteration, not one pass.",
      ],
    ],
    receive: [
      "A polished final in the required format",
      "Drafts that reflect your voice",
      "Proofread, consistency-checked text",
    ],
    need: [
      "Purpose, audience and word limit",
      "Notes, voice memos or samples",
      "Any prompts or guidelines",
    ],
  },
  {
    slug: "svc-publishing",
    n: "04",
    variant: "A",
    title: "Publishing & Author Management",
    stage: S2,
    tag: "Editorial stewardship from manuscript to publication.",
    includes: [
      "Paper editing and peer review",
      "Journal submissions and tracking",
      "Citation management",
      "Author profiles",
      "Book editing and publication",
    ],
    who: "Scholars, clinicians and authors seeking publication.",
    turnaround: "2 to 5 business days",
    note:
      "We do not promise acceptance. We remove the avoidable reasons for rejection.",
    steps: [
      [
        "Journal fit",
        "We match the manuscript to journals by scope, standards and audience.",
        "A good match avoids preventable desk rejection.",
      ],
      [
        "Edit and submit",
        "Structural editing, citation checks, submission and tracking.",
        "Fewer formatting loops and a clear status.",
      ],
    ],
    receive: [
      "An edited, journal-formatted manuscript",
      "Clean, consistent citations",
      "Submission confirmation and tracking",
    ],
    need: [
      "Your manuscript and target journals",
      "Earlier reviewer comments",
      "Author details and permissions",
    ],
  },
  {
    slug: "svc-visuals",
    n: "05",
    variant: "B",
    title: "Visuals & Illustrations",
    stage: S2,
    tag: "Publication-ready visuals that make complex findings clear.",
    includes: [
      "Graphical abstracts",
      "Data visualization and charts",
      "Scientific illustrations",
      "Posters and presentations",
    ],
    who: "Researchers preparing papers, posters and talks.",
    turnaround: "2 to 4 business days",
    steps: [
      [
        "Concept sketch",
        "We agree the message, audience and format of each visual.",
        "A visual should make one finding unmistakable.",
      ],
      [
        "Design and accuracy check",
        "Graphics are built, then checked against your data and journal specs.",
        "Clear and accurate beats decorative.",
      ],
    ],
    receive: [
      "Final files in the formats you need",
      "Editable source files",
      "Figures checked against your data",
    ],
    need: [
      "Data or figures to illustrate",
      "Journal or event specifications",
      "Size, format and style preferences",
    ],
  },
];

export const commonStart = [
  [
    "First contact",
    "You reach us by brief form or email; a named lead acknowledges it.",
    "One accountable person from the first message.",
  ],
  [
    "Project brief",
    "You share your goal, deadline, data and any institution or journal rules.",
    "A precise brief replaces discovery meetings.",
  ],
  [
    "Scope and quote",
    "We confirm scope and send a fixed quote with a delivery window.",
    "You know cost and timing before work begins.",
  ],
  [
    "Agreement and kickoff",
    "You approve the quote; we agree terms and confirm source materials.",
    "Clear terms protect confidentiality.",
  ],
];

export const commonEnd = [
  "Assure and deliver",
  "Independent review and compliance checks, then delivery with a short revision window.",
  "Nothing leaves without a quality check and a record.",
];

export function findService(slug) {
  return services.find((s) => s.slug === slug);
}
