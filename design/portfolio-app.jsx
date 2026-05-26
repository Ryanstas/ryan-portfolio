// portfolio-app.jsx — Ryan Staskun portfolio
// Single-page React app. Tweakable theme, fonts, layout.

const { useState, useEffect, useRef, useCallback } = React;

// ─── Data ───────────────────────────────────────────────────────
const CONTACT = {
  email: 'ryanstaskun@gmail.com',
  github: 'https://github.com/Ryanstas',
  linkedin: 'https://www.linkedin.com/in/ryan-staskun-9304172bb/',
};

const SKILLS_PROFICIENT = [
  'JavaScript', 'React', 'HTML', 'CSS', 'Node.js', 'MySQL', 'Git',
];
const SKILLS_COMPETENT = [
  'TypeScript', 'React Native', 'Dart', 'Flutter', 'Java', 'MongoDB', 'Docker',
];

const HOBBIES = [
  { label: 'Watching', items: ['Basketball', 'Baseball', 'UFC', 'Formula 1', 'Movies & TV'] },
  { label: 'Playing',  items: ['Rock climbing', 'Golf', 'Pickup basketball'] },
  { label: 'Outdoors', items: ['Hiking', 'Travel', 'Nature & animals', 'Anything adrenaline'] },
  { label: 'Quiet',    items: ['Reading'] },
];

const EXPERIENCE = [
  {
    when: '2024 — 2025',
    role: 'Software Engineer',
    company: 'My School Music',
    where: 'Sydney, Australia',
    type: 'Commercial',
    blurb: 'Contributed to a production admin platform — built communication workflows (bulk + targeted email), improved school-level metrics visibility, and shipped support tooling. React, Node/Express, MySQL.',
  },
  {
    when: '2024',
    role: 'Mobile Developer (Team Project)',
    company: 'My Fit Pro — PACE Program',
    where: 'Macquarie University × external client',
    type: 'Industry Project',
    blurb: 'Five-month team build for an external client. Delivered key screens and API-integrated user flows in React Native; practiced requirements gathering, milestones, and client communication.',
  },
];

const EDUCATION = [
  {
    when: '2022 — 2025',
    role: 'Bachelor of Information Technology',
    company: 'Macquarie University',
    where: 'Sydney, Australia',
    type: 'Education',
    blurb: 'Software development focus. Completed PACE (Professional and Community Engagement) industry project building a production mobile app for an external client.',
  },
];

