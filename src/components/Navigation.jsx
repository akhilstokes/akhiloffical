import { useEffect, useState } from 'react';
import { Download, Github, Linkedin, Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { contact, resumeUrl } from '../data/portfolio';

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

const navItems = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Projects', href: '#projects' },
  { label: 'Skills', href: '#skills' },
  { label: 'Experience', href: '#experience' },

  { label: 'Education', href: '#education' },
  { label: 'Contact', href: '#contact' },
];

const Navigation = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [active, setActive] = useState('home');
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const sections = navItems.map((item) => item.href.slice(1));

    const handleScroll = () => {
      setScrolled(window.scrollY > 24);
      const current = sections.findLast((id) => {
        const element = document.getElementById(id);
        return element && element.getBoundingClientRect().top <= 150;
      });
      if (current) setActive(current);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const closeMenu = () => setIsOpen(false);

  return (
    <motion.nav
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.65, ease: 'easeOut' }}
      className={`navbar ${scrolled ? 'navbar-scrolled' : ''}`}
    >
      <div className="nav-inner">
        <a className="nav-logo" href="#home" aria-label="Akhil N K home">
          <span className="logo-mark">AK</span>
          <span>Akhil N K</span>
        </a>

        <div className="nav-links" aria-label="Primary navigation">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className={active === item.href.slice(1) ? 'active' : ''}
            >
              {item.label}
            </a>
          ))}
        </div>

        <div className="nav-actions">
          <a className="icon-button" href={contact.github} target="_blank" rel="noreferrer" aria-label="GitHub">
            <Github size={18} />
          </a>
          <a className="icon-button" href={contact.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn">
            <Linkedin size={18} />
          </a>
          <a
            className="resume-button"
            href={resumeUrl}
            download="Akhil_NK_Tech_Resume.pdf"
            onClick={(e) => {
              e.preventDefault();
              tryDownloadResume(resumeUrl, 'Akhil_NK_Tech_Resume.pdf');
            }}
            rel="noreferrer"
          >
            <Download size={16} />
            Resume
          </a>
          <button
            className="menu-button"
            type="button"
            onClick={() => setIsOpen((value) => !value)}
            aria-label="Toggle menu"
            aria-expanded={isOpen}
          >
            {isOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            className="mobile-panel"
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.2 }}
          >
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className={active === item.href.slice(1) ? 'active' : ''}
                onClick={closeMenu}
              >
                {item.label}
              </a>
            ))}
            <a
              className="resume-button mobile-resume"
              href={resumeUrl}
              download="Akhil_NK_Tech_Resume.pdf"
              onClick={(e) => {
                e.preventDefault();
                tryDownloadResume(resumeUrl, 'Akhil_NK_Tech_Resume.pdf');
              }}
              rel="noreferrer"
            >
              <Download size={16} />
              Download Resume
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
};

export default Navigation;
