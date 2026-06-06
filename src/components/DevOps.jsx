import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import {
  Activity,
  Cloud,
  Container,
  GitBranch,
  LayoutDashboard,
  Network,
  Server,
  ShieldCheck,
  ShipWheel,
  Terminal,
  Workflow,
} from 'lucide-react';
import { devopsCommands, devopsPipeline, devopsSkills, projects } from '../data/portfolio';

const iconMap = {
  Docker: Container,
  Kubernetes: ShipWheel,
  Linux: Terminal,
  Git: GitBranch,
  'GitHub Actions': Workflow,
  Jenkins: Workflow,
  Nginx: Server,
  AWS: Cloud,
  Azure: Cloud,
  Terraform: Network,
  Ansible: Workflow,
  Prometheus: Activity,
  Grafana: LayoutDashboard,
};

const nodes = [
  { label: 'Repo', icon: GitBranch, x: 14, y: 50 },
  { label: 'CI', icon: Workflow, x: 36, y: 26 },
  { label: 'Registry', icon: Container, x: 58, y: 50 },
  { label: 'Cloud', icon: Cloud, x: 80, y: 28 },
  { label: 'Monitor', icon: Activity, x: 74, y: 76 },
  { label: 'Cluster', icon: Server, x: 34, y: 78 },
];

const DevOps = () => {
  const [commandIndex, setCommandIndex] = useState(0);
  const [typedCommand, setTypedCommand] = useState('');

  useEffect(() => {
    const command = devopsCommands[commandIndex];
    const timer = window.setTimeout(() => {
      if (typedCommand.length < command.length) {
        setTypedCommand(command.slice(0, typedCommand.length + 1));
      } else {
        window.setTimeout(() => {
          setTypedCommand('');
          setCommandIndex((index) => (index + 1) % devopsCommands.length);
        }, 1100);
      }
    }, typedCommand.length < command.length ? 62 : 120);

    return () => window.clearTimeout(timer);
  }, [commandIndex, typedCommand]);

  const devopsProject = projects.find((project) => project.title === 'DevOps Learning Lab');

  return (
    <section id="devops" className="section-pad devops-section">
      <div className="container">
        <motion.div
          className="section-heading wide"
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-120px' }}
        >
          <span className="eyebrow"><Cloud size={16} /> DevOps & Cloud Engineering</span>
          <h2>Operational thinking layered onto full-stack engineering.</h2>
          <p>Hands-on DevOps learning focused on containers, CI/CD, Linux, cloud deployment, infrastructure automation, and practical observability.</p>
        </motion.div>

        <div className="devops-layout">
          <motion.div
            className="glass-card topology-card"
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-120px' }}
          >
            <div className="card-heading"><Network size={20} /> Cloud Architecture Topology</div>
            <div className="topology-map">
              <svg viewBox="0 0 100 100" aria-hidden="true">
                <path d="M14 50 C28 22, 42 18, 58 50 S68 88, 74 76" />
                <path d="M36 26 C50 16, 68 16, 80 28" />
                <path d="M34 78 C46 72, 62 70, 74 76" />
                <path d="M58 50 C65 36, 72 31, 80 28" />
              </svg>
              {nodes.map(({ label, icon: Icon, x, y }, index) => (
                <motion.div
                  className="infra-node"
                  style={{ left: `${x}%`, top: `${y}%` }}
                  key={label}
                  animate={{ y: [0, -7, 0], boxShadow: ['0 0 16px rgba(0,212,255,.22)', '0 0 34px rgba(0,212,255,.5)', '0 0 16px rgba(0,212,255,.22)'] }}
                  transition={{ duration: 3.4, delay: index * 0.25, repeat: Infinity }}
                >
                  <Icon size={19} />
                  <span>{label}</span>
                </motion.div>
              ))}
              <span className="packet packet-one" />
              <span className="packet packet-two" />
              <span className="packet packet-three" />
            </div>
          </motion.div>

          <motion.div
            className="glass-card terminal-widget"
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-120px' }}
          >
            <div className="terminal-top">
              <span />
              <span />
              <span />
              <strong>infra-shell</strong>
            </div>
            <div className="terminal-body">
              <p>$ {typedCommand}<i /></p>
              <small>rotating DevOps commands</small>
            </div>
          </motion.div>
        </div>

        <div className="devops-grid">
          <motion.div
            className="glass-card pipeline-card"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-120px' }}
          >
            <div className="card-heading"><Workflow size={20} /> DevOps Pipeline Visualization</div>
            <div className="pipeline-flow">
              {devopsPipeline.map((step, index) => (
                <div className="pipeline-step-wrap" key={step}>
                  <motion.div
                    className="pipeline-step"
                    animate={{ borderColor: ['rgba(255,255,255,.18)', 'rgba(0,212,255,.78)', 'rgba(255,255,255,.18)'] }}
                    transition={{ duration: 2.6, delay: index * 0.18, repeat: Infinity }}
                  >
                    <span>{String(index + 1).padStart(2, '0')}</span>
                    {step}
                  </motion.div>
                  {index < devopsPipeline.length - 1 && <div className="pipeline-arrow" />}
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            className="glass-card devops-skills-card"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-120px' }}
            transition={{ delay: 0.08 }}
          >
            <div className="card-heading"><Terminal size={20} /> DevOps & Cloud Skills</div>
            <div className="devops-skill-cloud">
              {devopsSkills.map((skill) => {
                const Icon = iconMap[skill] || Server;
                return (
                  <motion.div key={skill} className="devops-skill-chip" whileHover={{ y: -5, scale: 1.03 }}>
                    <Icon size={18} />
                    <span>{skill}</span>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>

          {devopsProject && (
            <motion.article
              className="glass-card devops-project-card"
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-120px' }}
              transition={{ delay: 0.14 }}
            >
              <div className="project-icons">
                <span><Server size={22} /></span>
                <span><Cloud size={22} /></span>
                <span><Terminal size={22} /></span>
                <span><Container size={22} /></span>
              </div>
              <h3>{devopsProject.title}</h3>
              <p>{devopsProject.description}</p>
              <div className="tech-list">
                {devopsProject.technologies.map((tech) => (
                  <span key={tech}>{tech}</span>
                ))}
              </div>
            </motion.article>
          )}

          <motion.div
            className="glass-card monitoring-card"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-120px' }}
            transition={{ delay: 0.2 }}
          >
            <div className="card-heading"><ShieldCheck size={20} /> Infrastructure Signals</div>
            <div className="monitor-lines">
              {['container health', 'deployment status', 'security checks', 'logs and metrics'].map((item, index) => (
                <div key={item}>
                  <span>{item}</span>
                  <motion.i
                    initial={{ width: '24%' }}
                    whileInView={{ width: `${58 + index * 9}%` }}
                    viewport={{ once: true }}
                    transition={{ duration: 1, delay: index * 0.12 }}
                  />
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default DevOps;
