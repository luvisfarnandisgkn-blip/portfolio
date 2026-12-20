import { useState } from "react";
import { FiArrowUpRight, FiGithub, FiInstagram, FiLinkedin, FiSend } from "react-icons/fi";

const socialIcons = {
  github: FiGithub,
  linkedin: FiLinkedin,
  instagram: FiInstagram,
};

export default function Contact({ profile }) {
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", message: "" });

  const updateForm = (event) => {
    setSubmitted(false);
    setForm((current) => ({ ...current, [event.target.name]: event.target.value }));
  };
  const handleSubmit = (event) => {
    event.preventDefault();
    setSubmitted(true);
    setForm({ name: "", email: "", message: "" });
  };

  return (
    <section className="contact-section reveal" id="contact">
      <div className="section-wrap contact-inner">
        <div className="section-kicker"><span>05</span><span className="kicker-rule" /><span>Say hello</span></div>
        <div className="contact-grid">
          <div className="contact-copy">
            <p className="eyebrow">Have a good one in mind?</p>
            <h2>Let’s make<br />something <em>matter.</em></h2>
            <p className="contact-description">Have a question, an idea, or just want to say hi? My inbox is always open.</p>
            <a className="contact-email" href={`mailto:${profile.contact.email}`}>{profile.contact.email} <FiArrowUpRight /></a>
            <div className="social-links" aria-label="Social profiles">
              {Object.entries(socialIcons).map(([name, Icon]) => (
                <a key={name} href={profile.contact[name]} target="_blank" rel="noreferrer" aria-label={name}>
                  <Icon /><span>{name}</span><FiArrowUpRight className="social-arrow" />
                </a>
              ))}
            </div>
          </div>
          <form className="contact-form" onSubmit={handleSubmit}>
            <label htmlFor="contact-name">Your name</label>
            <input id="contact-name" name="name" value={form.name} onChange={updateForm} placeholder="What should I call you?" required />
            <label htmlFor="contact-email">Email address</label>
            <input id="contact-email" name="email" type="email" value={form.email} onChange={updateForm} placeholder="you@example.com" required />
            <label htmlFor="contact-message">Your message</label>
            <textarea id="contact-message" name="message" value={form.message} onChange={updateForm} placeholder="Tell me a little about it..." rows="4" required />
            {submitted && <p className="form-feedback" role="status">Thanks for reaching out! This demo keeps your message on this page and does not send it.</p>}
            <button className="button button-accent form-submit" type="submit">Send a message <FiSend /></button>
            <p className="form-note">Local demo form · no data is sent or stored</p>
          </form>
        </div>
      </div>
    </section>
  );
}
