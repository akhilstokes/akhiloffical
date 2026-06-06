import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Code2, Download, Mail } from 'lucide-react';
import { contact, hero, resumeUrl } from '../data/portfolio';

function tryDownloadResume(href, filename) {
  try {
    const anchor = document.createElement('a');
    anchor.href = href;
    if (filename) anchor.download = filename;
    anchor.rel = 'noopener noreferrer';
    anchor.target = '_blank';
    document.body.appendChild(anchor);
    anchor.click();
    anchor.remove();
  } catch {
    window.open(href, '_blank', 'noopener,noreferrer');
  }
}

const typewriterText = [
  'Full Stack Developer',
  'Cybersecurity Enthusiast',
  'DevOps Enthusiast',
  'AI & Machine Learning Developer',
  'IoT Innovator',
];

const Hero = () => {
  const [displayText, setDisplayText] = useState('');
  const [textIndex, setTextIndex] = useState(0);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const current = typewriterText[textIndex];
    const delay = deleting ? 34 : 72;

    const timer = window.setTimeout(() => {
      if (!deleting && displayText.length < current.length) {
        setDisplayText(current.slice(0, displayText.length + 1));
        return;
      }
      if (!deleting && displayText.length === current.length) {
        window.setTimeout(() => setDeleting(true), 1100);
        return;
      }
      if (deleting && displayText.length > 0) {
        setDisplayText(displayText.slice(0, -1));
        return;
      }
      setDeleting(false);
      setTextIndex((index) => (index + 1) % typewriterText.length);
    }, delay);

    return () => window.clearTimeout(timer);
  }, [deleting, displayText, textIndex]);

  return (
    <section id="home" className="hero-section section-pad">
      <div className="container hero-grid">
        <motion.div
          className="hero-copy"
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, ease: 'easeOut' }}
        >
          <h1 className="hero-name">
            <span className="hero-name__inner">{hero.name}</span>
          </h1>

          <div className="typewriter" aria-live="polite">
            <span>{displayText}</span>
            <i />
          </div>

          <p className="hero-title">{hero.title}</p>
          <p className="hero-tagline">{hero.tagline}</p>

          <div className="hero-actions">
            <motion.a whileHover={{ y: -3 }} whileTap={{ scale: 0.98 }} className="neon-button primary" href="#projects">
              <Code2 size={18} />
              View Projects
              <ArrowRight size={16} />
            </motion.a>
            <motion.a
              whileHover={{ y: -3 }}
              whileTap={{ scale: 0.98 }}
              className="neon-button"
              href={resumeUrl}
              download="Akhil_NK_Tech_Resume.pdf"
              onClick={(e) => {
                e.preventDefault();
                tryDownloadResume(resumeUrl, 'Akhil_NK_Tech_Resume.pdf');
              }}
              rel="noreferrer"
            >
              <Download size={18} />
              Download Resume
            </motion.a>
            <motion.a whileHover={{ y: -3 }} whileTap={{ scale: 0.98 }} className="neon-button ghost" href="#contact">
              <Mail size={18} />
              Contact Me
            </motion.a>
          </div>

          <div className="hero-socials">
            <a href={contact.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
            <a href={`mailto:${contact.email}`}>Email</a>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;



