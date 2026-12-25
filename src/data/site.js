// ─────────────────────────────────────────────
// THE SITE'S CONTENT — pages, FAQ, team, and the workshop record
// Two things read this file: the pages (src/App.jsx) and the plain-text version
// for language models (src/llms.js). Edit here and both change.
// ─────────────────────────────────────────────

export const IMAGE_ROOT = `${import.meta.env.BASE_URL}images/NextInResearch/optimized`;
const WORKSHOP_ROOT = `${import.meta.env.BASE_URL}images/NextInResearch/workshops`;

// The Cohort One archive — one top-level tab, its pages always one click away.
export const COHORT_PAGES = [
  { id: "cohort", path: "/cohort-one", label: "Cohort One", title: "Cohort One, Summer 2026" },
  { id: "cohort-symposium", path: "/cohort-one/symposium", label: "Symposium & Gallery", title: "The Symposium & Expo" },
  { id: "cohort-projects", path: "/cohort-one/projects", label: "Student Projects", title: "Student Projects" },
  { id: "cohort-workshops", path: "/cohort-one/workshops", label: "Workshops", title: "Workshop Albums" },
  { id: "cohort-schedule", path: "/cohort-one/schedule", label: "Schedule (2026)", title: "The 2026 Schedule" },
  { id: "cohort-summer", path: "/cohort-one/summer", label: "The Summer", title: "How the Summer Ran" },
];

// Route table — each tab maps to a real URL path.
// A new page also needs an entry in src/llms.js, or its text version is skipped.
export const NAV_TABS = [
  { id: "home", path: "/", label: "Home" },
  { id: "cohort", path: "/cohort-one", label: "Cohort One", children: COHORT_PAGES },
  { id: "team", path: "/team", label: "Team", title: "The Team" },
  { id: "news", path: "/news", label: "News", title: "In the News" },
  { id: "involved", path: "/getinvolved", label: "Get Involved", title: "Back Cohort Two" },
  { id: "faq", path: "/faq", label: "FAQ", title: "FAQ" },
  { id: "contact", path: "/contact", label: "Contact", title: "Contact" },
];

export const ROUTES = [...NAV_TABS.filter((tab) => !tab.children), ...COHORT_PAGES];

export const FAQ_DATA = [
  {
    q: "Who is this program for?",
    a: "Next In Research is designed for middle school students of all skill levels. Whether you've never written a line of code or already have research experience, we welcome everyone who is curious and motivated to learn.",
  },
  {
    q: "Is the program free?",
    a: "Yes — 100% free. There is no cost whatsoever to participate in Next In Research.",
  },
  {
    q: "When and where does the program take place?",
    a: "Cohort One ran April through August 2026: a kickoff on April 28 at Brambleton Library, nine free workshops at the Ashburn and Brambleton public libraries from June 17 to August 13, weekly one-on-one mentoring online, and a closing symposium at Virginia Tech's Institute for Advanced Computing in Alexandria on August 22.",
  },
  {
    q: "What kind of projects do students work on?",
    a: "Projects are tailored to each student's age and skill level. Beginners might build a website or conduct a plant growth experiment. Intermediate students might build an automated plant-care system or write a meta-analysis paper. Advanced students could train neural networks on medical data or conduct biochar experiments. Mentors help every student find the right fit.",
  },
  {
    q: "Who are the mentors?",
    a: "All mentors are students at Thomas Jefferson High School for Science and Technology (TJHSST). Each has foundational research experience — published papers, science fair placements, internships — and specializes in a different STEM field.",
  },
  {
    q: "How many students per mentor?",
    a: "Mentors work with small groups of 1–3 students, ensuring highly personalized guidance and feedback throughout the summer.",
  },
  {
    q: "Is any prior experience required?",
    a: "None at all! We do not prefer students with more experience. The goal is growth, not prior knowledge. Every student is supported at their own level from day one.",
  },
  {
    q: "How do students and parents communicate with the program?",
    a: "Parents and guardians reach out to the program directors directly by email. Once you've connected with us, we'll personally share access to our private student and parent communication channels — for everyone's safety, those invite links are never posted publicly on this website.",
  },
  {
    q: "What is the Google Classroom for?",
    a: "The Google Classroom has optional enrichment assignments — coding courses, scientific method introductions, brainstorming exercises — for students who want a head-start. Completing them is not required but may give students an advantage when being matched with advanced mentors.",
  },
  {
    q: "What happens at the end of the program?",
    a: "Every student finishes a real research project. In Cohort One, 60 students presented their work at the August 22 Symposium & Expo at Virginia Tech, 11 student papers were reviewed by a Virginia Tech scientist, and two projects were submitted to the IEEE MIT Undergraduate Research Technology Conference. Students are also encouraged to enter competitions and journals for young researchers.",
  },
  {
    q: "Are adults present at all meetings?",
    a: "Yes. An adult is present at every in-person meeting.",
  },
  {
    q: "How do I join the next cohort?",
    a: "Applications for Cohort Two (Summer 2027) open in the spring. Email the program directors — see the Contact page — and we'll let you know the moment they do.",
  },
  {
    q: "How can my school or organization support Cohort Two?",
    a: "Host a workshop or the symposium, sponsor posters and supplies, judge or speak, or connect us with a school district. Email the program directors — every note gets a reply.",
  },
];

