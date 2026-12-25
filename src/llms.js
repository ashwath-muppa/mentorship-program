// ─────────────────────────────────────────────
// THE TEXT VERSION — the website, for language models
//
// The pages are drawn by JavaScript, so a tool that only downloads one gets a
// blank page. Every build also writes these files (see vite.config.js):
//   /llms.txt   what the program is, the key facts, and links to the rest
//   /faq.md     the text of /faq, and the same for every other page
//
// The content comes from src/data, which the pages read too, so a new story or
// FAQ answer reaches both on the next deploy. Only the introductions and page
// descriptions are written here.
//
// Left out on purpose: photos of students, mentor bios, and the Google
// Classroom link, which carries a join code.
//
// Format: https://llmstxt.org
// ─────────────────────────────────────────────

import {
  MISSION, VISION, HEADLINE_NUMBERS, COHORT_STORY, PRESS, SYMPOSIUM_DAY,
  FOUNDER_QUOTES, WAYS_TO_HELP, JOIN_COHORT_TWO, THANKS, RESEARCH_FIELDS,
  GALLERY_CATEGORIES, SYMPOSIUM_PHOTOS, PHOTO_CREDIT,
} from "./data/cohortOne";
import {
  NAV_TABS, FAQ_DATA, PHASES, FOUNDERS, MENTORS, ASHBURN, BRAMBLETON,
  WORKSHOPS, WORKSHOP_GALLERIES, SCHOOLS,
} from "./data/site";

const SITE = "https://nextinresearch.org";

const bullets = (items) => items.map((item) => `- ${item}`).join("\n");
const numbered = (items) => items.map((item, i) => `${i + 1}. ${item}`).join("\n");
const link = (text, url) => `[${text}](${new URL(url, SITE)})`;
const markdownPath = (route) => (route.path === "/" ? "/index.md" : `${route.path}.md`);

const SUMMARY =
  "Next In Research is a free, student-run summer research mentorship program in Northern Virginia. High school students at Thomas Jefferson High School for Science and Technology (TJHSST) mentor middle schoolers through real research projects, from a first question to a finished presentation. In Cohort One (April to August 2026), 29 mentors guided 99 middle schoolers, and 60 of the middle schoolers presented at Virginia Tech on August 22, 2026.";

const headlineNumbers = HEADLINE_NUMBERS.map((n) => `${n.value} ${n.label}`);
const allNumbers = [
  ...headlineNumbers,
  "105 applications",
  `${WORKSHOPS.length} free workshops at two public libraries`,
  "11 student papers reviewed by a Virginia Tech scientist",
  "2 projects submitted to the IEEE MIT Undergraduate Research Technology Conference (URTC)",
];
const directorEmails = FOUNDERS.map((person) => `${person.name}: ${person.email}`);
const stories = PRESS.map((s) => `${link(s.title, s.url)}: ${s.outlet}, ${s.dateLabel}`);

