import React, { useState, useEffect } from 'react';
import { useTheme } from '../context/ThemeContext';
import { Moon, Sun, Menu, X, Download, Code } from 'lucide-react';
import { links } from '../config/links';

export const Navbar = () => {
  const { toggleTheme, isDark } = useTheme();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { label: "Profile", href: "#about" },
    { label: "Stack", href: "#skills" },
    { label: "Projects", href: "#projects" },
    { label: "Timeline", href: "#timeline" },
    { label: "Contact", href: "#contact" }
  ];

  return (
    <nav
      className="glass-panel"
      style={{
        position: 'fixed',
        top: scrolled ? '1rem' : '0',
        left: scrolled ? '50%' : '0',
        transform: scrolled ? 'translateX(-50%)' : 'none',
        width: scrolled ? 'calc(100% - 2rem)' : '100%',
        maxWidth: scrolled ? '1200px' : '100%',
        height: '4.5rem',
        zIndex: 1000,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: '0 2rem',
        borderRadius: scrolled ? 'var(--border-radius-md)' : '0',
        borderTop: scrolled ? '1px solid var(--glass-border)' : 'none',
        borderLeft: scrolled ? '1px solid var(--glass-border)' : 'none',
        borderRight: scrolled ? '1px solid var(--glass-border)' : 'none',
        borderBottom: '1px solid var(--glass-border)',
        boxShadow: scrolled ? 'var(--shadow-lg)' : 'none',
        transition: 'all var(--transition-normal)'
      }}
    >
      {/* Brand logo */}
      <a href="#" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', textDecoration: 'none', color: 'hsl(var(--foreground))', fontWeight: 800 }}>
        <Code size={18} style={{ color: 'hsl(var(--primary))' }} />
        <span className="mono-font" style={{ fontSize: '1rem', letterSpacing: '-0.02em' }}>kaveri.doye()</span>
      </a>

      {/* Desktop Navigation links */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem' }} className="desktop-nav">
        <div style={{ display: 'flex', gap: '1.5rem' }}>
          {navItems.map(item => (
            <a 
              key={item.href} 
              href={item.href}
              style={{
                color: 'hsl(var(--foreground-muted))',
                textDecoration: 'none',
                fontSize: '0.875rem',
                fontWeight: 600,
                transition: 'color var(--transition-fast)'
              }}
              onMouseEnter={(e) => e.target.style.color = 'hsl(var(--foreground))'}
              onMouseLeave={(e) => e.target.style.color = 'hsl(var(--foreground-muted))'}
            >
              {item.label}
            </a>
          ))}
        </div>

        <div style={{ width: '1px', height: '1.25rem', backgroundColor: 'hsl(var(--border))' }} />

        {/* Theme control switch */}
        <button
          onClick={toggleTheme}
          style={{
            background: 'none',
            border: 'none',
            color: 'hsl(var(--foreground))',
            cursor: 'pointer',
            padding: '0.4rem',
            borderRadius: 'var(--border-radius-sm)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center'
          }}
          aria-label="Toggle dark/light theme"
        >
          {isDark ? <Sun size={18} /> : <Moon size={18} />}
        </button>

        {/* Download Resume Shortcut CTA */}
        <a
          href={links.resume}
          download="KaveriDoye_Resume.pdf"
          className="btn btn-secondary btn-sm"
          style={{ gap: '0.25rem' }}
        >
          <Download size={14} />
          <span>Resume</span>
        </a>
      </div>

      {/* Mobile nav controls */}
      <div style={{ display: 'none', gap: '0.75rem', alignItems: 'center' }} className="mobile-nav-toggle-container">
        {/* Theme switch */}
        <button
          onClick={toggleTheme}
          style={{
            background: 'none',
            border: 'none',
            color: 'hsl(var(--foreground))',
            cursor: 'pointer',
            padding: '0.4rem'
          }}
          aria-label="Toggle theme"
        >
          {isDark ? <Sun size={18} /> : <Moon size={18} />}
        </button>
        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          style={{
            background: 'none',
            border: 'none',
            color: 'hsl(var(--foreground))',
            cursor: 'pointer',
            padding: '0.4rem'
          }}
          aria-label="Toggle navigation drawer"
        >
          {mobileOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {/* Mobile navigation drawer menu */}
      {mobileOpen && (
        <div
          className="glass-panel"
          style={{
            position: 'absolute',
            top: '5rem',
            left: '0',
            width: '100%',
            backgroundColor: 'hsl(var(--background))',
            borderBottom: '1px solid hsl(var(--border))',
            padding: '1.5rem',
            display: 'flex',
            flexDirection: 'column',
            gap: '1rem',
            zIndex: 999,
            textAlign: 'left'
          }}
        >
          {navItems.map(item => (
            <a 
              key={item.href} 
              href={item.href}
              onClick={() => setMobileOpen(false)}
              style={{
                color: 'hsl(var(--foreground))',
                textDecoration: 'none',
                fontSize: '1rem',
                fontWeight: 600,
                padding: '0.5rem 0'
              }}
            >
              {item.label}
            </a>
          ))}
          <a
            href={links.resume}
            download="KaveriDoye_Resume.pdf"
            onClick={() => setMobileOpen(false)}
            className="btn btn-primary"
            style={{ gap: '0.35rem', justifyContent: 'center', marginTop: '0.5rem' }}
          >
            <Download size={16} />
            <span>Download Resume</span>
          </a>
        </div>
      )}

      {/* CSS overrides inside style tag to easily handle desktop/mobile responsiveness in vanilla React */}
      <style>{`
        @media (max-width: 768px) {
          .desktop-nav {
            display: none !important;
          }
          .mobile-nav-toggle-container {
            display: flex !important;
          }
        }
      `}</style>
    </nav>
  );
};

export default Navbar;
