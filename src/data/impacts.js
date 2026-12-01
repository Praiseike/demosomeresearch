export const safety =
  "Participation is voluntary. Consent is taken before any interview or questionnaire, responses are anonymised before analysis, and data are shared only in aggregated form.";

export const years = ["2026", "2027", "2028", "2029", "2030"];

export const impactPalette = [
  ["#BD8407", "#000"],
  ["#8A5F00", "#fff"],
  ["#6B4A12", "#fff"],
];

export const projectIcons = [
  "M12 21v-8M12 13c0-4-3-6-7-6 0 4 3 6 7 6ZM12 13c0-3 2-5 6-5 0 3-2 5-6 5Z",
  "M5 19c0-8 5-14 14-14 0 9-5 14-14 14ZM5 19l8-8",
  "M2 9l10-5 10 5-10 5-10-5ZM6 11.5V16c0 1.5 3 3 6 3s6-1.5 6-3v-4.5",
];

export const sdgIcons = {
  2: "M12 21V9M12 9c-3 0-4-2-4-4 3 0 4 2 4 4ZM12 9c3 0 4-2 4-4-3 0-4 2-4 4ZM12 14c-3 0-4-2-4-4M12 14c3 0 4-2 4-4",
  3: "M12 20s-8-5-8-11a4.5 4.5 0 0 1 8-2.5A4.5 4.5 0 0 1 20 9c0 6-8 11-8 11Z",
  13: "M10 14V5a2 2 0 1 1 4 0v9a4 4 0 1 1-4 0Z",
  15: "M12 21v-5M12 16c-4 0-6-3-6-6 0-4 3-7 6-7s6 3 6 7c0 3-2 6-6 6Z",
  4: "M4 5h6a2 2 0 0 1 2 2v13a2 2 0 0 0-2-2H4V5ZM20 5h-6a2 2 0 0 0-2 2v13a2 2 0 0 1 2-2h6V5Z",
  8: "M3 8h18v12H3V8ZM9 8V5h6v3M3 14h18",
};

