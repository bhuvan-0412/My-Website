// ─────────────────────────────────────────────────────────────
//  All of the website's content lives in this one file.
// ─────────────────────────────────────────────────────────────

/** Where the site lives, for search engines and link previews. */
export const SITE_URL = "https://bhuvan-thota.vercel.app";

export const site = {
  name: "Bhuvan Thota",
  initials: "BT",
  headline: "I find out what people actually need, decide what's worth building, and then ship it.",
  openTo: ["Product management", "AI engineering", "Software development"],
  location: "Goa · Hyderabad, India",
  email: "thotabhuvan@gmail.com",
  resumeUrl: "/resume.pdf",
  socials: [
    { label: "GitHub", handle: "bhuvan-0412", url: "https://github.com/bhuvan-0412" },
    { label: "LinkedIn", handle: "bhuvan-thota", url: "https://www.linkedin.com/in/bhuvan-thota" },
    { label: "Instagram", handle: "@its.bhuvan.builds", url: "https://www.instagram.com/its.bhuvan.builds/" },
  ],
};

export const about = {
  paragraphs: [
    "I'm a dual-degree student at BITS Pilani, K K Birla Goa Campus: Electronics & Instrumentation alongside an M.Sc. in Mathematics.",
    "I spend most of my time building AI products end to end, from multi-agent pipelines and retrieval chatbots to the web apps around them. This summer I led a team at Swecha Telangana that shipped 5 AI prototypes in 2 months.",
    "I'm just as interested in why a product should exist as in how it works. I built ProdPath, a free PM course for students, and I'm learning product management in public, one day at a time, on Instagram.",
  ],
  ratings: [
    { key: "Degree", value: "B.E. Electronics & Instrumentation + M.Sc. Mathematics" },
    { key: "Campus", value: "BITS Pilani, K K Birla Goa" },
    { key: "Graduating", value: "Jun 2029" },
    { key: "CGPA", value: "7.32 / 10" },
    { key: "Class XII", value: "97% · Narayana Junior College" },
    { key: "Teams led", value: "2 (Swecha, Battlesnake)" },
  ],
};

export const skills: { group: string; items: string[] }[] = [
  { group: "Product", items: ["Product discovery", "User research", "Competitive research", "Prioritisation", "Product metrics"] },
  { group: "AI / ML", items: ["LLMs", "AI agents", "RAG", "Embeddings", "Prompt engineering", "Structured outputs", "AI evaluation"] },
  { group: "Languages", items: ["Python", "SQL", "JavaScript", "C++", "HTML", "CSS"] },
  { group: "Frameworks & tools", items: ["Next.js", "React", "Flask", "Streamlit", "PostgreSQL", "Supabase", "FAISS", "Git", "GitHub", "Vercel"] },
];

/** Certifications, with links to verify them. */
export const certifications: { name: string; short: string; issuer: string; date: string; links: { label: string; url: string }[] }[] = [
  {
    name: "Claude Certified Architect – Foundations",
    short: "Claude Certified Architect",
    issuer: "Anthropic",
    date: "2026",
    links: [
      { label: "Verify on Credly", url: "https://www.credly.com/badges/c1820419-4e07-4ab5-8c3a-544e3361a88e" },
      { label: "Certificate", url: "https://drive.google.com/file/d/16L1V2gZdXGHOcj7DuNO7fyRgg2X0nZkI/view?usp=sharing" },
    ],
  },
  {
    name: "AI Product Management",
    short: "AI Product Management",
    issuer: "Simplilearn SkillUp",
    date: "Sep 2026",
    links: [{ label: "Certificate", url: "https://drive.google.com/file/d/1PUY7h7WNyLN1eweL46Qzym3KNENrCyqx/view?usp=sharing" }],
  },
  {
    name: "Machine Learning Using Python",
    short: "ML Using Python",
    issuer: "Simplilearn SkillUp",
    date: "Aug 2026",
    links: [{ label: "Certificate", url: "https://drive.google.com/file/d/14VzVKNK2IrrAbj5Suv_FAnnN88V3eEtF/view?usp=sharing" }],
  },
];

