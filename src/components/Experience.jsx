import { motion } from 'framer-motion';
import { Briefcase, CheckCircle2 } from 'lucide-react';
import { experience } from '../data/portfolio';

const Experience = () => (
  <section id="experience" className="section-pad experience-section">
    <div className="container">
      <motion.div
        className="section-heading"
        initial={{ opacity: 0, y: 22 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-120px' }}
      >
        <span className="eyebrow"><Briefcase size={16} /> EXPERIENCE</span>
        <h2>Professional Experience</h2>
      </motion.div>

      <div className="experience-wrapper">
        {experience.map((role, index) => (
          <motion.article
            className="experience-card"
            key={`${role.company}-${role.position}`}
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-120px' }}
            transition={{ delay: index * 0.08 }}
            whileHover={{ y: -6 }}
          >
            <div className="experience-header">
              <h3 className="position-title">{role.position}</h3>
              <p className="company-name">{role.company}</p>
            </div>

            <div className="internship-badge">Full-Time Internship</div>

            <div className="experience-tech">
              {role.technologies?.map((tech) => (
                <span key={tech} className="tech-badge-exp">{tech}</span>
              )) || (
                <>
                  <span className="tech-badge-exp">Node.js</span>
                  <span className="tech-badge-exp">Express.js</span>
                  <span className="tech-badge-exp">MongoDB</span>
                  <span className="tech-badge-exp">REST APIs</span>
                  <span className="tech-badge-exp">Postman</span>
                </>
              )}
            </div>

            <div className="experience-responsibilities">
              {role.responsibilities.map((item) => (
                <div key={item} className="responsibility-item">
                  <CheckCircle2 size={18} className="check-icon" />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </motion.article>
        ))}
      </div>
    </div>
  </section>
);

export default Experience;