export const PHASES = [
  {
    number: "01",
    phase: "Phase 1",
    title: "Planning",
    timeline: "April – June",
    description:
      "Students completed onboarding assignments to build core skills — coding, scientific method, brainstorming — and finalized a summer project tailored to their age and skill level.",
    details: [
      "Orientation #1 at Brambleton Library · April 28th, 5:30–6:30 PM",
      "Orientation sessions in LCPS and Fairfax at the end of May",
      "4 Pillars: Brainstorming, Research, Skills, and Presentation",
      "Optional Google Classroom assignments for early starters",
      "Projects finalized with mentor guidance by the end of June",
    ],
  },
  {
    number: "02",
    phase: "Phase 2",
    title: "Building",
    timeline: "June – July",
    description:
      "Mentors hosted weekly in-person skill-building workshops at Loudoun County libraries. Students also received weekly 1-on-1 Zoom calls for personalized feedback and guidance.",
    details: [
      "Weekly in-person workshops at Ashburn and Brambleton libraries",
      "Weekly 1-on-1 Zoom calls with assigned mentors",
      "Family check-ins and progress updates",
      "Iterative project development with real-time feedback",
      "Mid-summer milestone check-in",
    ],
  },
  {
    number: "03",
    phase: "Phase 3",
    title: "Publishing",
    timeline: "August",
    description:
      "Mentors guide students through preparing their work for public release — competition submissions, blog posts, journal papers, and presentations.",
    details: [
      "Final project polish, revision, and quality review",
      "Younger students: competition prep, blog posts, video creation",
      "Older students: research paper editing and journal submission",
      "Target publications: NHSJS, JEI, IEEE",
      "Program showcase and celebration",
    ],
  },
];

export const FOUNDERS = [
  {
    name: "Dev Srivastava",
    role: "Program Director / Cofounder",
    school: "TJHSST",
    interest: "Electrical Engineering + Computer Science",
    email: "devsrivastava@nextinresearch.org",
    image: `${IMAGE_ROOT}/Mentor_Imgs/Dev_Srivastava.jpg`,
    call: "621.3 SRI",
  },
  {
    name: "Deborah Torrico-Pardo",
    role: "Program Director / Cofounder",
    school: "TJHSST",
    interest: "Neuroscience",
    email: "deborahctp@nextinresearch.org",
    image: `${IMAGE_ROOT}/Mentor_Imgs/Deborah_Torrico_Pardo.jpg`,
    call: "612.8 TOR",
  },
];

const MENTOR_IMG = (file) => `${IMAGE_ROOT}/Mentor_Imgs/${file}`;
const DEFAULT_POS = "50% 25%";