const PROJECTS = [
  {
    num: '01',
    title: 'PackSense',
    italic: 'AI Packing App',
    sub: 'Solo project · 2025–2026',
    stack: ['React Native', 'Expo', 'Claude API', 'AsyncStorage', 'RevenueCat'],
    lead: 'AI-assisted packing list app — describe a trip and Claude drafts a tailored list you can edit, reorder, save as a template, and pack against. Built end-to-end and shipped to App Store / Play Store builds.',
    bullets: [
      'Built in React Native + Expo Router; offline-first with AsyncStorage persistence.',
      'Integrated Claude\u2019s API for context-aware suggestions from trip name, region, and dates.',
      'Shipped a working paywall via RevenueCat with a free tier and one-time unlock.',
      'Designed reusable templates, drag-to-reorder items, categories, and haptic-driven check states.',
    ],
    orientation: 'mobile',
    video: 'packsense/packsense-demo.mp4',
    images: [
      { src: 'packsense/packsense-1.svg', alt: 'PackSense trips list' },
      { src: 'packsense/packsense-2.svg', alt: 'PackSense trip detail' },
      { src: 'packsense/packsense-3.svg', alt: 'PackSense AI suggestions' },
    ],
  },
  {
    num: '02',
    title: 'My School Music',
    italic: 'Admin Platform',
    sub: 'Commercial web application · 2024–2025',
    stack: ['React', 'Node.js', 'Express', 'MySQL'],
    lead: 'Internal admin tools that help platform staff run a music education business — managing schools, surfacing metrics, and streamlining communication.',
    bullets: [
      'Shipped to a live production environment used daily by ops staff.',
      'Built bulk & targeted email workflows for outbound school communication.',
      'Improved visibility into school-level statistics and common support actions.',
    ],
    orientation: 'desktop',
    video: 'myschoolmusic/myschoolmusic-demo.mp4',
    images: [
      { src: 'myschoolmusic/myschoolmusic-1.png', alt: 'Admin dashboard' },
      { src: 'myschoolmusic/myschoolmusic-2.png', alt: 'Communications panel' },
      { src: 'myschoolmusic/myschoolmusic-3.png', alt: 'School admin access' },
    ],
  },
  {
    num: '03',
    title: 'My Fit Pro',
    italic: 'Viewer App',
    sub: 'PACE work-integrated learning · 2024',
    stack: ['React Native', 'JavaScript', 'REST APIs'],
    lead: 'Cross-functional student team delivering a production-ready React Native app for an external client across a five-month build cycle.',
    bullets: [
      'Owned key screens and user flows end-to-end with the team.',
      'Integrated API-driven data into native mobile UI components.',
      'Ran client check-ins, milestone delivery, and requirements gathering.',
    ],
    orientation: 'mobile',
    video: 'myfitpro/myfitpro-demo.mp4',
    images: [
      { src: 'myfitpro/myfitpro-1.png', alt: 'My Fit Pro home' },
      { src: 'myfitpro/myfitpro-2.png', alt: 'My Fit Pro detail' },
      { src: 'myfitpro/myfitpro-3.png', alt: 'My Fit Pro flow' },
    ],
  },
  {
    num: '04',
    title: 'FixIt',
    italic: 'Reporting App',
    sub: 'Personal / university project',
    stack: ['Flutter', 'Dart', 'Firebase', 'Google Maps'],
    lead: 'Mobile app for reporting damaged public infrastructure — photo, description, and GPS captured in seconds, with a map view and report history.',
    bullets: [
      'Report submission with media upload + metadata persisted in Firebase.',
      'Map view rendering reports as markers from saved coordinates.',
      'Mobile-first workflows tuned for fast capture on the move.',
    ],
    orientation: 'mobile',
    video: 'fixit/fixit-demo.mp4',
    images: [
      { src: 'fixit/fixit-1.png', alt: 'FixIt report form' },
      { src: 'fixit/fixit-2.png', alt: 'FixIt map view' },
      { src: 'fixit/fixit-3.png', alt: 'FixIt history' },
    ],
  },
];

// ─── Reveal-on-scroll hook ───────────────────────────────────────
function useReveal() {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.add('in');
          io.unobserve(e.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    el.querySelectorAll('.reveal').forEach((n) => io.observe(n));
    return () => io.disconnect();
  }, []);
  return ref;
}

// ─── Sub-components ──────────────────────────────────────────────
function SectionHead({ num, title, italic, id }) {
  return (
    <div className="sect-head reveal" id={id}>
      <span className="sect-num">{num}</span>
      <h2 className="sect-title">
        {title} {italic ? <em>{italic}</em> : null}
      </h2>
    </div>
  );
}

function Nav({ italicizeName }) {
  return (
    <nav className="nav">
      <div className="wrap nav-inner">
        <a href="#top" className="nav-name" style={{ textDecoration: 'none' }}>
          Ryan {italicizeName ? <em>Staskun</em> : 'Staskun'}
        </a>
        <div className="nav-links">
          <a href="#about">About</a>
          <a href="#work">Work</a>
          <a href="#skills">Skills</a>
          <a href="#projects">Projects</a>
          <a href="#contact" className="nav-cta">
            Get in touch
            <span style={{ fontSize: 11 }}>↗</span>
          </a>
        </div>
      </div>
    </nav>
  );
}

