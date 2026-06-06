import { ArrowUp, Github, Linkedin, Mail } from 'lucide-react';
import { contact } from '../data/portfolio';

const Footer = () => (
  <footer className="site-footer">
    <div className="container footer-inner">
      <div>
        <strong>Akhil N K</strong>
        <p>Full Stack Developer | Cybersecurity Enthusiast | AI & IoT Builder</p>
      </div>
      <div className="footer-links">
        <a href={contact.github} target="_blank" rel="noreferrer" aria-label="GitHub"><Github size={18} /></a>
        <a href={contact.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn"><Linkedin size={18} /></a>
        <a href={`mailto:${contact.email}`} aria-label="Email"><Mail size={18} /></a>
        <button type="button" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} aria-label="Back to top">
          <ArrowUp size={18} />
        </button>
      </div>
    </div>
  </footer>
);

export default Footer;
