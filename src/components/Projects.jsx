import { motion } from 'framer-motion';
import * as Icons from 'lucide-react';
import { Github, Rocket } from 'lucide-react';
import { projects } from '../data/portfolio';

const getIcon = (name, size = 20) => {
  const Icon = Icons[name] || Icons.Code2;
  return <Icon size={size} />;
};

const Projects = () => (
  <section id="projects" className="section-pad projects-section">
    <div className="container">
      <motion.div
        className="section-heading"
        initial={{ opacity: 0, y: 22 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-120px' }}
      >
        <span className="eyebrow"><Rocket size={16} /> FEATURED PROJECTS</span>
        <h2>Projects That Turn Ideas<br />Into Working Solutions</h2>
      </motion.div>

      <div className="projects-grid">
        {projects.map((project, index) => (
          <motion.article
            key={project.id}
            className="project-card"
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ delay: (index % 3) * 0.06 }}
            whileHover={{ y: -6 }}
          >
            <div className="project-icons">
              {(project.icons || []).slice(0, 4).map((icon) => (
                <span key={icon} className="project-icon">{getIcon(icon)}</span>
              ))}
            </div>

            <span className="project-category">{project.category}</span>
            <h3 className="project-title">{project.title}</h3>
            <p className="project-description">{project.description}</p>

            <div className="project-tech">
              {project.technologies.map((tech) => (
                <span key={tech} className="tech-badge">{tech}</span>
              ))}
            </div>

            <div className="project-actions">
              {project.github && (
                <a href={project.github} target="_blank" rel="noreferrer" className="project-button">
                  <Github size={16} />
                  GitHub
                </a>
              )}
              {project.demo && (
                <a href={project.demo} target="_blank" rel="noreferrer" className="project-button">
                  <Rocket size={16} />
                  Live Demo
                </a>
              )}
            </div>
          </motion.article>
        ))}
      </div>
    </div>
  </section>
);

export default Projects;
