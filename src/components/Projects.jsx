import { motion } from "framer-motion";
import { CheckCircle2, ExternalLink, Github } from "lucide-react";
import { projects } from "../data/portfolio";
import { SectionHeading, container, item } from "./Reveal";

function ProjectCard({ project, index }) {
  const onMove = (e) => {
    const r = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--cx", `${e.clientX - r.left}px`);
    e.currentTarget.style.setProperty("--cy", `${e.clientY - r.top}px`);
  };

  return (
    <motion.article
      variants={item}
      className="glass project-card"
      onMouseMove={onMove}
      whileHover={{ y: -8 }}
      transition={{ type: "spring", stiffness: 280, damping: 22 }}
    >
      <div className="project-card__top">
        <span className="project-card__index mono">0{index + 1}</span>
        {project.featured && <span className="badge">Featured</span>}
      </div>

      <h3>{project.title}</h3>
      <p className="project-card__desc">{project.description}</p>

      <ul className="project-card__highlights">
        {project.highlights.map((h) => (
          <li key={h}>
            <CheckCircle2 size={16} aria-hidden="true" />
            <span>{h}</span>
          </li>
        ))}
      </ul>

      <ul className="chips" aria-label={`${project.title} tech stack`}>
        {project.stack.map((t) => (
          <li className="chip chip--mono" key={t}>
            {t}
          </li>
        ))}
      </ul>

      <div className="project-card__actions">
        <a
          href={project.github}
          target="_blank"
          rel="noopener noreferrer"
          className="btn btn--glass btn--sm"
          aria-label={`${project.title} on GitHub (opens in a new tab)`}
        >
          <Github size={16} aria-hidden="true" /> GitHub
        </a>
        {project.live ? (
          <a
            href={project.live}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn--primary btn--sm"
            aria-label={`${project.title} live demo (opens in a new tab)`}
          >
            <ExternalLink size={16} aria-hidden="true" /> Live Demo
          </a>
        ) : (
          <button type="button" className="btn btn--disabled btn--sm" disabled aria-disabled="true">
            <ExternalLink size={16} aria-hidden="true" /> Demo coming soon
          </button>
        )}
      </div>
    </motion.article>
  );
}

export default function Projects() {
  return (
    <section id="projects" className="section">
      <div className="container">
        <SectionHeading
          eyebrow="03 — Projects"
          title="Featured Projects"
          subtitle="Full-stack and AI-powered applications I've built. Source code is on GitHub."
        />
        <motion.div
          className="projects__grid"
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-80px" }}
        >
          {projects.map((p, i) => (
            <ProjectCard key={p.title} project={p} index={i} />
          ))}
        </motion.div>
      </div>
    </section>
  );
}
