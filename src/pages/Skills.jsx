import React from 'react';
import { InteractiveTerminal } from '../components/InteractiveTerminal';
import { LearningProgress } from '../components/LearningProgress';
import { Code2, Compass, Layers, Database, Cpu, Wrench } from 'lucide-react';

const SKILLS_DATA = [
  {
    icon: <Code2 size={16} />,
    title: "Languages",
    skills: ["C++ Programming", "C Programming", "Python", "SQL", "JavaScript"]
  },
  {
    icon: <Layers size={16} />,
    title: "Frontend Stack",
    skills: ["HTML5", "CSS3 / Custom Variables", "JavaScript (ES6+)", "React.js", "Vite Bundler"]
  },
  {
    icon: <Compass size={16} />,
    title: "Backend Stack",
    skills: ["Node.js", "Express.js", "REST APIs", "Local Storage integrations"]
  },
  {
    icon: <Database size={16} />,
    title: "Database Engines",
    skills: ["MongoDB", "SQL / Relational DBs"]
  },
  {
    icon: <Cpu size={16} />,
    title: "Machine Learning (AI Specialization)",
    skills: ["ML Fundamentals", "NumPy", "Pandas", "Scikit-learn", "Jupyter Workspace"]
  },
  {
    icon: <Wrench size={16} />,
    title: "Developer Tools & Concepts",
    skills: ["Git version control", "GitHub", "VS Code", "Data Structures & Algorithms", "OOP", "DBMS principles", "Networking basics"]
  }
];

export const Skills = () => {
  return (
    <section id="skills" className="section">
      <div className="container" style={{ textAlign: 'left' }}>
        <span className="section-title-tag">02. Stack</span>
        <h2 className="section-title">Technical Capabilities</h2>
        <p className="section-subtitle">
          Core engineering libraries, databases, and frameworks utilized to solve computational problems and build apps.
        </p>

        <div style={{ display: 'grid', gridTemplateColumns: '1.2fr 1fr', gap: '3rem', alignItems: 'flex-start', marginTop: '1rem' }}>
          {/* Left: Interactive Skills Grid */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '1rem' }}>
            {SKILLS_DATA.map((cat, idx) => (
              <div 
                key={idx} 
                className="card" 
                style={{ 
                  padding: '1.5rem', 
                  display: 'flex', 
                  flexDirection: 'column', 
                  gap: '0.85rem'
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'hsl(var(--primary))' }}>
                  {cat.icon}
                  <h3 style={{ fontSize: '0.95rem', fontWeight: 700 }}>{cat.title}</h3>
                </div>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.35rem' }}>
                  {cat.skills.map((skill, sIdx) => (
                    <span 
                      key={sIdx} 
                      className="mono-font" 
                      style={{ 
                        fontSize: '0.725rem', 
                        padding: '0.15rem 0.5rem', 
                        backgroundColor: 'hsl(var(--background-alt) / 0.8)', 
                        border: '1px solid hsl(var(--border))', 
                        borderRadius: 'var(--border-radius-sm)',
                        color: 'hsl(var(--foreground))'
                      }}
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>

          {/* Right: CLI Terminal & Learning Progress */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
            {/* Terminal mock console */}
            <div>
              <h3 className="mono-font" style={{ fontSize: '0.875rem', fontWeight: 600, color: 'hsl(var(--foreground-muted))', marginBottom: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                🐚 Developer Command Console
              </h3>
              <InteractiveTerminal />
            </div>

            {/* Currently Learning Tracking Dials */}
            <div>
              <h3 className="mono-font" style={{ fontSize: '0.875rem', fontWeight: 600, color: 'hsl(var(--foreground-muted))', marginBottom: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                🚀 Current Focus & Learning Tracks
              </h3>
              <LearningProgress />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;
