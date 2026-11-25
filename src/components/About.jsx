import { about } from "../data/portfolio";
import { Reveal, SectionHeading } from "./Reveal";

export default function About() {
  return (
    <section id="about" className="section">
      <div className="container">
        <SectionHeading eyebrow="01 — About" title="About Me" />
        <div className="about__grid">
          <Reveal className="about__text">
            {about.paragraphs.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </Reveal>
          <Reveal delay={0.1} className="about__facts">
            {about.quickFacts.map((f) => (
              <div className="glass fact" key={f.label}>
                <span className="fact__value gradient-text">{f.value}</span>
                <span className="fact__label">{f.label}</span>
              </div>
            ))}
          </Reveal>
        </div>
      </div>
    </section>
  );
}
