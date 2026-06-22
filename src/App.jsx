import React from 'react';
import { ThemeProvider } from './context/ThemeContext';
import { Navbar } from './components/Navbar';
import { Hero } from './pages/Hero';
import { About } from './pages/About';
import { Skills } from './pages/Skills';
import { InternHQ } from './pages/InternHQ';
import { ProjectCard } from './components/ProjectCard';
import { TimelineSection } from './pages/TimelineSection';
import { Contact } from './pages/Contact';
import { Footer } from './pages/Footer';

const SECONDARY_PROJECTS = [
  {
    title: "SheLeads India",
    timeline: "May 2026 - Present",
    description: "Designed a platform promoting women's financial independence through mentorship, skill development, micro-opportunities, and financial literacy resources.",
    tags: ["React", "Vite", "CSS Grid", "LocalStorage"],
    features: [
      "Mentorship pairing module connecting students with experienced industry leads",
      "Micro-earning opportunities feed supporting remote data-entry and tagging",
      "Custom financial calculators mapping budget targets and compound growth parameters"
    ],
    learnings: "Understood the layout design systems needed for screen-readers and responsive panels. I focused on semantic structure to guarantee accessibility targets (WCAG Compliance) are met.",
    linksObj: {
      github: "https://github.com/kaveri17-D"
    }
  },
  {
    title: "Chanakya",
    timeline: "Sep 2025 - Present",
    description: "Developed the concept of a gamified learning platform for rural students featuring multilingual support, offline accessibility, and AI-powered personalization.",
    tags: ["AI Prototyping", "React", "LocalStorage", "Python"],
    features: [
      "Offline-first sync manager storing progress caches locally during power outages",
      "AI-driven personalization modifying learning difficulty dynamically based on logs",
      "Multilingual audio translation hooks bridging local Indian dialects with B.Tech math terms"
    ],
    learnings: "Conducted user research and requirement gathering mapping Smart India Hackathon problem statements. Learned how to scale gamification mathematics for young learner engagement.",
    linksObj: {
      github: "https://github.com/kaveri17-D"
    }
  }
];

function AppContent() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <About />
        <Skills />
        
        {/* Project Section Wrapper */}
        <div style={{ position: 'relative' }}>
          {/* Flagship centerpiece project */}
          <InternHQ />
          
          {/* Secondary projects segment */}
          <section className="section" style={{ paddingTop: '0', borderBottom: '1px solid hsl(var(--border))' }}>
            <div className="container" style={{ textAlign: 'left' }}>
              <div 
                style={{ 
                  display: 'flex', 
                  alignItems: 'center', 
                  gap: '0.75rem', 
                  borderBottom: '1px solid hsl(var(--border))', 
                  paddingBottom: '1rem',
                  marginBottom: '2rem' 
                }}
              >
                <h3 className="mono-font" style={{ fontSize: '0.875rem', fontWeight: 600, color: 'hsl(var(--foreground-muted))', textTransform: 'uppercase' }}>
                  📂 Additional Engineering Builds
                </h3>
              </div>
              
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '1.5rem' }}>
                {SECONDARY_PROJECTS.map((proj, idx) => (
                  <ProjectCard 
                    key={idx}
                    title={proj.title}
                    timeline={proj.timeline}
                    description={proj.description}
                    tags={proj.tags}
                    features={proj.features}
                    learnings={proj.learnings}
                    linksObj={proj.linksObj}
                  />
                ))}
              </div>
            </div>
          </section>
        </div>

        <TimelineSection />
        <Contact />
      </main>
      <Footer />
    </>
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <AppContent />
    </ThemeProvider>
  );
}
