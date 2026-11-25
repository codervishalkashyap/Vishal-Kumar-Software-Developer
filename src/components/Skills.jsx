import { motion } from "framer-motion";
import { Binary, BrainCircuit, Code2, Database, Layout, Server, Wrench } from "lucide-react";
import { skills } from "../data/portfolio";
import { SectionHeading, container, item } from "./Reveal";

const icons = { Layout, Server, Database, Code2, BrainCircuit, Binary, Wrench };

// Interactive card: a glow follows the pointer, chips lift on hover.
function SkillCard({ skill }) {
  const Icon = icons[skill.icon] || Code2;

  const onMove = (e) => {
    const r = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--cx", `${e.clientX - r.left}px`);
    e.currentTarget.style.setProperty("--cy", `${e.clientY - r.top}px`);
  };

  return (
    <motion.article
      variants={item}
      className="glass skill-card"
      onMouseMove={onMove}
      whileHover={{ y: -6 }}
      transition={{ type: "spring", stiffness: 300, damping: 22 }}
    >
      <div className="skill-card__icon">
        <Icon size={22} aria-hidden="true" />
      </div>
      <h3>{skill.category}</h3>
      <p className="skill-card__note">{skill.note}</p>
      <ul className="chips" aria-label={`${skill.category} skills`}>
        {skill.items.map((s) => (
          <li key={s} className="chip">
            {s}
          </li>
        ))}
      </ul>
    </motion.article>
  );
}

export default function Skills() {
  return (
    <section id="skills" className="section">
      <div className="container">
        <SectionHeading
          eyebrow="02 — Skills"
          title="Technical Skills"
          subtitle="The technologies and concepts I use to build and ship projects."
        />
        <motion.div
          className="skills__grid"
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-80px" }}
        >
          {skills.map((s) => (
            <SkillCard key={s.category} skill={s} />
          ))}
        </motion.div>
      </div>
    </section>
  );
}