function Hero({ italicizeName }) {
  return (
    <header className="hero wrap" id="top">
      <div className="reveal">
        <div className="hero-status">
          <span className="pulse" />
          <span className="mono">Available · Grad / Junior Roles</span>
        </div>
        <h1 className="display">
          Ryan<br />
          {italicizeName ? <em>Staskun.</em> : 'Staskun.'}
        </h1>
      </div>
      <div className="hero-tail reveal">
        <p className="hero-pitch">
          Graduate software engineer with hands‑on experience contributing
          to production web and mobile applications. Full‑stack JavaScript
          (React, Node, MySQL), plus React Native and Flutter on mobile.
        </p>
        <div>
          <div className="hero-meta">
            <div className="meta-row"><span className="k mono">Based</span><span className="v">Sydney, Australia</span></div>
            <div className="meta-row"><span className="k mono">Role</span><span className="v">Graduate Software Engineer</span></div>
            <div className="meta-row"><span className="k mono">Focus</span><span className="v">Full‑stack web & mobile</span></div>
            <div className="meta-row"><span className="k mono">Status</span><span className="v" style={{ color: 'var(--accent)' }}>Open to offers</span></div>
          </div>
          <div className="cta-row">
            <a className="btn primary" href={`mailto:${CONTACT.email}`}>
              Email me <span className="arrow">↗</span>
            </a>
            <a className="btn" href="/Ryan_Staskun_Software_Engineer.pdf" target="_blank" rel="noreferrer">
              Resume <span className="arrow">↗</span>
            </a>
            <a className="btn" href={CONTACT.github} target="_blank" rel="noreferrer">
              GitHub <span className="arrow">↗</span>
            </a>
            <a className="btn" href={CONTACT.linkedin} target="_blank" rel="noreferrer">
              LinkedIn <span className="arrow">↗</span>
            </a>
          </div>
        </div>
      </div>
    </header>
  );
}

function About({ showHobbies }) {
  return (
    <section id="about" className="wrap">
      <SectionHead num="(01)" title="About" italic="me." />
      <div className="about-grid reveal">
        <div className="about-bio">
          <p>
            I'm a graduate software engineer based in Sydney, fresh out of a
            Bachelor of Information Technology at Macquarie. I care about
            shipping things that actually get used — clean, working software
            that ops teams and end users can rely on day to day.
          </p>
          <p>
            Most of my recent work has been full‑stack JavaScript on a
            production admin platform: React on the front, Node + MySQL on
            the back. I've also delivered a React Native app for an external
            client through Macquarie's PACE industry program, and built
            mobile tooling in Flutter.
          </p>
          <p>
            Right now I'm looking for a grad or junior role where I can keep
            learning fast, contribute from day one, and grow alongside
            senior engineers — while building my own projects and getting
            sharper with AI development tools on the side.
          </p>
        </div>
        {showHobbies && (
          <aside className="outside-card">
            <span className="eyebrow">/ outside work</span>
            <h3>Things I'm into.</h3>
            {HOBBIES.map((g) => (
              <div className="hobby-group" key={g.label}>
                <div className="label">{g.label}</div>
                <div className="hobby-list">
                  {g.items.map((h) => <span className="hobby" key={h}>{h}</span>)}
                </div>
              </div>
            ))}
            <p style={{ marginTop: 22, marginBottom: 0, fontSize: 13, color: 'var(--muted)', fontStyle: 'italic' }}>
              Always keen to try something new.
            </p>
          </aside>
        )}
      </div>
    </section>
  );
}

