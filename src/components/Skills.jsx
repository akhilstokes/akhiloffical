import { motion } from 'framer-motion';
import { Layers3 } from 'lucide-react';
import { skills } from '../data/portfolio';

const skillCategories = [
  { name: 'Frontend Development', skills: skills['Frontend Development'] },
  { name: 'Backend Development', skills: skills['Backend Development'] },
  { name: 'Databases', skills: skills.Databases },
  { name: 'Cybersecurity', skills: skills.Cybersecurity },
  { name: 'AI & Machine Learning', skills: skills['AI & Machine Learning'] },
  { name: 'Internet of Things', skills: skills['Internet of Things'] },
];

const Skills = () => (
  <section id="skills" className="section-pad skills-section">
    <div className="container">
      <motion.div
        className="section-heading"
        initial={{ opacity: 0, y: 22 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-120px' }}
      >
        <span className="eyebrow"><Layers3 size={16} /> TECHNICAL SKILLS</span>
        <h2>Technical Skills</h2>
      </motion.div>

      <div className="skills-grid">
        {skillCategories.map(({ name, skills: categorySkills }, index) => (
          <motion.article
            key={name}
            className="skill-card"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-120px' }}
            transition={{ delay: (index % 6) * 0.06 }}
            whileHover={{ y: -6 }}
          >
            <h3 className="skill-category-title">{name}</h3>
            <div className="skill-badges">
              {categorySkills.map((skill) => (
                <span key={skill} className="skill-badge">{skill}</span>
              ))}
            </div>
          </motion.article>
        ))}
      </div>
    </div>
  </section>
);

export default Skills;
