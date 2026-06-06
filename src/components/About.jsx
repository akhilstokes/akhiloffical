import { motion } from 'framer-motion';
import { Brain, Code2, Cpu, GraduationCap, Shield } from 'lucide-react';
import { achievements, education, hero, aboutExpertise } from '../data/portfolio';
import ExpertiseGraph from './ExpertiseGraph';


const floatIcons = [
  { icon: Code2, label: 'Full Stack' },
  { icon: Shield, label: 'Security' },
  { icon: Brain, label: 'AI / ML' },
  { icon: Cpu, label: 'IoT' },
];

const About = () => (
  <>
    <section id="about" className="section-pad about-section">
      <div className="container">
        <motion.div
          className="section-heading"
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-120px' }}
        >
          <span className="eyebrow"><Code2 size={16} /> About Me</span>
        </motion.div>

        <div className="about-section split-layout">
          <motion.div
            className="about-graph-card"
            initial={{ opacity: 0, y: 26 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-120px' }}
            transition={{ duration: 0.65 }}
          >
            <div className="about-graph">
              <ExpertiseGraph />
            </div>
          </motion.div>

          <motion.div
            className="glass-card about-card"
            initial={{ opacity: 0, y: 26 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-120px' }}
            transition={{ duration: 0.65 }}
          >
            <div className="about-content">
              <h3 className="about-name">Akhil</h3>
              
              <div className="about-expertise-list">
                {aboutExpertise.map((item) => (
                  <div key={item} className="expertise-bullet">
                    <span className="bullet-dot">•</span>
                    <span>{item}</span>
                  </div>
                ))}
              </div>

              <p className="about-description">{hero.about}</p>
            </div>

            <div className="floating-tech">
              {floatIcons.map(({ icon: Icon, label }) => (
                <motion.div key={label} whileHover={{ y: -6, scale: 1.03 }} className="tech-chip">
                  <Icon size={20} />
                  <span>{label}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>

    <section id="education" className="section-pad education-section">
      <div className="container">
        <motion.div
          className="section-heading"
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-120px' }}
        >
          <span className="eyebrow"><GraduationCap size={16} /> EDUCATION</span>
          <h2>Education & Achievements</h2>
        </motion.div>

        <div className="education-grid">
          <div className="education-timeline">
            {education.map((item, index) => (
              <motion.article
                key={item.degree}
                className="education-card"
                initial={{ opacity: 0, x: -24 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: '-120px' }}
                transition={{ delay: index * 0.08 }}
              >
                <div className="education-header">
                  <div className="education-info">
                    <h3>{item.degree}</h3>
                    <p className="institution">{item.institution}</p>
                    <p className="location">{item.location}</p>
                  </div>
                  <div className="score-badge">{item.score}</div>
                </div>
                {item.highlights && (
                  <div className="education-highlights">
                    {item.highlights.map((highlight) => (
                      <div key={highlight} className="highlight-item">
                        <span className="bullet">•</span>
                        {highlight}
                      </div>
                    ))}
                  </div>
                )}
              </motion.article>
            ))}
          </div>

          <motion.div
            className="achievement-grid"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-120px' }}
            transition={{ delay: 0.16 }}
          >
            {achievements.map((achievement) => (
              <motion.div
                key={achievement}
                className="achievement-card"
                whileHover={{ y: -6, scale: 1.02 }}
                transition={{ duration: 0.25 }}
              >
                <div className="achievement-content">
                  {achievement.includes("Principal's") && "🏆"}
                  {achievement.includes("NASA") && "🚀"}
                  {achievement.includes("NPTEL") && "📜"}
                  {achievement.includes("Council") && "👥"}
                </div>
                <p>{achievement}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  </>
);

export default About;