export const impacts = [
  {
    slug: "abuja-food-systems",
    title: "Abuja food systems pilot",
    status: "In progress",
    statusClass: "prog",
    sdg: [
      ["2", "Zero hunger"],
      ["3", "Good health and well-being"],
    ],
    tag: "Safer food that lasts longer and reaches market, designed with smallholder farmers in Toge, Lugbe.",
    about:
      "Smallholder farmers in and around Abuja can lose food after harvest and sell into markets where chemical residues are a concern. Evidence from the farmers themselves is thin. This pilot begins by listening, then builds the data and the practical tools to respond.",
    mission:
      "To give smallholder farmers, and the markets they supply, the evidence and tools to lose less food and keep it safe.",
    objectives: [
      "Document, with farmers, where food is lost and where chemicals enter the chain.",
      "Publish a free, plain-language baseline dataset and risk map.",
      "Co-design and test practical solutions with farmer cooperatives.",
      "Build safer markets through testing and community food banks, then replicate in other FCT communities.",
    ],
    steps: [
      [
        "Listen first",
        "From November 2026",
        "In progress",
        "Face-to-face consultations and a baseline survey with smallholder farmers in Toge, Lugbe, so women and men both speak for themselves.",
        "Community meetings, individual interviews, a structured questionnaire and consent procedures.",
        "Baseline data and community priorities.",
      ],
      [
        "Open baseline report",
        "2027",
        "Planned",
        "A free, plain-language dataset and risk map showing where food is lost and where chemicals enter, with printed guides for farmers and market unions.",
        "Data cleaning and analysis, mapping, drafting, design and printing.",
        "Open report, risk map and printed guides.",
      ],
      [
        "Co-designed pilots",
        "2027 to 2030, as funding allows",
        "Planned",
        "Pay-as-you-go tractor access, solar cold storage and SMS ordering, designed with the farmer cooperatives.",
        "Co-design workshops, partner selection, small trials and measurement.",
        "Tested pilot models and results.",
      ],
      [
        "Safer markets and scale-up",
        "2028 to 2030",
        "Planned",
        "Rapid chemical testing at urban market entry points and community food banks, then replication in other FCT communities.",
        "Testing protocols with a regulator, food bank set-up and replication planning.",
        "Market testing model and replication plan.",
      ],
    ],
    matrix: {
      heading: "Where the work happens",
      note: "The first row lists hypotheses the baseline will test. They are not findings.",
      labels: ["What we will test", "Planned response"],
      cols: [
        ["Farm", "Timely land preparation and harvest", "Pay-as-you-go tractor access"],
        ["Storage", "Post-harvest loss without cooling", "Solar cold storage"],
        ["Ordering", "Produce that goes unsold or spoils", "SMS ordering with cooperatives"],
        ["Market", "Chemical residues entering urban markets", "Rapid testing at entry points"],
        ["Household", "Access to safe food", "Food banks and printed guides"],
      ],
    },
    results: [
      "Community consent, field team, local partners",
      "Consultations, survey, co-design",
      "Open baseline report, risk map, guides",
      "Less food lost and safer produce at market, to be measured",
      "More resilient smallholder livelihoods and food systems in the FCT",
    ],
    gantt: [
      ["1 Listen first", 0, 1, "a"],
      ["2 Open baseline report", 1, 1, "p"],
      ["3 Co-designed pilots", 1, 4, "p"],
      ["4 Safer markets and scale-up", 2, 4, "p"],
    ],
    next: [
      [
        "December 2026",
        "Clean and analyse the consultation data, write up community priorities, and draft the project concept and budget.",
      ],
      [
        "January 2027",
        "Finalise the baseline survey design and sampling; open funding and partnership conversations.",
      ],
      [
        "February 2027",
        "Prepare baseline fieldwork logistics and publish the first consultation-phase indicators.",
      ],
    ],
    deliverables: [
      ["Open baseline dataset (anonymised, aggregated)", "Researchers, funders, cooperatives", "2027"],
      ["Risk map of food loss and chemical entry points", "Farmers, market unions, regulators", "2027"],
      ["Printed plain-language guides", "Farmers and market unions", "2027"],
      ["Policy brief and manuscript", "Policymakers, scholars", "2027"],
      ["Pilots: tractor access, solar cold storage, SMS ordering", "Cooperative members", "2027 to 2030, as funded"],
      ["Market testing and community food banks", "Urban consumers, vulnerable households", "2028 to 2030"],
    ],
    indicators: [
      "Communities engaged",
      "Households surveyed, by gender",
      "Interviews completed",
      "Guides distributed",
      "Pilots co-designed and launched",
      "Market samples tested",
    ],
    partners:
      "Farmer cooperatives, market unions, tractor and cold-storage operators, the national food regulator, and universities.",
    safeguards: safety,
  },
  {
    slug: "climate-biodiversity",
    title: "Abuja climate and biodiversity resilience",
    status: "In design",
    statusClass: "",
    sdg: [
      ["13", "Climate action"],
      ["15", "Life on land"],
    ],
    tag: "Nature-based ways for smallholder farmers to adapt to a changing climate.",
    about:
      "Changing rainfall and heat affect what farmers can grow and lose. Healthy soil, water, trees and pollinators can buffer those shocks. This project asks which ecosystem-based adaptation measures farmers will actually adopt, and what policy would help them scale.",
    mission:
      "To make ecosystem-based adaptation practical, evidence-led and farmer-chosen.",
    objectives: [
      "Identify the main climate impacts farmers face.",
      "Map the condition of the ecosystems their farms depend on.",
      "Co-select and trial low-cost adaptation measures.",
      "Turn findings into a policy brief linked to national climate planning.",
    ],
    steps: [
      [
        "Scope and listen",
        "Q1 2027",
        "In design",
        "Add a climate and land-use module to community consultations and review rainfall and temperature records.",
        "Questionnaire module, desk review, partner mapping.",
        "Scoped questions and partner shortlist.",
      ],
      [
        "Baseline and mapping",
        "2027",
        "Planned",
        "Household climate-risk survey and participatory mapping, with an ecologist for biodiversity sampling.",
        "Survey, farmer mapping sessions, field sampling.",
        "Climate risk assessment and ecosystem map.",
      ],
      [
        "Adaptation trials",
        "2027 to 2029, as funding allows",
        "Planned",
        "Farmers choose measures to test, such as field-margin trees, soil cover, rainwater harvesting or pollinator borders.",
        "Co-design, small trials, measurement.",
        "Trial results.",
      ],
      [
        "Evidence to policy",
        "2028 to 2030",
        "Planned",
        "A policy brief for FCT and national bodies, a manuscript, and replication in other communities.",
        "Policy engagement, writing, replication planning.",
        "Policy brief and manuscript.",
      ],
    ],
    matrix: {
      heading: "How climate risk reaches the farm",
      note: "Questions the project will answer, not findings.",
      labels: ["What we will study", "Planned response"],
      cols: [
        ["Climate hazard", "Rainfall and heat changes farmers report", "Household risk survey"],
        ["Ecosystem", "Soil, water, tree cover, pollinators", "Participatory mapping, ecologist"],
        ["Livelihood", "Yield and income losses", "Farmer-led priorities"],
        ["Adaptation", "Which measures farmers will adopt", "Co-designed trials"],
        ["Policy", "Fit with national climate planning", "Evidence brief"],
      ],
    },
    results: [
      "Farmer participation, ecologist, climate data",
      "Surveys, mapping, trials",
      "Risk assessment, ecosystem map, trial results",
      "Farmers adopt measures that cut climate losses, to be measured",
      "Climate-resilient farming communities and stronger policy evidence",
    ],
    gantt: [
      ["1 Scope and listen", 1, 1, "d"],
      ["2 Baseline and mapping", 1, 1, "p"],
      ["3 Adaptation trials", 1, 3, "p"],
      ["4 Evidence to policy", 2, 4, "p"],
    ],
    next: [
      ["December 2026", "Define the climate impacts to study and review rainfall and temperature data."],
      ["January 2027", "Draft a theory of change and indicators."],
      ["February 2027", "Identify the university, meteorological and FCT partners to approach."],
    ],
    deliverables: [
      ["Climate risk assessment", "Farmers, planners", "2027"],
      ["Ecosystem condition map", "Farmers, researchers", "2027"],
      ["Shortlist of adaptation measures chosen with farmers", "Cooperatives", "2027"],
      ["Trial results", "Farmers, funders", "2027 to 2029, as funded"],
      ["Policy brief and manuscript", "Policymakers, scholars", "2028"],
    ],
    indicators: [
      "Farmers consulted, by gender",
      "Climate impacts documented",
      "Ecosystem sites mapped",
      "Measures trialled",
      "Policy briefs shared",
    ],
    partners:
      "A university ecology department, the meteorological agency, FCT agriculture and environment bodies, and farmer cooperatives.",
    safeguards: safety,
  },
  {
    slug: "youth-fellowship",
    title: "Youth research and learning fellowship",
    status: "Planned",
    statusClass: "plan",
    sdg: [
      ["4", "Quality education"],
      ["8", "Decent work and economic growth"],
    ],
    tag: "Paid research training for young Nigerians, and plain-language learning for farming communities.",
    about:
      "Good field research needs trained local people. This fellowship trains university students and recent graduates as paid community researchers on Desmosome projects, and takes plain-language food safety and climate learning back to farmers and market unions.",
    mission:
      "To build local research capacity and share knowledge with the communities it comes from.",
    objectives: [
      "Train a cohort of young people in field research methods and data ethics.",
      "Give them paid, supervised fieldwork on live projects.",
      "Deliver community learning sessions and printed guides.",
      "Publish an open training toolkit others can reuse.",
    ],
    steps: [
      [
        "Design",
        "2027",
        "Planned",
        "Curriculum, selection criteria, pay rates, safeguarding and a university partner.",
        "Curriculum drafting, partner talks, ethics review.",
        "Approved programme design.",
      ],
      [
        "First cohort",
        "2027 to 2028",
        "Planned",
        "Training followed by paid fieldwork, supervised by Desmosome biostatisticians.",
        "Recruitment, training, supervised data collection.",
        "Trained fellows and field data.",
      ],
      [
        "Community learning",
        "2028",
        "Planned",
        "Sessions with cooperatives and market unions, and a school pilot where approved.",
        "Session delivery, guide printing, school approvals.",
        "Learning sessions and guides.",
      ],
      [
        "Open toolkit and scale",
        "2028 to 2030",
        "Planned",
        "Publish the toolkit, run a second cohort, and extend to other universities and communities.",
        "Toolkit writing, second recruitment, partner expansion.",
        "Open toolkit and second cohort.",
      ],
    ],
    matrix: {
      heading: "The fellowship pathway",
      note: "Planned design, subject to partners and funding.",
      labels: ["What happens", "What fellows gain"],
      cols: [
        ["Recruit", "Open call to students and graduates", "A fair route in"],
        ["Train", "Methods, consent, data ethics, analysis", "Core research skills"],
        ["Practise", "Paid, supervised fieldwork", "Experience and income"],
        ["Share", "Community sessions and guides", "Teaching experience"],
        ["Publish", "Acknowledgement in outputs", "A research record"],
      ],
    },
    results: [
      "Curriculum, supervisors, university partner",
      "Training, fieldwork, community sessions",
      "Trained fellows, open toolkit, guides",
      "Fellows in research or related work; communities better informed",
      "A stronger local research and data workforce",
    ],
    gantt: [
      ["1 Design", 1, 1, "p"],
      ["2 First cohort", 1, 2, "p"],
      ["3 Community learning", 2, 2, "p"],
      ["4 Open toolkit and scale", 2, 4, "p"],
    ],
    next: [
      [
        "Q1 2027",
        "Not yet started. Early work is limited to a curriculum outline and identifying a university partner once Project 1 baseline design is settled.",
      ],
    ],
    deliverables: [
      ["Trained cohort of paid youth researchers", "Fellows", "2027 to 2028"],
      ["Open training toolkit", "Universities, NGOs", "2028 to 2030"],
      ["Community learning sessions and printed guides", "Farmers, market unions", "2028"],
      ["School pilot, where approved", "Students, teachers", "2028"],
    ],
    indicators: [
      "Fellows recruited, by gender",
      "Fellows completing training",
      "Field hours supervised",
      "Community sessions held",
      "Toolkit downloads",
    ],
    partners:
      "Universities, youth organisations, farmer cooperatives and, with approvals, schools.",
    safeguards:
      safety +
      " Any work with minors needs school approval and parental consent.",
  },
];

export function findImpact(slug) {
  return impacts.find((p) => p.slug === slug);
}

export function resultStages(results) {
  return ["Inputs", "Activities", "Outputs", "Outcomes", "Impact"].map(
    (heading, i) => ({ heading, body: results[i] })
  );
}
