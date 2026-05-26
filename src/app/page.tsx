import DemoVideo from "./DemoVideo";
import RevealOnScroll from "./RevealOnScroll";
import {
  CONTACT,
  EDUCATION,
  EXPERIENCE,
  HOBBIES,
  PROJECTS,
  SKILLS_COMPETENT,
  SKILLS_PROFICIENT,
  type Project,
  type TimelineEntry,
} from "./data";

function SectionHead({
  num,
  title,
  italic,
  id,
}: Readonly<{
  num: string;
  title: string;
  italic?: string;
  id?: string;
}>) {
  return (
    <div className="sect-head reveal" id={id}>
      <span className="sect-num">{num}</span>
      <h2 className="sect-title">
        {title} {italic ? <em>{italic}</em> : null}
      </h2>
    </div>
  );
}

function Nav() {
  return (
    <nav className="nav">
      <div className="wrap nav-inner">
        <a href="#top" className="nav-name">
          Ryan <em>Staskun</em>
        </a>
        <div className="nav-links">
          <a href="#about">About</a>
          <a href="#work">Work</a>
          <a href="#skills">Skills</a>
          <a href="#projects">Projects</a>
          <a href="#contact" className="nav-cta">
            Get in touch{" "}
            <span style={{ fontSize: 11 }}>↗</span>
          </a>
        </div>
      </div>
    </nav>
  );
}

