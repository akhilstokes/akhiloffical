import { motion } from 'framer-motion';
import { Github, Linkedin, Mail, Phone } from 'lucide-react';
import { contact } from '../data/portfolio';

const contactCards = [
  {
    label: '📧 Email',
    value: 'akhilnk239@gmail.com',
    href: `mailto:${contact.email}`,
    icon: Mail,
  },
  {
    label: '📞 Phone',
    value: '+91 7902369904',
    href: `tel:${contact.phone.replace(/\D/g, '')}`,
    icon: Phone,
  },
  {
    label: '💻 GitHub',
    value: 'github.com/akhilstokes',
    href: contact.github,
    icon: Github,
    external: true,
  },
  {
    label: '💼 LinkedIn',
    value: 'linkedin.com/in/akhil-n-k-',
    href: contact.linkedin,
    icon: Linkedin,
    external: true,
  },
];

const Contact = () => (
  <section id="contact" className="section-pad contact-section">
    <div className="container">
      <motion.div
        className="section-heading compact"
        initial={{ opacity: 0, y: 22 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-120px' }}
      >
        <h2>Let&apos;s Connect</h2>
      </motion.div>

      <motion.div
        className="contact-card-grid"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-120px' }}
      >
        {contactCards.map(({ label, value, href, icon: Icon, external }) => (
          <a
            className="glass-card contact-card"
            href={href}
            target={external ? '_blank' : undefined}
            rel={external ? 'noreferrer' : undefined}
            key={label}
          >
            <Icon size={26} />
            <span className="contact-card-label">{label}</span>
            <strong className="contact-card-value">{value}</strong>
          </a>
        ))}
      </motion.div>
    </div>
  </section>
);

export default Contact;

