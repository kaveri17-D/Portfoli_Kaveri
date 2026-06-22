import React, { useState } from 'react';
import { ExternalLink, ChevronDown, ChevronUp, Code2, CheckSquare, Award } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export const ProjectCard = ({ title, description, timeline, tags, features, learnings, linksObj }) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: '1rem', height: '100%' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
        <div>
          <span className="mono-font" style={{ fontSize: '0.725rem', color: 'hsl(var(--foreground-muted))' }}>{timeline}</span>
          <h3 style={{ fontSize: '1.25rem', marginTop: '0.25rem', marginBottom: '0.5rem' }}>{title}</h3>
        </div>
        {linksObj && (
          <div style={{ display: 'flex', gap: '0.5rem' }}>
            {linksObj.github && (
              <a href={linksObj.github} target="_blank" rel="noopener noreferrer" className="btn btn-secondary btn-sm btn-icon-only" aria-label={`View ${title} on GitHub`}>
                <Code2 size={16} />
              </a>
            )}
            {linksObj.demo && (
              <a href={linksObj.demo} target="_blank" rel="noopener noreferrer" className="btn btn-primary btn-sm btn-icon-only" aria-label={`View ${title} live demo`}>
                <ExternalLink size={16} />
              </a>
            )}
          </div>
        )}
      </div>

      <p style={{ fontSize: '0.9rem', color: 'hsl(var(--foreground-muted))', flex: 1 }}>{description}</p>

      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.35rem', margin: '0.5rem 0' }}>
        {tags.map((tag, idx) => (
          <span key={idx} className="mono-font" style={{ fontSize: '0.7rem', padding: '0.15rem 0.5rem', border: '1px solid hsl(var(--border))', borderRadius: 'var(--border-radius-sm)', backgroundColor: 'hsl(var(--background-alt))' }}>
            {tag}
          </span>
        ))}
      </div>

      <button 
        onClick={() => setIsOpen(!isOpen)} 
        className="btn btn-secondary btn-sm"
        style={{ width: '100%', justifyContent: 'center', gap: '0.35rem', marginTop: '0.5rem' }}
      >
        <span>{isOpen ? "Hide Details" : "View Case Study & Learnings"}</span>
        {isOpen ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
      </button>

      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.2 }}
            style={{ overflow: 'hidden' }}
          >
            <div style={{ paddingTop: '1rem', borderTop: '1px solid hsl(var(--border))', display: 'flex', flexDirection: 'column', gap: '1rem', fontSize: '0.85rem' }}>
              <div>
                <h4 style={{ display: 'flex', alignItems: 'center', gap: '0.35rem', fontSize: '0.9rem', marginBottom: '0.35rem', fontWeight: 600 }}>
                  <CheckSquare size={14} style={{ color: 'hsl(var(--primary))' }} />
                  <span>Key Features</span>
                </h4>
                <ul style={{ paddingLeft: '1.25rem', color: 'hsl(var(--foreground-muted))', display: 'flex', flexDirection: 'column', gap: '0.2rem' }}>
                  {features.map((item, idx) => (
                    <li key={idx}>{item}</li>
                  ))}
                </ul>
              </div>

              <div>
                <h4 style={{ display: 'flex', alignItems: 'center', gap: '0.35rem', fontSize: '0.9rem', marginBottom: '0.35rem', fontWeight: 600 }}>
                  <Award size={14} style={{ color: 'hsl(var(--accent-green))' }} />
                  <span>What I Learned</span>
                </h4>
                <p style={{ color: 'hsl(var(--foreground-muted))', lineHeight: 1.5 }}>{learnings}</p>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default ProjectCard;