export type Project = {
  id: string;
  title: string;
  /** Short reference designator printed on the 3D chip. */
  ref: string;
  badge?: string;
  description: string;
  /** The project's signal flow, drawn as a pipeline. */
  flow: string[];
  tech: string[];
  links: { label: string; url: string }[];
};

export const projects: Project[] = [
  {
    id: "viralspy",
    title: "ViralSpy",
    ref: "U1",
    badge: "Swecha internship",
    description:
      "Helps creators catch topics trending on Reels, Shorts and Reddit before they peak, with a ready content brief for each one.",
    flow: ["Reels · Shorts · Reddit", "Velocity score", "Z-score spikes", "Per-niche re-rank", "LLM brief (JSON)"],
    tech: ["Next.js", "Supabase", "PostgreSQL", "4 agents"],
    links: [{ label: "Live site", url: "https://viral-spy-eight.vercel.app" }],
  },
  {
    id: "battlesnake",
    title: "Battlesnake AI",
    ref: "U2",
    badge: "2nd place · Storming Aurora hackathon",
    description:
      "Led a team of 4 with set roles (strategy, deployment, match-day, testing) and built the Python decision engine. Fixing the top cause of loss first cut hazard deaths from 44% to 33%.",
    flow: ["Game state (REST)", "Flood fill", "Voronoi territory", "Minimax search", "Move in 13 ms"],
    tech: ["Python", "74 unit tests", "87.5% win rate"],
    links: [
      { label: "Certificate", url: "https://drive.google.com/file/d/15e6r7oKfX_W7aavizHTLom2gdv2cjqVp/view?usp=sharing" },
    ],
  },
  {
    id: "prodpath",
    title: "ProdPath",
    ref: "U3",
    badge: "Live learning platform",
    description:
      "Built after finding no free, structured way to learn PM: a 6-week course that follows the product lifecycle, with weekly interview practice and a final week on landing an internship. 10+ sign-ups.",
    flow: ["6 weeks", "Product lifecycle", "Weekly interview practice", "Landing an internship"],
    tech: ["Next.js", "Tailwind CSS", "Vercel"],
    links: [{ label: "Live site", url: "https://prodpath.vercel.app" }],
  },
  {
    id: "resovault",
    title: "ResoVault",
    ref: "U4",
    description:
      "Saves links across devices, with an AI import that pulls links out of pasted chat messages and a video-script tracker. Google sign-in and per-user data security.",
    flow: ["Pasted chat", "AI link import", "Saved across devices", "Video-script tracker", "Per-user security"],
    tech: ["Next.js", "TypeScript", "Supabase", "Google OAuth"],
    links: [{ label: "Live site", url: "https://resovault.vercel.app" }],
  },
  {
    id: "econchain",
    title: "EconChain AI",
    ref: "U5",
    description:
      "Turns invoices, trade reports and policy notices into structured data with supply-chain risk flags. Runs fully offline.",
    flow: ["PDF / scan", "PyMuPDF + OCR", "Qwen 2.5 3B (Ollama)", "Schema JSON", "Risk flags"],
    tech: ["Python", "Ollama", "Tesseract", "SQLite", "Docker"],
    links: [{ label: "GitHub", url: "https://github.com/bhuvan-0412/EconChain---offline-first-CPU-powered-AI" }],
  },
  {
    id: "tillu",
    title: "Tillu RAG",
    ref: "U6",
    description: "Answers questions about an uploaded PDF or text file using only that document.",
    flow: ["PDF / TXT", "Chunk 300w, 50 overlap", "Sentence Transformers", "FAISS search", "Groq answer"],
    tech: ["Python", "FAISS", "Groq API"],
    links: [{ label: "GitHub", url: "https://github.com/bhuvan-0412/Personal_Chatbot" }],
  },
  {
    id: "quicksewa",
    title: "QuickSewa",
    ref: "U7",
    description: "A civic complaint app: snap a photo of the problem and it becomes a categorised complaint.",
    flow: ["Photo", "Gemini Vision", "Category + details", "Complaint filed"],
    tech: ["Gemini Vision", "Next.js"],
    links: [{ label: "Live site", url: "https://quick-sewa.vercel.app" }],
  },
  {
    id: "agrosense",
    title: "AgroSense",
    ref: "U8",
    description: "Recommends the right crop and fertiliser for a field from its soil readings.",
    flow: ["Soil readings", "3 ML models", "Crop pick", "Fertiliser pick"],
    tech: ["Python", "scikit-learn"],
    links: [{ label: "Live site", url: "https://agrosense-soilmonitoring.vercel.app" }],
  },
  {
    id: "cgpa",
    title: "IIT BBS CGPA Calculator",
    ref: "U9",
    description:
      "Calculates SGPA and CGPA for all 8 semesters across 7 B.Tech branches at IIT Bhubaneswar, using the official grading rules. Grades never leave the device.",
    flow: ["Pick branch", "Enter grades", "Official credit rules", "SGPA per semester", "CGPA"],
    tech: ["Web app", "Runs on-device"],
    links: [{ label: "Live site", url: "https://iitbbs-cgpa-calculator.vercel.app" }],
  },
];

