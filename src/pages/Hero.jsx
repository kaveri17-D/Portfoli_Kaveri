import React from 'react';
import { Badge } from '../components/Badge';
import { ArrowRight, Download, Mail } from 'lucide-react';
import { motion } from 'framer-motion';
import { links } from '../config/links';

export const Hero = () => {
  return (
    <section className="section" style={{ display: 'flex', alignItems: 'center', minHeight: '85vh', borderBottom: '1px solid hsl(var(--border))', paddingTop: '8rem', paddingBottom: '5rem' }}>
      <div className="grid-mesh"></div>
      <div 
        style={{
          position: 'absolute',
          top: '20%',
          right: '15%',
          width: '350px',
          height: '350px',
          borderRadius: '50%',
          background: 'radial-gradient(circle, hsl(var(--primary) / 0.08) 0%, transparent 70%)',
          pointerEvents: 'none',
          zIndex: 0
        }}
      ></div>

      <div className="container" style={{ position: 'relative', zIndex: 1, textAlign: 'left' }}>
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem', maxWidth: '800px' }}
        >
          {/* Status Badge */}
          <div>
            <Badge text="Open to Software Development Internships" />
          </div>

          {/* Heading */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
            <h1 
              style={{
                fontSize: 'clamp(2.5rem, 6vw, 4.25rem)',
                fontWeight: 800,
                letterSpacing: '-0.04em',
                lineHeight: 1.1,
                color: 'hsl(var(--foreground))'
              }}
            >
              Kaveri Doye
            </h1>
            <p 
              className="mono-font"
              style={{
                fontSize: 'clamp(1rem, 2vw, 1.35rem)',
                color: 'hsl(var(--primary))',
                fontWeight: 500
              }}
            >
              B.Tech CSE (AI) Student | Full Stack Developer
            </p>
          </div>

          {/* Introduction */}
          <p 
            style={{
              fontSize: 'clamp(1rem, 1.5vw, 1.15rem)',
              color: 'hsl(var(--foreground-muted))',
              lineHeight: 1.6,
              maxWidth: '680px'
            }}
          >
            I build functional, user-focused digital products and solve complex problems. Currently pursuing my B.Tech in Computer Science with a specialization in Artificial Intelligence, I bridge engineering discipline and modern design system practices to write clean, production-ready code.
          </p>

          {/* CTA Buttons */}
          <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', marginTop: '1rem' }}>
            <a href="#projects" className="btn btn-primary" style={{ gap: '0.35rem' }}>
              <span>View Projects</span>
              <ArrowRight size={16} />
            </a>
            <a 
              href={links.resume} 
              download="KaveriDoye_Resume.pdf"
              className="btn btn-secondary" 
              style={{ gap: '0.35rem' }}
            >
              <Download size={16} />
              <span>Download Resume</span>
            </a>
            <a href="#contact" className="btn btn-secondary" style={{ gap: '0.35rem' }}>
              <Mail size={16} />
              <span>Contact Me</span>
            </a>
          </div>

          {/* Core Profile Links (For recruiter shortcuts) */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginTop: '2rem', borderTop: '1px solid hsl(var(--border))', paddingTop: '1.5rem' }}>
            <span className="mono-font" style={{ fontSize: '0.75rem', color: 'hsl(var(--foreground-muted))', textTransform: 'uppercase' }}>Workflow Links:</span>
            <div style={{ display: 'flex', gap: '0.75rem' }}>
              <a href={links.github} target="_blank" rel="noopener noreferrer" className="btn btn-secondary btn-sm" style={{ padding: '0.35rem 0.75rem', fontSize: '0.75rem', gap: '0.25rem', display: 'inline-flex', alignItems: 'center' }}>
                <svg viewBox="0 0 24 24" width="12" height="12" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-github"><path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"></path><path d="M9 18c-4.51 2-5-2-7-2"></path></svg>
                <span>GitHub</span>
              </a>
              <a href={links.linkedin} target="_blank" rel="noopener noreferrer" className="btn btn-secondary btn-sm" style={{ padding: '0.35rem 0.75rem', fontSize: '0.75rem', gap: '0.25rem', display: 'inline-flex', alignItems: 'center' }}>
                <svg viewBox="0 0 24 24" width="12" height="12" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-linkedin"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path><circle cx="4" cy="4" r="2"></circle><rect width="4" height="12" x="2" y="9"></rect></svg>
                <span>LinkedIn</span>
              </a>
              <a href={links.leetcode} target="_blank" rel="noopener noreferrer" className="btn btn-secondary btn-sm" style={{ padding: '0.35rem 0.75rem', fontSize: '0.75rem', gap: '0.25rem' }}>
                <span className="mono-font" style={{ fontWeight: 'bold' }}>LC</span>
                <span>LeetCode</span>
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