// One entry per page, keyed by its route id in src/data/site.js. `about` is the
// page's line in llms.txt; `body` is its text. A page with no entry is left out.
const PAGES = {
  home: {
    about: "mission, vision, results, press, and what comes next",
    body: [
      SUMMARY,
      `**Mission:** ${MISSION}`,
      `**Vision:** ${VISION}`,
      "## Cohort One by the numbers",
      bullets(headlineNumbers),
      "## What Cohort One did",
      ...COHORT_STORY.flatMap((step) => [
        `### ${step.phase}: ${step.title} (${step.when} 2026)`,
        step.body,
        bullets(step.ledger.map((row) => `${row.label}: ${row.value}`)),
      ]),
      "## In the news",
      bullets(stories),
      "## What comes next",
      "Next comes Cohort Two, in Summer 2027: more students, more schools, the same free model. The founders are also writing up how it works with Virginia Tech's Dr. Jim Egenrieder, so other communities can run it too.",
      "## The founders, as quoted by Virginia Tech News",
      bullets(FOUNDER_QUOTES.map((q) => `${q.name}: “${q.quote}”`)),
      "## With thanks",
      bullets(THANKS.map((t) => `${t.name}: ${t.note}`)),
    ],
  },
  cohort: {
    about: "the first cohort in numbers, and the schools its students came from",
    body: [
      "The first cohort of Next In Research: 99 middle schoolers, 29 TJHSST mentors, nine free workshops in public libraries, and a symposium at Virginia Tech.",
      "## In numbers",
      bullets(allNumbers),
      "Sources: Virginia Tech News (September 11, 2026) and the program's own records.",
      "## Where students came from",
      "Students came from 21 schools across Northern Virginia and beyond, among them:",
      bullets(SCHOOLS),
      "The schools are listed as a fact about attendance. They are not sponsors.",
    ],
  },
  "cohort-symposium": {
    about: "the August 22, 2026 event at Virginia Tech, and the order of the day",
    body: [
      `The ${SYMPOSIUM_DAY.name} was held on ${SYMPOSIUM_DAY.dateLabel}, hosted by the ${SYMPOSIUM_DAY.host} in the ${SYMPOSIUM_DAY.venue}, ${SYMPOSIUM_DAY.address}. Sixty middle schoolers presented their research to more than 250 people.`,
      "## The order of the day",
      numbered(SYMPOSIUM_DAY.order),
      "## Photographs",
      `The web page has ${SYMPOSIUM_PHOTOS.length} photographs, sorted into: ${GALLERY_CATEGORIES.map((c) => c.label).join(", ")}. ${PHOTO_CREDIT}, with additional photos by the Next In Research team. Students are not named.`,
      link("The original flyer (PDF)", SYMPOSIUM_DAY.flyerPdf),
    ],
  },
  "cohort-projects": {
    about: "what students researched, by field",
    body: [
      "Most of Cohort One had never done research before. By August, they were presenting it. This is a sample of their questions, drawn from the symposium posters and program records. It is not the full list, and students are not named.",
      ...RESEARCH_FIELDS.flatMap((f) => [`## ${f.field}`, bullets(f.topics)]),
      "## Results",
      bullets([
        "60 students presented at Virginia Tech",
        "11 papers reviewed by Dr. Andreea Sistrunk, Virginia Tech",
        "2 projects submitted to the IEEE MIT Undergraduate Research Technology Conference (URTC)",
      ]),
    ],
  },
  "cohort-workshops": {
    about: "the nine workshops, with their slides and handouts",
    body: [
      "Nine free workshops ran from June 17 to August 13, 2026. These are the slides and handouts students used. The web page also has a photo album for each session.",
      ...WORKSHOPS.flatMap((w) => {
        const files = WORKSHOP_GALLERIES.find((g) => g.n === w.n) ?? {};
        return [
          `## Workshop ${w.n}: ${w.title}`,
          `${w.date}, 2026, ${w.time}, ${w.loc.name}`,
          bullets([
            files.slides && link("Slides (PDF)", files.slides),
            files.handout && link("Handout (PDF)", files.handout),
          ].filter(Boolean)),
        ];
      }),
    ],
  },
  "cohort-schedule": {
    about: "workshop dates, times, and library addresses",
    body: [
      "Nine free workshops took Cohort One from the fundamentals of research to presenting finished work. Each was held at a Loudoun County public library, in Ashburn or Brambleton.",
      [
        "| No. | Date (2026) | Time | Workshop | Stage | Library |",
        "| --- | --- | --- | --- | --- | --- |",
        ...WORKSHOPS.map((w) =>
          `| ${w.n} | ${w.date} | ${w.time} | ${w.title} | ${w.topic} | ${w.loc.name} |`
        ),
      ].join("\n"),
      bullets([ASHBURN, BRAMBLETON].map((l) => `${l.name}: ${l.address} (${l.room})`)),
      `After the workshops came the ${SYMPOSIUM_DAY.name} on ${SYMPOSIUM_DAY.dateLabel}, hosted by the ${SYMPOSIUM_DAY.host} in Alexandria.`,
    ],
  },
  "cohort-summer": {
    about: "how the program ran, phase by phase",
    body: [
      "Three phases carried Cohort One from first brainstorm to finished research: planning in spring, building through the library workshops, and publishing in August.",
      ...PHASES.flatMap((p) => [
        `## ${p.phase}: ${p.title} (${p.timeline} 2026)`,
        p.description,
        bullets(p.details),
      ]),
      "## August 22, 2026",
      "The summer closed in public: 60 students presented their research at Virginia Tech's Institute for Advanced Computing to more than 250 people. Along the way, 11 student papers were reviewed by a Virginia Tech scientist and two projects were submitted to the IEEE MIT Undergraduate Research Technology Conference.",
    ],
  },
  team: {
    about: `the two program directors and the ${MENTORS.length} mentors, with their fields`,
    body: [
      `Two TJHSST students started Next In Research and direct it. Another ${MENTORS.length} TJHSST students mentored Cohort One. Grades are as of summer 2026.`,
      "## Program directors",
      bullets(FOUNDERS.map((p) => `${p.name}, ${p.role}, ${p.school}. ${p.interest}. ${p.email}`)),
      "## Mentors",
      bullets(MENTORS.map((m) => `${m.name}, ${m.grade}: ${m.focus}`)),
    ],
  },
  news: {
    about: "press coverage, and how to reach the directors for a story",
    body: [
      "Coverage of Next In Research and the Cohort One Symposium & Expo at Virginia Tech.",
      ...PRESS.flatMap((s) => [
        `## ${link(s.title, s.url)}`,
        `${s.outlet}, ${s.dateLabel}`,
        ...(s.quote ? [`> “${s.quote}”${s.quoteBy ? ` (${s.quoteBy})` : ""}`] : []),
      ]),
      "## Press inquiries",
      "For interviews, photographs, and the full Cohort One story, email the program directors:",
      bullets(directorEmails),
    ],
  },
  involved: {
    about: "how to host, sponsor, judge, speak, mentor, or join in 2027",
    body: [
      "Cohort Two is next, in Summer 2027, and still free for every family. Every way to help starts with an email to the program directors.",
      bullets([...WAYS_TO_HELP, JOIN_COHORT_TWO].map((way) => `**${way.title}.** ${way.body}`)),
      "## Email the program directors",
      bullets(directorEmails),
    ],
  },
  faq: {
    about: "cost, who can join, mentors, projects, safety, and how to apply",
    body: FAQ_DATA.flatMap((item) => [`## ${item.q}`, item.a]),
  },
  contact: {
    about: "the program directors' email addresses",
    body: [
      "The program directors read every email, whether it is about press, Cohort Two, or anything else.",
      bullets(directorEmails),
      "Student and parent chat invites are shared personally after you email, never posted publicly, for everyone's safety. An adult is present at every in-person meeting.",
    ],
  },
};

