import { motion } from "framer-motion";
import { Layers, Puzzle, Sparkles, Users } from "lucide-react";
import { objective } from "../data/portfolio";
import { Reveal, SectionHeading, container, item } from "./Reveal";

const icons = { Layers, Sparkles, Puzzle, Users };

export default function Objective() {
  return (
    <section id="objective" className="section">
      <div className="container">
        <SectionHeading eyebrow="05 — Objective" title="Career Objective & Strengths" />

        <Reveal className="glass objective">
          <p>{objective.text}</p>
        </Reveal>

        <motion.div
          className="strengths__grid"
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-80px" }}
        >
          {objective.strengths.map((s) => {
            const Icon = icons[s.icon] || Sparkles;
            return (
              <motion.div key={s.title} variants={item} className="glass strength" whileHover={{ y: -5 }}>
                <div className="skill-card__icon">
                  <Icon size={20} aria-hidden="true" />
                </div>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