function Hero() {
  return (
    <header className="hero wrap" id="top">
      <div className="reveal">
        <div className="hero-status">
          <span className="pulse" />
          <span className="mono">Available · Grad / Junior Roles</span>
        </div>
        <h1 className="display">
          Ryan
          <br />
          <em>Staskun.</em>
        </h1>
      </div>
      <div className="hero-tail reveal">
        <p className="hero-pitch">
          Graduate software engineer with hands-on experience contributing to
          production web and mobile applications. Full-stack JavaScript (React,
          Node, MySQL), plus React Native and Flutter on mobile.
        </p>
        <div>
          <div className="hero-meta">
            <div className="meta-row">
              <span className="k mono">Based</span>
              <span className="v">Sydney, Australia</span>
            </div>
            <div className="meta-row">
              <span className="k mono">Role</span>
              <span className="v">Graduate Software Engineer</span>
            </div>
            <div className="meta-row">
              <span className="k mono">Focus</span>
              <span className="v">Full-stack web & mobile</span>
            </div>
            <div className="meta-row">
              <span className="k mono">Status</span>
              <span className="v" style={{ color: "var(--accent)" }}>
                Open to offers
              </span>
            </div>
          </div>
          <div className="cta-row">
            <a className="btn primary" href={`mailto:${CONTACT.email}`}>
              Email me <span className="arrow">↗</span>
            </a>
            <a
              className="btn"
              href="/Ryan_Staskun_Software_Engineer.pdf"
              target="_blank"
              rel="noreferrer"
            >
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

function About() {
  return (
    <section id="about" className="wrap">
      <SectionHead num="(01)" title="About" italic="me." />
      <div className="about-grid reveal">
        <div className="about-bio">
          <p>
            I&apos;m a graduate software engineer based in Sydney, fresh out of a
            Bachelor of Information Technology at Macquarie. I care about
            shipping things that actually get used — clean, working software
            that ops teams and end users can rely on day to day.
          </p>
          <p>
            Most of my recent work has been full-stack JavaScript on a
            production admin platform: React on the front, Node + MySQL on
            the back. I&apos;ve also delivered a React Native app for an external
            client through Macquarie&apos;s PACE industry program, and built
            mobile tooling in Flutter.
          </p>
          <p>
            Right now I&apos;m looking for a grad or junior role where I can keep
            learning fast, contribute from day one, and grow alongside senior
            engineers — while building my own projects and getting sharper with
            AI development tools on the side.
          </p>
        </div>
        <aside className="outside-card">
          <span className="eyebrow">/ outside work</span>
          <h3>Things I&apos;m into.</h3>
          {HOBBIES.map((g) => (
            <div className="hobby-group" key={g.label}>
              <div className="label">{g.label}</div>
              <div className="hobby-list">
                {g.items.map((h) => (
                  <span className="hobby" key={h}>
                    {h}
                  </span>
                ))}
              </div>
            </div>
          ))}
          <p
            style={{
              marginTop: 22,
              marginBottom: 0,
              fontSize: 13,
              color: "var(--muted)",
              fontStyle: "italic",
            }}
          >
            Always keen to try something new.
          </p>
        </aside>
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
          <h4>Proficient</h4>
          <div className="skill-list">
            {SKILLS_PROFICIENT.map((s) => (
              <span className="skill primary" key={s}>
                {s}
              </span>
            ))}
          </div>
        </div>
        <div className="skills-col">
          <h4>Competent</h4>
          <div className="skill-list">
            {SKILLS_COMPETENT.map((s) => (
              <span className="skill" key={s}>
                {s}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function TimelineRow({ when, role, company, where, type, blurb }: Readonly<TimelineEntry>) {
  return (
    <div className="tl-row reveal">
      <div className="tl-when">{when}</div>
      <div className="tl-main">
        <h4>
          {role} <em>· {company}</em>
        </h4>
        <p>{blurb}</p>
      </div>
      <div className="tl-side">
        <div>{where}</div>
        <div className="mono" style={{ marginTop: 4 }}>
          {type}
        </div>
      </div>
    </div>
  );
}

function Experience() {
  return (
    <section id="work" className="wrap">
      <SectionHead num="(03)" title="Experience" />
      <div className="timeline">
        {EXPERIENCE.map((e) => (
          <TimelineRow key={e.role + e.company} {...e} />
        ))}
      </div>
    </section>
  );
}

function Education() {
  return (
    <section id="education" className="wrap">
      <SectionHead num="(04)" title="Education" />
      <div className="timeline">
        {EDUCATION.map((e) => (
          <TimelineRow key={e.role + e.company} {...e} />
        ))}
      </div>
    </section>
  );
}

function ProjectCard({ p }: Readonly<{ p: Project }>) {
  return (
    <article className="project reveal" data-orientation={p.orientation}>
      <div className="project-text">
        <div className="project-num">
          {p.num} / {String(PROJECTS.length).padStart(2, "0")}
        </div>
        <h3>
          {p.title} <em>— {p.italic}</em>
        </h3>
        <div className="sub">{p.sub}</div>
        <div className="stack">
          {p.stack.map((s) => (
            <span className="tag" key={s}>
              {s}
            </span>
          ))}
        </div>
        <p className="lead">{p.lead}</p>
        <ul>
          {p.bullets.map((b) => (
            <li key={b}>{b}</li>
          ))}
        </ul>
        {p.video && <DemoVideo src={p.video} aspect={p.videoAspect} />}
      </div>
      <div className={`project-media orient-${p.orientation}`}>
        {p.images.map((img) => (
          <div className="m" key={img.src}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={img.src} alt={img.alt} loading="lazy" />
          </div>
        ))}
      </div>
    </article>
  );
}

function Projects() {
  return (
    <section id="projects" className="wrap">
      <SectionHead num="(05)" title="Selected" italic="projects." />
      <div>
        {PROJECTS.map((p) => (
          <ProjectCard key={p.title} p={p} />
        ))}
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section id="contact" className="wrap contact">
      <div className="contact-inner reveal">
        <div>
          <h2>
            Get in <em>touch.</em>
          </h2>
          <a className="contact-mail" href={`mailto:${CONTACT.email}`}>
            {CONTACT.email} <span className="arrow">↗</span>
          </a>
          <p
            style={{
              marginTop: 24,
              maxWidth: 460,
              color: "var(--muted)",
              fontSize: 15,
            }}
          >
            Open to graduate and junior software engineering roles in Sydney
            or remote — drop me a line and I&apos;ll get back to you within a day.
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
          <a
            href="/Ryan_Staskun_Software_Engineer.pdf"
            target="_blank"
            rel="noreferrer"
          >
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
      <div>Built with Next.js · Hand-tuned in 2026</div>
    </footer>
  );
}

export default function Home() {
  return (
    <>
      <Nav />
      <Hero />
      <About />
      <Skills />
      <Experience />
      <Education />
      <Projects />
      <Contact />
      <Foot />
      <RevealOnScroll />
    </>
  );
}
