import { FiArrowUp, FiGithub, FiInstagram, FiLinkedin } from "react-icons/fi";
import profile from "../data/profile.js";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-inner">
        <a className="brand footer-brand" href="#home">
          <span className="brand-mark" aria-hidden="true">p.</span>
          <span>photo<span className="brand-highlight">poli</span></span>
        </a>
        <p>Made with curiosity by {profile.name}.</p>
        <div className="footer-links">
          <a href={profile.contact.github} target="_blank" rel="noreferrer" aria-label="GitHub"><FiGithub /></a>
          <a href={profile.contact.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn"><FiLinkedin /></a>
          <a href={profile.contact.instagram} target="_blank" rel="noreferrer" aria-label="Instagram"><FiInstagram /></a>
        </div>
        <a className="back-to-top" href="#home">Back to top <FiArrowUp /></a>
        <span className="copyright">© {new Date().getFullYear()} {profile.name}</span>
      </div>
    </footer>
  );
}
