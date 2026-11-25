import { Award, GraduationCap, Laptop } from "lucide-react";
import { education, extras } from "../data/portfolio";
import { Reveal, SectionHeading } from "./Reveal";

export default function Education() {
  return (
    <section id="education" className="section">
      <div className="container">
        <SectionHeading eyebrow="04 — Education" title="Education & Learning" />

        <div className="edu__grid">
          <div className="timeline">
            {education.map((e, i) => (
              <Reveal key={e.degree} delay={i * 0.08} className="timeline__item">
                <span className="timeline__dot" aria-hidden="true">
                  <GraduationCap size={14} />
                </span>
                <div className="glass timeline__card">
                  <h3>{e.degree}</h3>
                  {e.school && <p className="timeline__school">{e.school}</p>}
                  {e.period && <p className="timeline__period mono">{e.period}</p>}
                  <p className="timeline__detail">{e.detail}</p>
                </div>
              </Reveal>
            ))}
            <Reveal className="edu__note">
              <p>{extras.examNote}</p>
            </Reveal>
          </div>

          <div className="edu__side">
            <Reveal className="glass side-card">
              <h3>
                <Award size={18} aria-hidden="true" /> Certifications
              </h3>
              <ul className="check-list">
                {extras.certifications.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
            </Reveal>

            <Reveal delay={0.1} className="glass side-card">
              <h3>
                <Laptop size={18} aria-hidden="true" /> {extras.activity.title}
              </h3>
              <p className="timeline__period mono">{extras.activity.period}</p>
              <p>{extras.activity.detail}</p>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