// Mentor roster — bios sourced from the mentor intake form (Summer 2026 cohort).
// Call numbers are Dewey-style shelf marks derived from each mentor's focus.
export const MENTORS = [
  {
    name: "Ashwath Muppa",
    grade: "Rising Senior",
    focus: "Machine Learning & Mathematical Modeling",
    call: "006.31 MUP",
    bio: "Hey everyone, my name is Ashwath Muppa and I'm a Rising Senior at TJ! I'm really passionate about machine learning and mathematical modeling, and in high school, I've worked on research ranging from mobile hand tremor classification to collaborative STEM applications. My favorite subjects are Computer Science and Math, and in my free time, I love playing strategic games, hitting the gym, and playing pickleball with my friends!",
    image: MENTOR_IMG("Ashwath_Muppa.jpg"),
    pos: DEFAULT_POS,
  },
  {
    name: "Gael Sanchez-Zubieta",
    grade: "Rising Senior",
    focus: "Public Health & Neuroscience",
    call: "614 SAN",
    bio: "Hi! My name is Gael Sanchez-Zubieta and I'm a rising senior at TJ! I'm extremely passionate about Public Health (especially policy!), Neuroscience, Biology, & Chemistry. I've done a variety of projects in these fields such as research on the biodegradability of plant-based plastics, written a paper on the role of the hippocampus on amnesia, and am currently beginning a biorisk cost-benefit analysis research project. Some of my favorite subjects are DNA Science and Neurobiology. In my free time I enjoy cooking, baking, and inventing new coffee recipes!",
    image: MENTOR_IMG("Gael_Sanchez_Zubieta.jpg"),
    pos: DEFAULT_POS,
  },
  {
    name: "Ishaan Kar",
    grade: "Rising Senior",
    focus: "Business, Finance & Entrepreneurship",
    call: "332 KAR",
    bio: "Hey everyone, my name is Ishaan Kar and I'm a rising senior at TJ! I'm really passionate about business, entrepreneurship, and finance, and in high school I've worked on projects ranging from market trend analysis to earnings call research. My favorite subjects are math and statistics, and in my free time I like going to the gym, eating, and playing sports!",
    image: MENTOR_IMG("Ishaan_Kar.jpg"),
    pos: DEFAULT_POS,
  },
  {
    name: "Arjun Kode",
    grade: "Rising Senior",
    focus: "Computational Neuroscience & Chemistry",
    call: "612.8 KOD",
    bio: "Hey everyone, my name is Arjun and I'm a student at TJ! I'm really passionate about computational research, especially in neuroscience and chemistry. I've worked on projects ranging from analyzing mouse ultrasonic vocalizations to studying air pollution's effects on the brain. My favorite subjects are AP Chemistry and AP Biology and in my free time I enjoy playing sports with my friends.",
    image: MENTOR_IMG("Arjun_Kode.jpg"),
    pos: DEFAULT_POS,
  },
  {
    name: "Aashka Doshi",
    grade: "Rising Senior",
    focus: "Neuroscience",
    call: "612.82 DOS",
    bio: "Hey everyone, my name is Aashka Doshi, and I am a rising senior at TJHSST! I am really interested in Neuroscience, and plan to major in it in college. I have conducted research in the past concerning water filtration methods and explored different lab skills in doing so. Outside of school, I love to read, get Chipotle, and hang out with my friends!",
    image: MENTOR_IMG("Aashka_Doshi.jpg"),
    pos: "50% 22%",
  },
  {
    name: "Akshaya Lokam",
    grade: "Rising Senior",
    focus: "Psychology & Neuroscience",
    call: "150 LOK",
    bio: "Hi everyone, my name is Akshaya Lokam and I'm a Rising Senior at TJ! I'm passionate about pursuing research and plan on majoring in psychology and neuroscience. I've done projects exploring the different sciences and am currently working on a paper on brain plasticity. My favorite subjects are Neurobiology and Psychology. In my free time I love to dance, hang out with my friends, and draw!",
    image: MENTOR_IMG("Akshaya_Lokam.jpg"),
    pos: DEFAULT_POS,
  },
  {
    name: "Bhargavi Shinde",
    grade: "Rising Senior",
    focus: "Psychology, Neuroscience & Healthcare",
    call: "610 SHI",
    bio: "Hi everyone! My name is Bhargavi Shinde, and I'm a Rising Senior at TJ. I'm passionate about psychology, neuroscience, and healthcare, and over the past few years I've had the opportunity to work on several research-based projects that have fueled my interest in science and medicine. In my free time, I enjoy playing guitar, doing henna, and hanging out with friends and family. I'm looking forward to meeting everyone this summer!",
    image: MENTOR_IMG("Bhargavi_Shinde.jpg"),
    pos: DEFAULT_POS,
  },
  {
    name: "Diana Soltani",
    grade: "Rising Sophomore",
    focus: "Neuroscience & AI in Medicine",
    call: "610.28 SOL",
    bio: "Hi, my name is Diana Soltani and I'm a Rising Sophomore at TJHSST! My favorite extracurriculars range from the Neuroscience Brain Bee, Live-Action Acting, International Congressional Debate, to projects concerning MRI development using AI. A fun fact about me is that I've never used a microwave in my life!",
    image: MENTOR_IMG("Diana_Soltani.jpg"),
    pos: DEFAULT_POS,
  },
  {
    name: "Tanya Chavan",
    grade: "Rising Junior",
    focus: "Engineering & Humanities",
    call: "620 CHA",
    bio: "Hi!! I'm Tanya Chavan, and I'm a rising junior at TJ. I love the humanities; I compete in debate, Mock Trial, and MUN about a wide range of topics ranging from scientific to moral and ethical issues. I also love engineering, specifically CAD, woodwork, and assembly. In my free time, I love to assemble 3D wooden models, hang out with my friends, and listen to music.",
    image: MENTOR_IMG("Tanya_Chavan.jpg"),
    pos: DEFAULT_POS,
  },
  {
    name: "Kalkidan Amare",
    grade: "Rising Junior",
    focus: "Engineering & Chemistry",
    call: "620.1 AMA",
    bio: "Hi all, my name is Kalkidan Amare and I'm a rising junior at TJ! I'm excited to work with students who want to pursue STEM research this summer as a student who is also interested in engineering and chemistry. I have always been curious about how technology works as I have taken many programming classes, I love reading mystery books, and enjoy playing soccer!",
    image: MENTOR_IMG("Kalkidan_Amare.jpg"),
    pos: DEFAULT_POS,
  },
  {
    name: "Emma Zurine",
    grade: "Rising Senior",
    focus: "Engineering & Public Policy",
    call: "628 ZUR",
    bio: "Hi! My name is Emma Zurine and I'm a rising senior at TJ! My main interests include engineering and public policy, especially projects involving robotics, sustainability, and space-related technology. I've had the chance to work on projects ranging from EV battery optimization to flood detection systems, and I'm always excited to explore new fields and ideas. Outside of school, you can usually find me singing or listening to music, trying new restaurants and cafes, playing volleyball, or spending time with friends and family!",
    image: MENTOR_IMG("Emma_Zurine.jpg"),
    pos: DEFAULT_POS,
  },
  {
    name: "Vishnuvardhini Arul Palaniraj",
    grade: "Rising Sophomore",
    focus: "Medical Science, Cancer Research & AI",
    call: "616.99 ARU",
    bio: "Hi everyone, my name is Vishnuvardhini Arul Palaniraj, and I am a rising sophomore at TJ! I have done numerous projects over the years for science fairs and other research, specializing in medical sciences, cancer research and AI. I love to dance, practice MMA, try new food, and read dystopian or sci-fi books in my free time!",
    image: MENTOR_IMG("Vishnuvardhini_Arul_Palaniraj.jpg"),
    pos: DEFAULT_POS,
  },
  {
    name: "Yogan Mahesh",
    grade: "Rising Junior",
    focus: "Biology & Chemistry",
    call: "570 MAH",
    bio: "Hello, my name is Yogan Mahesh, and I am a rising junior at TJHSST. I am interested in Biology and Chemistry, and have done various projects and labs relating to both fields, including gel electrophoresis and fly experimentation. Other than science, I am passionate about music, and I am currently an active member of my school's band program.",
    image: MENTOR_IMG("Yogan_Mahesh.jpg"),
    pos: DEFAULT_POS,
  },
  {
    name: "Tristan Raffo",
    grade: "Rising Senior",
    focus: "Economics & Public Policy",
    call: "330 RAF",
    bio: "Hi! My name is Tristan Raffo, and I'm a rising Senior at TJ! I love Economics and Public Policy, and I've done research which includes work on tax systems as well as on AI behavior in cooperative games. Outside of school, I enjoy cooking (and eating...), playing soccer, learning new things, and collecting perfume!",
    image: MENTOR_IMG("Tristan_Raffo.jpg"),
    pos: DEFAULT_POS,
  },
  {
    name: "Kossara Tabakova",
    grade: "Rising Junior",
    focus: "Medicine, Biology & Mathematics",
    call: "610.1 TAB",
    bio: "Hi! I'm Kossara Tabakova, and I'm a rising junior at TJHSST! My interests lie in the fields of medicine, biology, and mathematics, and I have completed projects in the medical and biological fields by combining the use of computer science and mathematical models and their real-world applications. My favorite subjects are math and biology, and in my free time I love playing the violin and the piano, solving problems, and teaching taekwondo.",
    image: MENTOR_IMG("Kossara_Tabakova.jpg"),
    pos: DEFAULT_POS,
  },
  {
    name: "Mahrukh Kiyani",
    grade: "Rising Senior",
    focus: "Chemistry & DNA Science",
    call: "572.8 KIY",
    bio: "Hi! My name is Kiyani and I'm a Rising Senior. I'm really interested in hands-on laboratory sciences, like Chemistry and DNA Science, and hope to help other people express their interest in them too! In my free time I volunteer at my local hospital, read, watercolor, and go out for forestry walks!",
    image: MENTOR_IMG("Mahrukh_Kiyani.jpg"),
    pos: DEFAULT_POS,
  },
  {
    name: "Rhea Desai",
    grade: "Rising Sophomore",
    focus: "Environmental Science",
    call: "577 DES",
    bio: "Hey, my name is Rhea Desai and I'm a rising sophomore at TJ. In the past, I have done a wide range of projects, such as how nitrate concentrations affect aquatic organisms and scientific papers. I enjoy English and History, and I love to play soccer and hang out with my friends!",
    image: MENTOR_IMG("Rhea_Desai.jpg"),
    pos: DEFAULT_POS,
  },
  {
    name: "Shritha Adapala",
    grade: "Rising Junior",
    focus: "Neuroscience & Biomechanics",
    call: "612.76 ADA",
    bio: "Hi, my name is Shritha Adapala and I'm a rising junior at TJ! I love everything biology related, especially neuroscience and biomechanics. I've done some projects in fields like tissue engineering, skin cancer, and neurodegenerative diseases. I'm also part of the tennis team and in my free time, I love playing the violin, watching movies, and sleeping!",
    image: MENTOR_IMG("Shritha_Adapala.jpg"),
    pos: DEFAULT_POS,
  },
  {
    name: "Juwon Kim",
    grade: "Rising Sophomore",
    focus: "Biomedical Engineering & Biotechnology",
    call: "660.6 KIM",
    bio: "Hi everyone! My name is Juwon Kim and I'm a rising Sophomore at TJ. As a member of TJ's Science Olympiad team, I have had the opportunity to explore so many different areas of science, and now I am planning on specializing in Biomedical Engineering and Biotechnology through independent research. Outside of all of that though, I love making cinematic videos, organizing class-wide events, and playing Roblox and Minecraft!",
    image: MENTOR_IMG("Juwon_Kim.jpg"),
    pos: DEFAULT_POS,
  },
  {
    name: "Fatma Hidara",
    grade: "Rising Junior",
    focus: "Epidemiology & Medicine",
    call: "614.4 HID",
    bio: "Hello! I'm Fatma Hidara, a rising junior at TJ. I love listening to music, watching new TV shows, and traveling. As a fun fact, I have Moroccan heritage, so Morocco is my most frequent destination, and this summer will mark my 14th trip there! I'm passionate about biology, especially epidemiology and medicine, and I look forward to diving even deeper into the fields during my remaining years at TJ.",
    image: MENTOR_IMG("Fatma_Hidara.jpg"),
    pos: DEFAULT_POS,
  },
  {
    name: "Rabiha Junaid",
    grade: "Rising Senior",
    focus: "Social Research (YPAR)",
    call: "300.72 JUN",
    bio: "Hi! My name is Rabiha and I'm about to enter my last year of high school! I love exploring new things, drawing, learning, and reading. Recently I've been doing a YPAR research project and teaching weekend school at my local Mosque. Idealistically I would like to work on a self-improvement journey and learn more about my all-encompassing religion, Islam.",
    image: MENTOR_IMG("Rabiha_Junaid.jpg"),
    pos: DEFAULT_POS,
  },
  {
    name: "Yuthee Thota",
    grade: "Rising Junior",
    focus: "Engineering & CAD",
    call: "620.004 THO",
    bio: "Hi! I'm Yuthee Thota, a rising junior at TJHSST with a passion for engineering and hands-on projects. I've worked on projects ranging from woodworking builds and gearbox design to chassis construction, TSA competitions, and even creating miniature dollhouses. Outside of engineering, I like CAD, gardening, baking, and swimming.",
    image: MENTOR_IMG("Yuthee_Thota.jpg"),
    pos: DEFAULT_POS,
  },
  {
    name: "Avni Khare",
    grade: "Rising Junior",
    focus: "AI & Competitive Programming",
    call: "005.1 KHA",
    bio: "Hi everyone, my name is Avni Khare and I'm a Rising Junior at TJ! I'm really interested in AI development and competitive programming, and I've done competitions since middle school. My favorite subjects are CS and Economics, and I like dancing, playing piano, and doing puzzles in my free time.",
    image: MENTOR_IMG("Avni_Khare.jpg"),
    pos: DEFAULT_POS,
  },
  {
    name: "Ava Liu",
    grade: "Rising Senior",
    focus: "Bioinformatics & Neuroscience",
    call: "570.285 LIU",
    bio: "Hi, I'm Ava and I'm a rising senior at TJ. I love anything biology, especially bioinformatics and neuroscience, and I've done research projects on neurodegenerative diseases using computer science and data analysis techniques. My favorite subject is Biology (obviously) and in my free time I love baking, reading, and going out with friends!",
    image: MENTOR_IMG("Ava_Liu.jpg"),
    pos: DEFAULT_POS,
  },
  {
    name: "Kedar Kalluri",
    grade: "Rising Junior",
    focus: "Aerospace & Mechanical Engineering",
    call: "629.1 KAL",
    bio: "Hello! My name is Kedar Kalluri and I am a rising Junior in TJ. I am mainly interested in aerospace, electrical, and mechanical engineering. I like biking, playing the guitar, and drawing.",
    image: MENTOR_IMG("Kedar_Kalluri.jpg"),
    pos: DEFAULT_POS,
  },
  {
    name: "Armaan Bajwa",
    grade: "Rising Sophomore",
    focus: "Chemistry & Engineering",
    call: "540 BAJ",
    bio: "Hey everyone, my name is Armaan Bajwa and I'm a rising sophomore at TJ! I'm really interested in chemistry and engineering, and I love getting hands-on with projects whether it's building something with my friends or crafting. In my free time I play basketball, hang out with my friends, and make things.",
    image: MENTOR_IMG("Armaan_Bajwa.jpg"),
    pos: DEFAULT_POS,
  },
  {
    name: "Bhavesh Adivi",
    grade: "Rising Junior",
    focus: "Oncology & Omics Data / AI",
    call: "616.994 ADI",
    bio: "Hey, I'm Bhavesh Adivi, a rising junior at TJ and I'm really interested in oncology, tumor dynamics, and omics data analysis. I've done projects related to artificial intelligence, computer vision, and predictive modeling for cancer, as well as cognitive impairment tracking. In my free time, I love to code, play chess, and build something new!",
    image: MENTOR_IMG("Bhavesh_Adivi.jpg"),
    pos: DEFAULT_POS,
  },
  {
    name: "Kate Russell",
    grade: "Rising Junior",
    focus: "Biochemistry",
    call: "572 RUS",
    bio: "Kate Russell is a rising junior at TJ who is interested in biochemistry. In her free time, she enjoys reading, creative writing, and taking walks outside!",
    image: MENTOR_IMG("Kate_Russell.jpg"),
    pos: DEFAULT_POS,
  },
  {
    name: "Prisha Hasija",
    grade: "Rising Sophomore",
    focus: "Engineering & Astronomy",
    call: "520 HAS",
    bio: "Hi! I'm Prisha Hasija, a rising sophomore at TJ. I'm especially interested in engineering, astronomy, and exploring how they can be applied to solve real-world problems. Through robotics and astronomy clubs here at TJ, I've had the opportunity to explore these passions, and I'm always excited to learn something new! Outside of academics, I enjoy reading, baking, and crocheting.",
    image: MENTOR_IMG("Prisha_Hasija.jpg"),
    pos: DEFAULT_POS,
  },
];

