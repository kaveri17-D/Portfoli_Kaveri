import React from 'react';
import { Code, Lightbulb, Blocks, BrainCircuit, RotateCcw } from 'lucide-react';

const FOCUS_AREAS = [
  {
    icon: <Code size={20} />,
    title: "Full Stack Development",
    desc: "Building clean frontend architectures and integrating robust database management schemas. Proficient in HTML, CSS, JavaScript, React.js, and Node.js."
  },
  {
    icon: <Lightbulb size={20} />,
    title: "Analytical Problem Solving",
    desc: "Strong foundation in Data Structures and Algorithms. Focused on optimized solution times and resolving complex computational blocks."
  },
  {
    icon: <Blocks size={20} />,
    title: "Product Engineering",
    desc: "Engineering applications from specification to staging. Enthusiastic about creating software that is responsive, accessible, and fast."
  },
  {
    icon: <BrainCircuit size={20} />,
    title: "Artificial Intelligence Focus",
    desc: "Pursuing specialized CSE (AI) coursework. Passionate about machine learning fundamentals and deploying intelligent decision-making logic."
  },
  {
    icon: <RotateCcw size={20} />,
    title: "Continuous Synthesis",
    desc: "Committed to expanding tech competency. Actively acquiring containerization capabilities (Docker) and exploring systems optimization."
  }
];

export const About = () => {
  return (
    <section id="about" className="section" style={{ backgroundColor: 'hsl(var(--background-alt) / 0.2)' }}>
      <div className="container" style={{ textAlign: 'left' }}>
        <span className="section-title-tag">01. Profile</span>
        <h2 className="section-title">Professional Background</h2>
        <p className="section-subtitle">
          An engineering student focusing on software development workflows, intelligent systems, and end-to-end product architecture.
        </p>

        <div 
          style={{
            display: 'grid',
            gridTemplateColumns: '1.2fr 2fr',
            gap: '3rem',
            alignItems: 'flex-start',
            marginTop: '1rem'
          }}
        >
          {/* Objective Statement Panel */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
            <div 
              className="glass-panel" 
              style={{ 
                padding: '2rem', 
                borderRadius: 'var(--border-radius-md)', 
                border: '1px solid hsl(var(--border))',
                backgroundColor: 'hsl(var(--card))'
              }}
            >
              <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginBottom: '0.75rem', color: 'hsl(var(--primary))' }}>Mission Statement</h3>
              <p style={{ fontSize: '0.925rem', color: 'hsl(var(--foreground-muted))', lineHeight: 1.6 }}>
                "Motivated B.Tech CSE (AI) student with skills in HTML, CSS, JavaScript, Python, and SQL. Seeking a Full Stack Development internship to gain practical experience, enhance my web development skills, and contribute to real-world projects while learning modern technologies."
              </p>
            </div>
            
            <div style={{ padding: '0 0.5rem', fontSize: '0.85rem', color: 'hsl(var(--foreground-muted))' }}>
              <p style={{ marginBottom: '0.75rem' }}>
                **Location**: Nagpur, Maharashtra, India
              </p>
              <p>
                **Education**: B.Tech CSE (Artificial Intelligence) — Expected Graduation: 2028
              </p>
            </div>
          </div>

          {/* Core Competencies Cards Grid */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '1.25rem' }}>
            {FOCUS_AREAS.map((item, idx) => (
              <div 
                key={idx} 
                className="card" 
                style={{ 
                  display: 'flex', 
                  gap: '1.25rem', 
                  padding: '1.5rem', 
                  alignItems: 'flex-start'
                }}
              >
                <div 
                  style={{ 
                    color: 'hsl(var(--primary))', 
                    backgroundColor: 'hsl(var(--primary) / 0.1)', 
                    padding: '0.6rem', 
                    borderRadius: 'var(--border-radius-sm)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center'
                  }}
                >
                  {item.icon}
                </div>
                <div>
                  <h4 style={{ fontSize: '1rem', fontWeight: 700, marginBottom: '0.25rem' }}>{item.title}</h4>
                  <p style={{ fontSize: '0.85rem', color: 'hsl(var(--foreground-muted))' }}>{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
