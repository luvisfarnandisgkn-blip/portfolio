import { useEffect, useState } from "react";
import { FiArrowDownRight, FiArrowUpRight, FiMapPin } from "react-icons/fi";

export default function Hero({ profile }) {
  const [typedTagline, setTypedTagline] = useState("");

  useEffect(() => {
    const tagline = profile.tagline;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setTypedTagline(tagline);
      return undefined;
    }

    let character = 0;
    const typingTimer = window.setInterval(() => {
      character += 1;
      setTypedTagline(tagline.slice(0, character));
      if (character >= tagline.length) window.clearInterval(typingTimer);
    }, 48);
    return () => window.clearInterval(typingTimer);
  }, [profile.tagline]);

  return (
    <section className="hero-section section-wrap reveal" id="home">
      <div className="hero-copy">
        <p className="eyebrow"><span className="eyebrow-line" /> A little about me</p>
        <h1>Hi, I’m <span>{profile.name}</span><b className="hero-period">.</b></h1>
        <p className="hero-tagline"><span>{typedTagline}</span><span className="typing-cursor" aria-hidden="true" /></p>
        <p className="hero-intro">I build things for the web and collect moments along the way. Welcome to my corner of the internet.</p>
        <div className="hero-actions">
          <a className="button button-accent" href="#projects">View projects <FiArrowUpRight /></a>
          <a className="button button-outline" href="#contact">Contact me <FiArrowDownRight /></a>
        </div>
        <p className="hero-location"><FiMapPin /> {profile.location}</p>
      </div>
      <div className="hero-portrait-wrap">
        <div className="portrait-orbit orbit-one" />
        <div className="portrait-orbit orbit-two" />
        <div className="hero-portrait"><img src={profile.portrait} alt={`Portrait of ${profile.name}`} /></div>
        <div className="portrait-note"><span className="note-sparkle">✳</span><span>Curious by nature.<br /><strong>Photographer at heart.</strong></span></div>
        <a className="scroll-cue" href="#about" aria-label="Scroll to about section"><FiArrowDownRight /></a>
      </div>
    </section>
  );
}