// ── Summer 2026 workshop record ──
export const ASHBURN = {
  name: "Ashburn Library",
  room: "Meeting Rooms A + B + C",
  address: "43316 Hay Road, Ashburn, VA 20147",
};
export const BRAMBLETON = {
  name: "Brambleton Library",
  room: "Meeting Room A",
  address: "22850 Brambleton Plaza, Brambleton, VA 20148",
};

export const WORKSHOPS = [
  { n: 1, iso: "2026-06-17", date: "Wednesday, June 17", time: "5:00 – 6:00 PM", title: "The Research Process", topic: "Foundations", loc: ASHBURN },
  { n: 2, iso: "2026-06-26", date: "Friday, June 26", time: "4:00 – 5:00 PM", title: "Refining Research Questions + Deliverable Introduction", topic: "Foundations", loc: ASHBURN },
  { n: 3, iso: "2026-07-01", date: "Wednesday, July 1", time: "4:30 – 5:30 PM", title: "Hypothesis Building + Materials and Methods Outlining", topic: "Skills", loc: BRAMBLETON },
  { n: 4, iso: "2026-07-09", date: "Thursday, July 9", time: "4:00 – 5:00 PM", title: "Data Analysis, Statistical Tests, and Applied Computer Science", topic: "Skills", loc: ASHBURN },
  { n: 5, iso: "2026-07-16", date: "Thursday, July 16", time: "4:00 – 5:00 PM", title: "Scientific Writing Part 1: Overview & Responsible AI Usage", topic: "Skills", loc: ASHBURN },
  { n: 6, iso: "2026-07-23", date: "Thursday, July 23", time: "4:00 – 5:00 PM", title: "Scientific Writing Part 2: Reading, Interpreting, and Summarizing Data", topic: "Skills", loc: ASHBURN },
  { n: 7, iso: "2026-07-30", date: "Thursday, July 30", time: "4:00 – 5:00 PM", title: "Mental Health & Time Management", topic: "Skills", loc: BRAMBLETON },
  { n: 8, iso: "2026-08-06", date: "Thursday, August 6", time: "5:00 – 6:00 PM", title: "Finalizing Student Posters / Projects", topic: "Publishing", loc: ASHBURN },
  { n: 9, iso: "2026-08-13", date: "Thursday, August 13", time: "5:00 – 6:00 PM", title: "Practicing Presentation", topic: "Publishing", loc: BRAMBLETON },
];

