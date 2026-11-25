import { useState } from "react";
import { Github, Linkedin, Mail, MapPin, Phone, Send } from "lucide-react";
import { profile } from "../data/portfolio";
import { Reveal, SectionHeading } from "./Reveal";

// The form has no backend: on submit it opens the visitor's email app with the message
// pre-filled (mailto:). To use a service like Formspree/EmailJS later, replace handleSubmit.
export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [sent, setSent] = useState(false);

  const onChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    const subject = encodeURIComponent(`Portfolio inquiry from ${form.name}`);
    const body = encodeURIComponent(`${form.message}\n\n— ${form.name}\n${form.email}`);
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
    setSent(true);
  };

  const links = [
    { icon: Mail, label: "Email", value: profile.email, href: `mailto:${profile.email}` },
    { icon: Phone, label: "Phone", value: profile.phone, href: `tel:${profile.phone.replace(/[^+\d]/g, "")}` },
    { icon: Linkedin, label: "LinkedIn", value: "Vishal Kumar", href: profile.linkedin, external: true },
    { icon: Github, label: "GitHub", value: "codervishalkashyap", href: profile.github, external: true },
  ];

  return (
    <section id="contact" className="section">
      <div className="container">
        <SectionHeading
          eyebrow="06 — Contact"
          title="Let's Work Together"
          subtitle="I'm open to fresher Software Developer and Full Stack Developer opportunities. Drop me a message."
        />

        <div className="contact__grid">
          <Reveal className="contact__info">
            {links.map(({ icon: Icon, label, value, href, external }) => (
              <a
                key={label}
                href={href}
                className="glass contact-link"
                {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
              >
                <span className="contact-link__icon">
                  <Icon size={20} aria-hidden="true" />
                </span>
                <span>
                  <span className="contact-link__label">{label}</span>
                  <span className="contact-link__value">{value}</span>
                </span>
              </a>
            ))}
            <p className="contact__loc">
              <MapPin size={16} aria-hidden="true" /> {profile.location}
            </p>
          </Reveal>

          <Reveal delay={0.1}>
            <form className="glass contact-form" onSubmit={handleSubmit}>
              <label htmlFor="name">Name</label>
              <input id="name" name="name" type="text" required autoComplete="name" value={form.name} onChange={onChange} placeholder="Your name" />

              <label htmlFor="email">Email</label>
              <input id="email" name="email" type="email" required autoComplete="email" value={form.email} onChange={onChange} placeholder="you@company.com" />

              <label htmlFor="message">Message</label>
              <textarea id="message" name="message" rows="5" required value={form.message} onChange={onChange} placeholder="How can I help you?" />

              <button type="submit" className="btn btn--primary">
                <Send size={16} aria-hidden="true" /> Send Message
              </button>
              <p className="form-note" role="status">
                {sent
                  ? "Opening your email app… if nothing opens, email me directly at the address on the left."
                  : "This opens your email app with the message pre-filled."}
              </p>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
