import React from 'react';
import { links } from '../config/links';
import { GitBranch } from 'lucide-react';

export const Footer = () => {
  return (
    <footer 
      style={{
        borderTop: '1px solid hsl(var(--border))',
        backgroundColor: 'hsl(var(--background-alt) / 0.5)',
        padding: '3rem 0',
        fontSize: '0.85rem',
        color: 'hsl(var(--foreground-muted))',
        textAlign: 'left'
      }}
    >
      <div className="container" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '2rem' }}>
        {/* Info panel */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
          <span style={{ fontWeight: 700, color: 'hsl(var(--foreground))', fontSize: '1rem' }}>{links.name}</span>
          <p style={{ maxWidth: '300px', fontSize: '0.775rem' }}>
            B.Tech CSE (AI) Student & Full Stack Developer. Bridging smart interfaces and solid engineering.
          </p>
          <span style={{ fontSize: '0.725rem', marginTop: '0.5rem' }}>
            © {new Date().getFullYear()} Kaveri Doye. All rights reserved.
          </span>
        </div>

        {/* Navigation anchors */}
        <div style={{ display: 'flex', gap: '2rem', flexWrap: 'wrap' }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
            <span className="mono-font" style={{ fontSize: '0.75rem', fontWeight: 600, color: 'hsl(var(--foreground))' }}>INDEX</span>
            <a href="#about" style={{ color: 'inherit', textDecoration: 'none' }} className="btn-secondary:hover">01. Profile</a>
            <a href="#skills" style={{ color: 'inherit', textDecoration: 'none' }} className="btn-secondary:hover">02. Stack</a>
            <a href="#projects" style={{ color: 'inherit', textDecoration: 'none' }} className="btn-secondary:hover">03. Projects</a>
            <a href="#timeline" style={{ color: 'inherit', textDecoration: 'none' }} className="btn-secondary:hover">04. Timeline</a>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
            <span className="mono-font" style={{ fontSize: '0.75rem', fontWeight: 600, color: 'hsl(var(--foreground))' }}>NETWORKS</span>
            <a href={links.linkedin} target="_blank" rel="noopener noreferrer" style={{ color: 'inherit', textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
              <svg viewBox="0 0 24 24" width="12" height="12" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-linkedin"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path><circle cx="4" cy="4" r="2"></circle><rect width="4" height="12" x="2" y="9"></rect></svg>
              <span>LinkedIn</span>
            </a>
            <a href={links.github} target="_blank" rel="noopener noreferrer" style={{ color: 'inherit', textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
              <svg viewBox="0 0 24 24" width="12" height="12" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-github"><path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"></path><path d="M9 18c-4.51 2-5-2-7-2"></path></svg>
              <span>GitHub</span>
            </a>
            <a href={links.leetcode} target="_blank" rel="noopener noreferrer" style={{ color: 'inherit', textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
              <span className="mono-font" style={{ fontSize: '11px', fontWeight: 'bold' }}>LC</span>
              <span>LeetCode</span>
            </a>
          </div>
        </div>

        {/* Engineering log note */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.35rem', alignItems: 'flex-end', textAlign: 'right' }}>
          <span className="mono-font" style={{ fontSize: '0.7rem', display: 'flex', alignItems: 'center', gap: '0.25rem', color: 'hsl(var(--accent-green))' }}>
            <GitBranch size={12} />
            <span>deployment: production</span>
          </span>
          <span style={{ fontSize: '0.725rem' }}>Built using React, Vite & Vercel.</span>
          <span className="mono-font" style={{ fontSize: '0.65rem' }}>v1.0.0-rev_c42a</span>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