export const experience: {
  rev: string;
  title: string;
  org: string;
  period: string;
  place: string;
  points: string[];
}[] = [
  {
    rev: "B",
    title: "AI Research & Open Source Intern",
    org: "Swecha Telangana",
    period: "May – Jul 2026",
    place: "Hyderabad",
    points: [
      "Team lead: planned scope and assigned work for a team that built 5 AI prototypes in 2 months.",
      "Built ViralSpy, QuickSewa, AgroSense, the Tillu RAG assistant and EconChain AI.",
      "Submitted an open-source merge request (under review).",
    ],
  },
  {
    rev: "A",
    title: "AI Systems Testing Intern",
    org: "Gnani.ai",
    period: "Jul – Aug 2025",
    place: "Remote",
    points: [
      "Evaluated 600+ live conversations handled by AI voice agents, separating successful interactions from failed ones.",
      "Grouped recurring failures by cause and reported 100+ improvements to intent mapping and bot responses.",
    ],
  },
];

/**
 * Instagram channel numbers, used everywhere on the site (checked 8 Dec 2026).
 * Update them here and every page follows.
 */
export const channel = { posts: 27, reels: 26, views: 42800, followers: 220 };
export const viewsLabel = `${Math.floor(channel.views / 1000)}K+`;
export const followersLabel = `${Math.floor(channel.followers / 10) * 10}+`;

export const achievements: { text: string; url?: string }[] = [
  { text: "2nd place, Storming Aurora 12-hour hackathon, BITS Goa", url: "https://drive.google.com/file/d/15e6r7oKfX_W7aavizHTLom2gdv2cjqVp/view?usp=sharing" },
  { text: "ProduScope 2026, IIT Guwahati: product case study competition (Team Prod Blasters)", url: "https://drive.google.com/file/d/1169TE7mEyEKWBkV0waiR23WSwLvQlvjW/view?usp=sharing" },
  { text: "Dept. of Surveillance & Registration, BITS Goa: core member for Waves, Quark and Spree" },
  { text: "Dance Club, BITS Goa: 2nd place (2026) and 3rd place (2025), group dance" },
  { text: `@its.bhuvan.builds: ${channel.posts} posts on PM and AI, ${viewsLabel} views, ${followersLabel} followers`, url: "https://www.instagram.com/its.bhuvan.builds/" },
];

/**
 * Every day of the "60 days of PM" Instagram series so far, in Bhuvan's own captions,
 * with views (checked 24 Nov 2026). Add a line here each time a new day goes up.
 */