function Skills() {
  return (
    <section id="skills" className="wrap">
      <SectionHead num="(02)" title="Skills &" italic="tools." />
      <div className="skills-grid reveal">
        <div className="skills-col">
          <h4>Proficient · daily drivers</h4>
          <div className="skill-list">
            {SKILLS_PROFICIENT.map((s) => (
              <span className="skill primary" key={s}>{s}</span>
            ))}
          </div>
        </div>
        <div className="skills-col">
          <h4>Competent · shipped with these</h4>
          <div className="skill-list">
            {SKILLS_COMPETENT.map((s) => (
              <span className="skill" key={s}>{s}</span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function TimelineEntry({ when, role, company, where, type, blurb }) {
  return (
    <div className="tl-row reveal">
      <div className="tl-when">{when}</div>
      <div className="tl-main">
        <h4>{role} <em>· {company}</em></h4>
        <p>{blurb}</p>
      </div>
      <div className="tl-side">
        <div>{where}</div>
        <div className="mono" style={{ marginTop: 4 }}>{type}</div>
      </div>
    </div>
  );
}

function Experience() {
  return (
    <section id="work" className="wrap">
      <SectionHead num="(03)" title="Experience" />
      <div className="timeline">
        {EXPERIENCE.map((e) => <TimelineEntry key={e.role + e.company} {...e} />)}
      </div>
    </section>
  );
}

function Education() {
  return (
    <section id="education" className="wrap">
      <SectionHead num="(04)" title="Education" />
      <div className="timeline">
        {EDUCATION.map((e) => <TimelineEntry key={e.role + e.company} {...e} />)}
      </div>
    </section>
  );
}

function Project({ p, flip, layout }) {
  // layout switching is handled by CSS off data-projlayout, but flip only applies in case-study
  const cls = `project reveal${flip && layout === 'case-study' ? ' flip' : ''}`;
  const [videoOpen, setVideoOpen] = useState(false);
  return (
    <article className={cls} data-orientation={p.orientation}>
      <div className="project-text">
        <div className="project-num">{p.num} / {String(PROJECTS.length).padStart(2, '0')}</div>
        <h3>{p.title} <em>— {p.italic}</em></h3>
        <div className="sub">{p.sub}</div>
        <div className="stack">
          {p.stack.map((s) => <span className="tag" key={s}>{s}</span>)}
        </div>
        <p className="lead">{p.lead}</p>
        <ul>
          {p.bullets.map((b) => <li key={b}>{b}</li>)}
        </ul>
        {p.video && (
          <button
            type="button"
            className="btn video-btn"
            onClick={() => setVideoOpen((v) => !v)}
            aria-expanded={videoOpen}
          >
            <span className="play-ico" aria-hidden="true">{videoOpen ? '×' : '▶'}</span>
            {videoOpen ? 'Hide demo' : 'Watch demo'}
          </button>
        )}
      </div>
      <div className={`project-media orient-${p.orientation}`}>
        {p.images.map((img) => (
          <div className="m" key={img.src}>
            <img src={img.src} alt={img.alt} loading="lazy" />
          </div>
        ))}
      </div>
      {p.video && videoOpen && (
        <div className="video-wrap">
          <video controls preload="metadata" autoPlay>
            <source src={p.video} type="video/mp4" />
            Your browser does not support the video tag.
          </video>
        </div>
      )}
    </article>
  );
}

function Projects({ layout }) {
  return (
    <section id="projects" className="wrap">
      <SectionHead num="(05)" title="Selected" italic="projects." />
      <div>
        {PROJECTS.map((p, i) => (
          <Project key={p.title} p={p} flip={i % 2 === 1} layout={layout} />
        ))}
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section id="contact" className="wrap contact">
      <SectionHead num="(06)" title="Get in" italic="touch." />
      <div className="contact-inner reveal">
        <div>
          <h2>
            Let's build<br /><em>something good.</em>
          </h2>
          <a className="contact-mail" href={`mailto:${CONTACT.email}`}>
            {CONTACT.email} <span className="arrow">↗</span>
          </a>
          <p style={{ marginTop: 24, maxWidth: 460, color: 'var(--muted)', fontSize: 15 }}>
            Open to graduate and junior software engineering roles in Sydney
            or remote — drop me a line and I'll get back to you within a day.
          </p>
        </div>
        <div className="contact-side">
          <a href={CONTACT.github} target="_blank" rel="noreferrer">
            <div>
              <div className="lbl">GitHub</div>
              <div className="val">@Ryanstas</div>
            </div>
            <span className="arrow">↗</span>
          </a>
          <a href={CONTACT.linkedin} target="_blank" rel="noreferrer">
            <div>
              <div className="lbl">LinkedIn</div>
              <div className="val">in/ryan-staskun</div>
            </div>
            <span className="arrow">↗</span>
          </a>
          <a href="/Ryan_Staskun_Software_Engineer.pdf" target="_blank" rel="noreferrer">
            <div>
              <div className="lbl">Resume</div>
              <div className="val">PDF · Updated 2026</div>
            </div>
            <span className="arrow">↗</span>
          </a>
          <a href={`mailto:${CONTACT.email}`}>
            <div>
              <div className="lbl">Email</div>
              <div className="val">{CONTACT.email}</div>
            </div>
            <span className="arrow">↗</span>
          </a>
        </div>
      </div>
    </section>
  );
}

function Foot() {
  return (
    <footer className="foot wrap">
      <div>© {new Date().getFullYear()} Ryan Staskun · Sydney, AU</div>
      <div>Built with React · Hand‑tuned in 2026</div>
    </footer>
  );
}

// ─── Tweaks helpers ──────────────────────────────────────────────
const FONT_OPTIONS = {
  display: ['Instrument Serif', 'Newsreader', 'DM Serif Display', 'DM Sans'],
  body: ['DM Sans', 'Manrope', 'Newsreader'],
};

const ACCENT_OPTIONS = [
  '#c66f4e', // terracotta
  '#5b876b', // sage
  '#5d7dab', // slate blue
  '#945a7a', // plum
  '#c79a4e', // gold
];

// Compute readable foreground for accent.
function accentFg(hex, theme) {
  // For dark theme keep bg-like text on accent; for light themes keep light text.
  if (theme === 'dark') return '#15140f';
  return '#faf7f1';
}

// ─── Root ────────────────────────────────────────────────────────
function App() {
  const [t, setTweak] = useTweaks(window.TWEAK_DEFAULTS);
  const rootRef = useReveal();

  // Apply CSS vars driven by tweaks
  useEffect(() => {
    const r = document.documentElement;
    r.setAttribute('data-theme', t.theme);
    r.setAttribute('data-density', t.density);
    r.setAttribute('data-projlayout', t.projectLayout);
    r.setAttribute('data-motion', t.motion);
    r.style.setProperty('--accent', t.accent);
    r.style.setProperty('--accent-fg', accentFg(t.accent, t.theme));
    r.style.setProperty('--font-display', `'${t.displayFont}'`);
    r.style.setProperty('--font-body', `'${t.bodyFont}'`);
  }, [t]);

  return (
    <div ref={rootRef}>
      <Nav italicizeName={t.italicizeName} />
      <Hero italicizeName={t.italicizeName} />
      <About showHobbies={t.showHobbies} />
      <Skills />
      <Experience />
      <Education />
      <Projects layout={t.projectLayout} />
      <Contact />
      <Foot />

      <TweaksPanel>
        <TweakSection label="Theme" />
        <TweakRadio
          label="Mode"
          value={t.theme}
          options={['warm', 'cool', 'dark']}
          onChange={(v) => setTweak('theme', v)}
        />
        <TweakColor
          label="Accent"
          value={t.accent}
          options={ACCENT_OPTIONS}
          onChange={(v) => setTweak('accent', v)}
        />

        <TweakSection label="Typography" />
        <TweakSelect
          label="Display font"
          value={t.displayFont}
          options={FONT_OPTIONS.display}
          onChange={(v) => setTweak('displayFont', v)}
        />
        <TweakSelect
          label="Body font"
          value={t.bodyFont}
          options={FONT_OPTIONS.body}
          onChange={(v) => setTweak('bodyFont', v)}
        />
        <TweakToggle
          label="Italicize accents"
          value={t.italicizeName}
          onChange={(v) => setTweak('italicizeName', v)}
        />

        <TweakSection label="Layout" />
        <TweakRadio
          label="Density"
          value={t.density}
          options={['compact', 'regular', 'comfy']}
          onChange={(v) => setTweak('density', v)}
        />
        <TweakSelect
          label="Projects"
          value={t.projectLayout}
          options={['case-study', 'grid', 'gallery']}
          onChange={(v) => setTweak('projectLayout', v)}
        />
        <TweakToggle
          label="Show hobbies"
          value={t.showHobbies}
          onChange={(v) => setTweak('showHobbies', v)}
        />

        <TweakSection label="Motion" />
        <TweakRadio
          label="Animation"
          value={t.motion}
          options={['subtle', 'off']}
          onChange={(v) => setTweak('motion', v)}
        />
      </TweaksPanel>
    </div>
  );
}

ReactDOM.createRoot(document.getElementById('root')).render(<App />);
