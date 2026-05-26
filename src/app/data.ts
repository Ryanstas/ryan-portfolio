export const CONTACT = {
  email: "ryanstaskun@gmail.com",
  github: "https://github.com/Ryanstas",
  linkedin: "https://www.linkedin.com/in/ryan-staskun-9304172bb/",
};

export const SKILLS_PROFICIENT = [
  "JavaScript", "React", "HTML", "CSS", "Node.js", "MySQL", "Git",
];

export const SKILLS_COMPETENT = [
  "TypeScript", "React Native", "Dart", "Flutter", "Java", "MongoDB", "Docker",
];

export const HOBBIES = [
  { label: "Watching", items: ["Basketball", "Baseball", "UFC", "Formula 1", "Movies & TV"] },
  { label: "Playing",  items: ["Rock climbing", "Golf", "Pickup basketball"] },
  { label: "Outdoors", items: ["Hiking", "Travel", "Nature & animals", "Anything adrenaline"] },
  { label: "Quiet",    items: ["Reading"] },
];

export type TimelineEntry = {
  when: string;
  role: string;
  company: string;
  where: string;
  type: string;
  blurb: string;
};

export const EXPERIENCE: TimelineEntry[] = [
  {
    when: "2024 — 2025",
    role: "Software Engineer",
    company: "My School Music",
    where: "Sydney, Australia",
    type: "Commercial",
    blurb:
      "Contributed to a production admin platform — built communication workflows (bulk + targeted email), improved school-level metrics visibility, and shipped support tooling. React, Node/Express, MySQL.",
  },
  {
    when: "2024",
    role: "Mobile Developer (Team Project)",
    company: "My Fit Pro — PACE Program",
    where: "Macquarie University × external client",
    type: "Industry Project",
    blurb:
      "Five-month team build for an external client. Delivered key screens and API-integrated user flows in React Native; practiced requirements gathering, milestones, and client communication.",
  },
];

export const EDUCATION: TimelineEntry[] = [
  {
    when: "2022 — 2025",
    role: "Bachelor of Information Technology",
    company: "Macquarie University",
    where: "Sydney, Australia",
    type: "Education",
    blurb:
      "Key Units: Mobile Application Development, PACE: Computing Industry Project, Secure Applications Development, Advanced Web Development, Interactive Web Design, Web Technology, Software Engineering, Fundamentals of Computer Science.",
  },
];

export type Project = {
  num: string;
  title: string;
  italic: string;
  sub: string;
  stack: string[];
  lead: string;
  bullets: string[];
  orientation: "desktop" | "mobile";
  images: { src: string; alt: string }[];
  video?: string;
  videoAspect?: "portrait" | "landscape";
};

export const PROJECTS: Project[] = [
  {
    num: "01",
    title: "PackSense",
    italic: "AI Packing App",
    sub: "Solo project · 2025–2026",
    stack: ["React Native", "Expo", "Claude API", "AsyncStorage", "RevenueCat"],
    lead:
      "AI-assisted packing list app — describe a trip and Claude drafts a tailored list you can edit, reorder, save as a template, and pack against. Built end-to-end and shipped to App Store / Play Store builds.",
    bullets: [
      "Built in React Native + Expo Router; offline-first with AsyncStorage persistence.",
      "Integrated Claude's API for context-aware suggestions from trip name, region, and dates.",
      "Shipped a working paywall via RevenueCat with a free tier and one-time unlock.",
      "Designed reusable templates, drag-to-reorder items, categories, and haptic-driven check states.",
    ],
    orientation: "mobile",
    images: [
      { src: "/projects/packsense/packsense-1.png", alt: "PackSense trips list" },
      { src: "/projects/packsense/packsense-2.png", alt: "PackSense trip detail" },
      { src: "/projects/packsense/packsense-3.png", alt: "PackSense AI suggestions" },
      { src: "/projects/packsense/packsense-4.png", alt: "PackSense item editor" },
      { src: "/projects/packsense/packsense-5.png", alt: "PackSense packing view" },
    ],
    video: "/projects/packsense/packsense-demo.mp4",
    videoAspect: "portrait",
  },
  {
    num: "02",
    title: "My School Music",
    italic: "Admin Platform",
    sub: "Commercial web application · 2024–2025",
    stack: ["React", "Node.js", "Express", "MySQL"],
    lead:
      "Internal admin tools that help platform staff run a music education business — managing schools, surfacing metrics, and streamlining communication.",
    bullets: [
      "Shipped to a live production environment used daily by ops staff.",
      "Built bulk & targeted email workflows for outbound school communication.",
      "Improved visibility into school-level statistics and common support actions.",
    ],
    orientation: "desktop",
    images: [
      { src: "/projects/myschoolmusic/myschoolmusic-1.png", alt: "Admin dashboard" },
      { src: "/projects/myschoolmusic/myschoolmusic-2.png", alt: "Communications panel" },
      { src: "/projects/myschoolmusic/myschoolmusic-3.png", alt: "School admin access" },
    ],
    video: "/projects/myschoolmusic/myschoolmusic-demo.mp4",
    videoAspect: "landscape",
  },
  {
    num: "03",
    title: "My Fit Pro",
    italic: "Viewer App",
    sub: "PACE work-integrated learning · 2024",
    stack: ["React Native", "JavaScript", "REST APIs"],
    lead:
      "Cross-functional student team delivering a production-ready React Native app for an external client across a five-month build cycle.",
    bullets: [
      "Owned key screens and user flows end-to-end with the team.",
      "Integrated API-driven data into native mobile UI components.",
      "Ran client check-ins, milestone delivery, and requirements gathering.",
    ],
    orientation: "mobile",
    images: [
      { src: "/projects/myfitpro/myfitpro-1.png", alt: "My Fit Pro home" },
      { src: "/projects/myfitpro/myfitpro-2.png", alt: "My Fit Pro detail" },
      { src: "/projects/myfitpro/myfitpro-3.png", alt: "My Fit Pro flow" },
    ],
    video: "/projects/myfitpro/myfitpro-demo.mp4",
    videoAspect: "landscape",
  },
  {
    num: "04",
    title: "FixIt",
    italic: "Reporting App",
    sub: "Personal / university project",
    stack: ["Flutter", "Dart", "Firebase", "Google Maps"],
    lead:
      "Mobile app for reporting damaged public infrastructure — photo, description, and GPS captured in seconds, with a map view and report history.",
    bullets: [
      "Report submission with media upload + metadata persisted in Firebase.",
      "Map view rendering reports as markers from saved coordinates.",
      "Mobile-first workflows tuned for fast capture on the move.",
    ],
    orientation: "mobile",
    images: [
      { src: "/projects/fixit/fixit-1.png", alt: "FixIt report form" },
      { src: "/projects/fixit/fixit-2.png", alt: "FixIt map view" },
      { src: "/projects/fixit/fixit-3.png", alt: "FixIt history" },
    ],
    video: "/projects/fixit/fixit-demo.mp4",
    videoAspect: "portrait",
  },
];