export const pmSeries: { day: number; lesson: string; url: string; views: number }[] = [
  { day: 1, lesson: "Turns out PM isn't just \"managing a product\".", url: "https://www.instagram.com/reel/DcSLYzxsUqD/", views: 1654 },
  { day: 2, lesson: "What if the best ideas come from simply asking \"why?\"", url: "https://www.instagram.com/reel/DcWoHgXM-GI/", views: 1573 },
  { day: 3, lesson: "The right solution starts with finding the right problem.", url: "https://www.instagram.com/reel/DcYyiH-sX8_/", views: 2294 },
  { day: 4, lesson: "Your product changes, so your strategy should too.", url: "https://www.instagram.com/reel/DceXuN-MNTO/", views: 1032 },
  { day: 5, lesson: "Build for people, not \"users\".", url: "https://www.instagram.com/reel/DcjIv7QM78F/", views: 1647 },
  { day: 6, lesson: "Structure first, aesthetics later.", url: "https://www.instagram.com/reel/DcltVvUs34L/", views: 2217 },
  { day: 7, lesson: "A million downloads doesn't mean success.", url: "https://www.instagram.com/reel/DdM8sFysozU/", views: 1874 },
  { day: 8, lesson: "More data. More noise. Less clarity.", url: "https://www.instagram.com/reel/DdQKHfSMO3f/", views: 1297 },
  { day: 9, lesson: "Great products start with small experiments.", url: "https://www.instagram.com/reel/DeoMu41s2y7/", views: 1821 },
  { day: 10, lesson: "Build what people want and actually need.", url: "https://www.instagram.com/reel/DeqcPq9M4hT/", views: 445 },
  { day: 11, lesson: "Analyse. Strategise. Grow.", url: "https://www.instagram.com/its.bhuvan.builds/reel/DetERK7Mo9m/", views: 1105 },
  { day: 12, lesson: "Know your competition, read the room, make smarter business moves.", url: "https://www.instagram.com/its.bhuvan.builds/reel/DewU5jesFEJ/", views: 833 },
  { day: 13, lesson: "Understanding the how, what and where of business growth.", url: "https://www.instagram.com/its.bhuvan.builds/reel/Dey3JVTspRK/", views: 1450 },
  { day: 14, lesson: "The right priorities turn effort into impact.", url: "https://www.instagram.com/its.bhuvan.builds/reel/De3-cbRzZIP/", views: 932 },
  { day: 15, lesson: "Plan it all or figure it out as you go? Both have a strategy.", url: "https://www.instagram.com/its.bhuvan.builds/reel/De9HQYQsegJ/", views: 943 },
  { day: 16, lesson: "Less chaos, more clarity: visualise tasks, prioritise better, keep the team in sync.", url: "https://www.instagram.com/its.bhuvan.builds/reel/DfCgwiSsSEn/", views: 1330 },
  { day: 17, lesson: "Explain who a product is for, what problem it solves and why it beats the alternatives.", url: "https://www.instagram.com/its.bhuvan.builds/reel/DfPhxJeTEwK/", views: 979 },
  { day: 18, lesson: "Compliments don't validate an idea, behaviour does.", url: "https://www.instagram.com/its.bhuvan.builds/reel/DfSf-gdzWtc/", views: 770 },
  { day: 19, lesson: "Stop pitching features. Start finding problems.", url: "https://www.instagram.com/its.bhuvan.builds/reel/DfXazHpzIlv/", views: 1542 },
  { day: 20, lesson: "A clear PRD today saves a thousand questions tomorrow.", url: "https://www.instagram.com/its.bhuvan.builds/reel/Dfd2_UQTfB6/", views: 2197 },
  { day: 21, lesson: "Not a developer, still gotta know what's happening under the hood.", url: "https://www.instagram.com/its.bhuvan.builds/reel/Dfjqsn5zdv3/", views: 2084 },
  { day: 22, lesson: "Behind every cool app is a whole lot of servers, cloud magic and product strategy.", url: "https://www.instagram.com/its.bhuvan.builds/reel/Dfwn4hRsFrg/", views: 560 },
];

/** The newest day posted. Every "Day N of 60" on the site comes from this. */
export const latestDay = Math.max(...pmSeries.map((d) => d.day));

/**
 * Best edits for the "Cut by me" showcase: the four most-watched reels
 * (views and likes checked on 24 Nov 2026). Each one plays on the page in Instagram's own player.
 * `cover` is the reel's own cover frame, saved in /public/reels/.
 * Optional `video`: put an .mp4 in /public/reels/ and set e.g. "/reels/about-me.mp4"
 * to play it right on the card instead (muted, when in view).
 */
