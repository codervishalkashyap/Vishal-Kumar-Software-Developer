import { ArrowUp, Github, Linkedin, Mail } from "lucide-react";
import { profile } from "../data/portfolio";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer__inner">
        <p>
          © {new Date().getFullYear()} {profile.name}. Built with React, Vite &amp; Framer Motion.
        </p>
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
          <a href="#top" aria-label="Back to top">
            <ArrowUp size={18} />
          </a>
        </div>
      </div>
    </footer>
  );
}