export const WORKSHOP_GALLERIES = [
  {
    n: 1,
    photos: [
      `${WORKSHOP_ROOT}/workshop-1/photos/Thumbnail_img.jpg`,
      `${WORKSHOP_ROOT}/workshop-1/brochures/brochure1.jpg`,
      `${WORKSHOP_ROOT}/workshop-1/brochures/brochure2.jpg`,
      "IMG_0284.jpg", "IMG_0285.jpg", "IMG_0288.jpg", "IMG_0290.jpg", "IMG_0292.jpg",
      "IMG_0295.jpg", "IMG_0296.jpg", "IMG_0297.jpg", "IMG_0298.jpg", "IMG_6991.jpg",
      "IMG_6992.jpg", "IMG_6993.jpg", "IMG_6994.jpg", "IMG_6995.jpg",
    ].map((file) =>
      file.startsWith(WORKSHOP_ROOT) ? file : `${WORKSHOP_ROOT}/workshop-1/photos/${file}`
    ),
    slides: `${WORKSHOP_ROOT}/workshop-1/slides/the-research-process.pdf`,
  },
  {
    n: 2,
    photos: [
      "First.jpg", "Second.jpg", "IMG_0473.jpg", "IMG_0474.jpg", "IMG_0475.jpg",
      "IMG_0477.jpg", "IMG_0479.jpg", "IMG_0480.jpg", "IMG_0557.jpg", "IMG_0564.jpg",
      "IMG_0565.jpg", "IMG_0571.jpg", "IMG_0572.jpg", "IMG_0573.jpg", "IMG_0574.jpg",
      "IMG_0576.jpg", "IMG_0578.jpg",
    ].map((file) => `${WORKSHOP_ROOT}/workshop-2/photos/${file}`),
    slides: `${WORKSHOP_ROOT}/workshop-2/slides/slideshow-2.pdf`,
    handout: `${WORKSHOP_ROOT}/workshop-2/handouts/second.pdf`,
  },
  {
    n: 3,
    photos: [
      "Thumbnail.jpg", "Second.jpg", "IMG_0506.jpg", "IMG_0507.jpg", "IMG_0509.jpg",
      "IMG_0512.jpg", "IMG_0624.jpg", "IMG_0625.jpg", "IMG_0626.jpg", "IMG_0628.jpg",
      "IMG_0631.jpg", "IMG_0633.jpg", "IMG_0634.jpg", "IMG_0635.jpg", "IMG_0639.jpg",
      "IMG_0642.jpg", "IMG_0644.jpg", "IMG_0645.jpg", "IMG_0646.jpg", "IMG_0647.jpg",
      "IMG_0649.jpg",
    ].map((file) => `${WORKSHOP_ROOT}/workshop-3/photos/${file}`),
    slides: `${WORKSHOP_ROOT}/workshop-3/slides/workshop-3.pdf`,
  },
  {
    n: 4,
    photos: [
      "First.jpg", "Second.jpg", "Third.jpg", "Fourth.jpg", "Photo_01.jpg",
      "Photo_02.jpg", "Photo_03.jpg", "Photo_04.jpg", "Photo_05.jpg", "Photo_06.jpg",
      "Photo_07.jpg", "Photo_08.jpg", "Photo_09.jpg", "Photo_10.jpg",
    ].map((file) => `${WORKSHOP_ROOT}/workshop-4/photos/${file}`),
    slides: `${WORKSHOP_ROOT}/workshop-4/slides/slideshow.pdf`,
    handout: `${WORKSHOP_ROOT}/workshop-4/handouts/second.pdf`,
  },
  {
    n: 5,
    photos: [
      "First.jpg", "Second.jpg", "IMG_0850.jpg", "IMG_0853.jpg", "IMG_0854.jpg",
      "IMG_0855.jpg", "IMG_0856.jpg", "IMG_0858.jpg", "Photo_01.jpg", "Photo_02.jpg",
      "Photo_03.jpg", "Photo_04.jpg", "Photo_05.jpg", "Photo_06.jpg", "Photo_07.jpg",
    ].map((file) => `${WORKSHOP_ROOT}/workshop-5/photos/${file}`),
    slides: `${WORKSHOP_ROOT}/workshop-5/slides/slideshow-w5.pdf`,
    handout: `${WORKSHOP_ROOT}/workshop-5/handouts/second.pdf`,
  },
  {
    n: 6,
    photos: [
      "IMG_0807.jpg", "IMG_0804.jpg", "IMG_0805.jpg", "IMG_0810.jpg", "IMG_0812.jpg",
      "IMG_0813.jpg", "IMG_0815.jpg", "IMG_0817.jpg", "IMG_0820.jpg",
    ].map((file) => `${WORKSHOP_ROOT}/workshop-6/photos/${file}`),
    slides: `${WORKSHOP_ROOT}/workshop-6/slides/workshop-6-scientific-writing-part-2.pdf`,
  },
  {
    n: 7,
    photos: [
      "IMG_0831.jpg", "IMG_1037.jpg", "IMG_1038.jpg", "IMG_1041.jpg", "IMG_7646.jpg",
      "IMG_0839.jpg", "IMG_0841.jpg", "IMG_1046.jpg", "IMG_1047.jpg", "IMG_0845.jpg",
      "IMG_7656.jpg", "IMG_1052.jpg",
    ].map((file) => `${WORKSHOP_ROOT}/workshop-7/photos/${file}`),
    slides: `${WORKSHOP_ROOT}/workshop-7/slides/workshop-7-mental-health-time-management.pdf`,
  },
  {
    n: 8,
    photos: [
      "IMG_2258.jpg", "IMG_2228.jpg", "IMG_2232.jpg", "IMG_2233.jpg", "IMG_2254.jpg",
      "IMG_2256.jpg", "IMG_2262.jpg", "IMG_2266.jpg",
    ].map((file) => `${WORKSHOP_ROOT}/workshop-8/photos/${file}`),
    slides: `${WORKSHOP_ROOT}/workshop-8/slides/workshop-8-finalizing-projects-posters.pdf`,
  },
  {
    n: 9,
    photos: [
      "IMG_9013.jpg", "IMG_9024.jpg", "IMG_7835.jpg", "IMG_7836.jpg", "IMG_7839.jpg",
      "IMG_7841.jpg", "IMG_7843.jpg",
    ].map((file) => `${WORKSHOP_ROOT}/workshop-9/photos/${file}`),
    slides: `${WORKSHOP_ROOT}/workshop-9/slides/workshop-9-presentation-prep.pdf`,
  },
];

// School roster — where students and mentors go to school. Attendance facts, not sponsorships.
export const SCHOOLS = [
  "Katherine Johnson Middle School",
  "Trailside Middle School",
  "Willard Middle School",
  "BASIS Independent School",
  "Stone Hill Middle School",
  "Watson Mountain Middle School",
  "Gum Spring Middle School",
  "Lakeside Middle School",
  "Eagle Ridge Middle School",
  "Rocky Run Middle School",
  "Brambleton Middle School",
  "Farmwell Station Middle School",
  "Belmont Ridge Middle School",
  "Woodrow Wilson Middle School",
  "Rachel Carson Middle School",
  "Seneca Ridge Middle School",
];