export const reels: { title: string; note: string; url: string; views: number; likes: number; video?: string; cover?: string; badge?: string }[] = [
  { title: "About me", note: "Stop waiting for the right moment", url: "https://www.instagram.com/reel/DcASSYVMnSe/", views: 4264, likes: 193, badge: "Intro", cover: "/reels/about-me.jpg" },
  { title: "Startup journey", note: "Ep. 1: let's see where this goes", url: "https://www.instagram.com/reel/DcMmjhlsY_o/", views: 3037, likes: 126, badge: "Ep. 1", cover: "/reels/startup.jpg" },
  { title: "Keep it boring", note: "Let life get interesting", url: "https://www.instagram.com/reel/DcoSjSIs14i/", views: 2903, likes: 136, badge: "Mindset", cover: "/reels/boring.jpg" },
  { title: "Day 3", note: "The right solution starts with the right problem", url: "https://www.instagram.com/reel/DcYyiH-sX8_/", views: 2294, likes: 96, cover: "/reels/day-3.jpg" },
];

/** Channel totals across all reels (24 Nov 2026). */
export const reelTotals = { reels: channel.reels, views: channel.views };

/* ── Extra data for the bold design ─────────────────────── */

export type Kind = "AI" | "Product" | "Web" | "Hackathon";

/** How each project is filed on the Work page, and its screenshot (if the project is live). */
export const projectMeta: Record<string, { kinds: Kind[]; image?: string; status: string }> = {
  viralspy: { kinds: ["AI", "Web"], image: "/work/viralspy.png", status: "Live" },
  battlesnake: { kinds: ["AI", "Hackathon"], status: "2nd place" },
  prodpath: { kinds: ["Product", "Web"], image: "/work/prodpath.png", status: "Live" },
  resovault: { kinds: ["Web", "AI"], image: "/work/resovault.png", status: "Live" },
  econchain: { kinds: ["AI"], status: "Open source" },
  tillu: { kinds: ["AI"], status: "Open source" },
  quicksewa: { kinds: ["AI", "Web"], image: "/work/quicksewa.png", status: "Live" },
  agrosense: { kinds: ["AI", "Web"], image: "/work/agrosense.png", status: "Live" },
  cgpa: { kinds: ["Web"], image: "/work/cgpa.png", status: "Live" },
};

/** Numbers for the ticker. Every one traces back to the resume. */
export const stats: string[] = [
  "5 AI prototypes in 2 months",
  "600+ voice-agent conversations evaluated",
  "100+ improvements reported",
  "2nd place, 12-hour hackathon",
  "87.5% bot win rate",
  `Day ${latestDay} of 60 learning PM in public`,
  "9 products built",
  "Claude Certified Architect · Anthropic",
  "ProduScope 2026 · IIT Guwahati",
  `${viewsLabel} reel views on @its.bhuvan.builds`,
];

/** The four kinds of work, for the home page. */
export const areas: { title: string; text: string; tags: string[] }[] = [
  {
    title: "AI systems",
    text: "Multi-agent pipelines, retrieval chatbots and offline document intelligence that return structured, checkable output.",
    tags: ["LLM agents", "RAG", "FAISS", "Ollama"],
  },
  {
    title: "Product thinking",
    text: "Framing the problem before the feature: PRDs, user research, prioritisation, and a free PM course for students.",
    tags: ["PRDs", "ProdPath", "60-day PM log"],
  },
  {
    title: "Web apps",
    text: "Full-stack Next.js and Supabase apps with auth, row-level security and scheduled jobs, shipped to Vercel.",
    tags: ["Next.js", "Supabase", "Postgres"],
  },
  {
    title: "Content",
    text: "I make and edit short reels that explain product ideas in under a minute.",
    tags: ["Reels", "Editing", "Storytelling"],
  },
];

/** Short answers to what recruiters usually ask. */
export const faqs: { q: string; a: string }[] = [
  {
    q: "What roles are you looking for?",
    a: "Internships in product management, AI engineering and software development.",
  },
  {
    q: "Are you more of a PM or an engineer?",
    a: "Both, on purpose. I work out whether it should exist and who it's for, then build it myself and check whether people use it.",
  },
  {
    q: "Have you led a team?",
    a: "Yes. At Swecha I led the team that built 5 AI prototypes in 2 months, and I led our 4-person team to 2nd place at the Storming Aurora hackathon.",
  },
  {
    q: "Any certifications?",
    a: "Claude Certified Architect – Foundations from Anthropic, plus AI Product Management and Machine Learning Using Python from Simplilearn. Links are on the About page.",
  },
  {
    q: "Where can I see your resume?",
    a: "It's a one-page PDF, linked in the menu and the footer.",
  },
];

