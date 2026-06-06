import { useEffect } from 'react';
import Navigation from './components/Navigation';
import Hero from './components/Hero';
import About from './components/About';
import Projects from './components/Projects';
import Skills from './components/Skills';
import Experience from './components/Experience';

import Contact from './components/Contact';
import Footer from './components/Footer';




const CyberBackground = () => (
  <div className="cyber-background" aria-hidden="true">
    <div className="grid-plane grid-plane-back" />
    <div className="grid-plane grid-plane-floor" />
    <div className="circuit-layer" />
    <div className="scanline" />
    <div className="particle-field">
      {Array.from({ length: 34 }).map((_, index) => (
        <span
          key={index}
          className="particle"
          style={{
            '--x': `${(index * 29) % 100}%`,
            '--y': `${(index * 47) % 100}%`,
            '--delay': `${(index % 9) * 0.55}s`,
            '--duration': `${7 + (index % 8)}s`,
          }}
        />
      ))}
    </div>
    <div className="code-symbols">
      {['</>', '{}', '01', 'AI', 'API', 'IoT', 'CI', 'CD'].map((symbol, index) => (
        <span
          key={symbol}
          style={{
            '--x': `${12 + index * 15}%`,
            '--y': `${16 + ((index * 19) % 62)}%`,
            '--delay': `${index * 0.8}s`,
          }}
        >
          {symbol}
        </span>
      ))}
    </div>
    <div className="server-node-layer">
      {Array.from({ length: 7 }).map((_, index) => (
        <span
          key={index}
          className="server-node-bg"
          style={{
            '--x': `${8 + ((index * 17) % 86)}%`,
            '--y': `${18 + ((index * 23) % 68)}%`,
            '--delay': `${index * 0.45}s`,
          }}
        />
      ))}
    </div>
    <div className="floating-terminal-layer">
      {['deploy', 'logs', 'pods'].map((label, index) => (
        <span
          key={label}
          className="floating-terminal-bg"
          style={{
            '--x': `${14 + index * 31}%`,
            '--y': `${24 + ((index * 27) % 54)}%`,
            '--delay': `${index * 0.7}s`,
          }}
        >
          $ {label}
        </span>
      ))}
    </div>
  </div>
);

function App() {
  useEffect(() => {
    document.documentElement.style.scrollBehavior = 'smooth';
  }, []);

  return (
    <div className="app-shell">
      <CyberBackground />
      <Navigation />
      <main>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Experience />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}

export default App;
