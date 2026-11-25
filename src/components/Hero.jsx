import { motion } from "framer-motion";
import { ArrowRight, Download, Github, Linkedin, Mail, MapPin } from "lucide-react";
import { profile } from "../data/portfolio";
import useTyping from "../hooks/useTyping";
import { container, item } from "./Reveal";

export default function Hero() {
  const typed = useTyping(profile.titles);

  return (
    <section id="top" className="hero">
      <div className="container hero__grid">
        <motion.div variants={container} initial="hidden" animate="show" className="hero__copy">
          <motion.span variants={item} className="status-pill">
            <span className="status-pill__dot" aria-hidden="true" />
            {profile.status}
          </motion.span>

          <motion.h1 variants={item}>
            Hi, I'm <span className="gradient-text">{profile.name}</span>
          </motion.h1>

          <motion.p variants={item} className="hero__typing" aria-live="off">
            <span className="mono">&gt;</span> {typed}
            <span className="caret" aria-hidden="true" />
          </motion.p>
          <span className="sr-only">{profile.titles.join(", ")}</span>

          <motion.p variants={item} className="hero__headline">
            {profile.headline}
          </motion.p>
          <motion.p variants={item} className="hero__intro">
            {profile.intro}
          </motion.p>

          <motion.div variants={item} className="hero__cta">
            <a href="#projects" className="btn btn--primary">
              View My Projects <ArrowRight size={18} aria-hidden="true" />
            </a>
            <a href={profile.resume} download={profile.resumeFileName} className="btn btn--glass">
              <Download size={18} aria-hidden="true" /> Download Resume
            </a>
            <a href="#contact" className="btn btn--ghost">
              <Mail size={18} aria-hidden="true" /> Contact Me
            </a>
          </motion.div>

          <motion.div variants={item} className="hero__meta">
            <span>
              <MapPin size={15} aria-hidden="true" /> {profile.location}
            </span>
            <div className="hero__social">
              <a href={profile.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub profile">
                <Github size={18} />
              </a>
              <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn profile">
                <Linkedin size={18} />
              </a>
              <a href={`mailto:${profile.email}`} aria-label="Send an email">
                <Mail size={18} />
              </a>
            </div>
          </motion.div>
        </motion.div>

        <motion.div
          className="hero__visual"
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="avatar">
            <div className="avatar__glow" aria-hidden="true" />
            <div className="avatar__ring">
              <img
                src={profile.photo}
                alt={`Portrait of ${profile.name}`}
                width="420"
                height="480"
                fetchpriority="high"
              />
            </div>
            <motion.div
              className="float-chip float-chip--a"
              animate={{ y: [0, -8, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
            >
              React · Node · MongoDB
            </motion.div>
            <motion.div
              className="float-chip float-chip--b"
              animate={{ y: [0, 8, 0] }}
              transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
            >
              Python · NLP · LLMs
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