const routes = NAV_TABS.flatMap((tab) => tab.children ?? tab).filter((route) => PAGES[route.id]);

const llmsTxt = [
  "# Next In Research",
  `> ${SUMMARY}`,
  "The website draws its pages with JavaScript, so a tool that only downloads them gets a blank page. The files linked below are plain Markdown copies of those pages, without the photos and mentor bios. For any page, add .md to its address; the home page is /index.md.",
  "### Key facts",
  bullets([
    "Who it is for: middle schoolers in grades 6–8, at any skill level. No experience is needed.",
    "Cost: free for every family.",
    "How it works: students work with a TJHSST mentor in groups of one to three. They pick a research question and develop it over one summer, with weekly mentoring online and free workshops at public libraries.",
    `Next: Cohort Two, Summer 2027. ${JOIN_COHORT_TWO.body}`,
    `Founders and program directors: ${FOUNDERS.map((p) => p.name).join(" and ")}, who started it as TJHSST students.`,
    `Contact: ${FOUNDERS.map((p) => p.email).join(" and ")}`,
  ]),
  "### Cohort One in numbers (April to August 2026)",
  bullets(allNumbers),
  "## Pages",
  bullets(routes.map((r) => `${link(r.label, markdownPath(r))}: ${PAGES[r.id].about}`)),
  "## News coverage",
  bullets(stories),
];

// File name → contents, written to the root of the site by vite.config.js.
export const files = Object.fromEntries([
  ["llms.txt", llmsTxt],
  ...routes.map((route) => [
    markdownPath(route).slice(1),
    [
      `# ${route.title ? `${route.title} · Next In Research` : "Next In Research"}`,
      `Web page: ${new URL(route.path, SITE)}`,
      ...PAGES[route.id].body,
    ],
  ]),
].map(([name, blocks]) => [name, `${blocks.join("\n\n")}\n`]));
