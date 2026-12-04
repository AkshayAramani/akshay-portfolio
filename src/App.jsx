import { useState } from "react";
import { profile, stats, experience, projects, skills, education, highlights } from "./data.js";

const links = [
  ["Experience", "#experience"],
  ["Projects", "#projects"],
  ["Skills", "#skills"],
  ["Education", "#education"],
  ["Contact", "#contact"],
];

function Photo() {
  const [failed, setFailed] = useState(false);
  const initials = profile.name.split(" ").map((w) => w[0]).join("");
  return failed ? (
    <div className="photo fallback" role="img" aria-label="Profile photo placeholder">{initials}</div>
  ) : (
    <img className="photo" src={profile.photo} alt={`Portrait of ${profile.name}`} onError={() => setFailed(true)} />
  );
}

export default function App() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <header className="top">
        <div className="wrap bar">
          <a className="brand" href="#top">Akshay Aramani</a>
          <button className="menu" aria-expanded={open} aria-label="Toggle menu" onClick={() => setOpen(!open)}>
            {open ? "Close" : "Menu"}
          </button>
          <nav className={open ? "open" : ""}>
            {links.map(([t, h]) => (
              <a key={h} href={h} onClick={() => setOpen(false)}>{t}</a>
            ))}
          </nav>
        </div>
      </header>

      <main id="top">
        <section className="hero wrap">
          <div>
            <p className="kicker">{profile.role}</p>
            <h1>Hi, I'm {profile.name}.</h1>
            <p className="lead">{profile.tagline}</p>
            <div className="btns">
              <a className="btn primary" href="#contact">Get in touch</a>
              <a className="btn" href={profile.resume} download>Download resume</a>
              <a className="btn" href={profile.github} target="_blank" rel="noreferrer">GitHub</a>
              <a className="btn" href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
            </div>
          </div>
          <Photo />
        </section>

        <div className="wrap stats">
          {stats.map((s) => (
            <div key={s.label}><b>{s.value}</b><span>{s.label}</span></div>
          ))}
        </div>

        <section id="experience" className="wrap block">
          <h2>Experience</h2>
          <div className="timeline">
            {experience.map((e) => (
              <article key={e.title + e.period} className="job">
                <p className="when">{e.period}</p>
                <h3>{e.title}, {e.org}</h3>
                <ul>{e.points.map((p) => <li key={p}>{p}</li>)}</ul>
                <div className="tags">{e.tags.map((t) => <span key={t}>{t}</span>)}</div>
              </article>
            ))}
          </div>
        </section>

        <section id="projects" className="wrap block">
          <h2>Projects</h2>
          <div className="cards">
            {projects.map((p) => (
              <article key={p.name} className="card">
                <p className="when">{p.period}</p>
                <h3>{p.name}</h3>
                <p>{p.text}</p>
                <div className="tags">{p.tags.map((t) => <span key={t}>{t}</span>)}</div>
                <a className="more" href={p.link} target="_blank" rel="noreferrer">View on GitHub</a>
              </article>
            ))}
          </div>
        </section>

        <section id="skills" className="wrap block">
          <h2>Skills</h2>
          <div className="cards three">
            {skills.map((s) => (
              <article key={s.group} className="card">
                <h3>{s.group}</h3>
                <div className="tags">{s.items.map((i) => <span key={i}>{i}</span>)}</div>
              </article>
            ))}
          </div>
        </section>

        <section id="education" className="wrap block">
          <h2>Education &amp; recognition</h2>
          <div className="split">
            <ul className="edu">
              {education.map((e) => (
                <li key={e.degree}>
                  <b>{e.degree}</b>
                  <span>{e.place}</span>
                  <em>{e.year} · {e.score}</em>
                </li>
              ))}
            </ul>
            <ul className="plain">{highlights.map((h) => <li key={h}>{h}</li>)}</ul>
          </div>
        </section>

        <section id="contact" className="wrap block contact">
          <h2>Let's talk</h2>
          <p>Open to data analyst and BI analyst roles. Based in {profile.location}.</p>
          <a
  className="btn primary"
  href="https://mail.google.com/mail/?view=cm&fs=1&to=akshayaramani25@gmail.com"
  target="_blank"
  rel="noopener noreferrer"
>
akshayaramani25@gmail.com
</a>
        </section>
      </main>

      <footer className="wrap foot">© {new Date().getFullYear()} {profile.name}</footer>
    </>
  );
}