/* ── Experience dropdowns (everything from the resume) ─── */
export const roles: {
  org: string;
  title: string;
  period: string;
  place: string;
  summary: string;
  points: string[];
  built?: { name: string; url: string }[];
  proof?: { label: string; url: string };
  tools: string[];
}[] = [
  {
    org: "Swecha Telangana",
    title: "AI Research & Open Source Intern · Team lead",
    period: "May – Jul 2026",
    place: "Hyderabad",
    summary: "Led the team that built 5 AI prototypes in 2 months.",
    points: [
      "Planned the scope and assigned the work for a team that shipped 5 AI prototypes in 2 months.",
      "ViralSpy: a 4-agent pipeline that spots topics trending on Reels, Shorts and Reddit before they peak, using velocity scoring, Z-score spike detection, per-niche re-ranking and LLM-generated briefs.",
      "QuickSewa: a photo-based civic complaint app using Gemini Vision. AgroSense: a crop and fertiliser recommender using 3 ML models.",
      "Tillu RAG assistant: answers questions about an uploaded PDF or text file using only that document (Sentence Transformers, FAISS, Groq).",
      "EconChain AI: turns invoices, trade reports and policy notices into structured data with supply-chain risk flags, fully offline (PyMuPDF, Tesseract OCR, Qwen 2.5 3B on Ollama, SQLite, Docker).",
      "Submitted an open-source merge request (under review).",
    ],
    built: [
      { name: "ViralSpy", url: "https://viral-spy-eight.vercel.app" },
      { name: "QuickSewa", url: "https://quick-sewa.vercel.app" },
      { name: "AgroSense", url: "https://agrosense-soilmonitoring.vercel.app" },
      { name: "Tillu RAG", url: "https://github.com/bhuvan-0412/Personal_Chatbot" },
      { name: "EconChain AI", url: "https://github.com/bhuvan-0412/EconChain---offline-first-CPU-powered-AI" },
    ],
    proof: { label: "Internship certificate", url: "https://drive.google.com/file/d/1VUDGuJPzg9ETUR0-7GDu78m8sBj0NAx8/view?usp=sharing" },
    tools: ["Next.js", "Supabase", "PostgreSQL", "LLM agents", "RAG", "FAISS", "Groq"],
  },
  {
    org: "Gnani.ai",
    title: "AI Systems Testing Intern",
    period: "Jul – Aug 2025",
    place: "Remote",
    summary: "Tested a production AI voice agent and reported 100+ improvements.",
    points: [
      "Evaluated 600+ live conversations handled by AI voice agents, separating successful interactions from failed ones.",
      "Grouped recurring failures by cause and reported 100+ improvements to intent mapping and bot responses.",
    ],
    tools: ["Voice AI", "Conversation evaluation", "Failure analysis"],
  },
  {
    org: "@its.bhuvan.builds",
    title: "Content creator & video editor",
    period: "2026 – now",
    place: "Instagram",
    summary: "Learning product management in public, and editing every reel myself.",
    points: [
      `Running a 60-day series on product management: one lesson per reel, now at day ${latestDay}.`,
      `${channel.posts} posts on learning PM and building AI products: ${viewsLabel} views and ${followersLabel} followers so far.`,
      "I edit every reel myself: the hook, the pacing, the cuts, the captions and the on-screen type.",
    ],
    built: [{ name: "Instagram", url: "https://www.instagram.com/its.bhuvan.builds/" }],
    tools: ["Video editing", "Captions", "Storytelling"],
  },
];

/** The content-creation journey, only from Instagram and the resume. */
export const journey: { title: string; text: string }[] = [
  { title: "Learn in public", text: "I started sharing what I learn about product management, instead of learning it quietly." },
  { title: "60 days of PM", text: "One lesson per reel: PRDs, user research, prioritisation, competition, growth." },
  { title: "Edit it myself", text: "Every reel is cut by me: a hook in the first seconds, tight pacing, captions and on-screen type." },
  { title: `${viewsLabel} views`, text: `${channel.posts} posts and ${followersLabel} followers, growing with every lesson.` },
  { title: `Day ${latestDay} of 60`, text: "Still going. The log updates as the series does." },
];
