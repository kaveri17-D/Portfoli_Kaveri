import React from 'react';
import { BookOpen, CheckCircle } from 'lucide-react';

const LEARNING_ITEMS = [
  { name: "React.js & Advanced UI", progress: 92, status: "Active — Building projects with Framer Motion, Context APIs, and state systems.", date: "June 2026" },
  { name: "Node.js & Backend", progress: 75, status: "Active — Developing RESTful APIs with Express, testing endpoints, and routing.", date: "May 2026" },
  { name: "Data Structures & Algorithms", progress: 80, status: "Ongoing — Focus on arrays, trees, dynamic programming, and LeetCode problems.", date: "Continuous" },
  { name: "MongoDB & Database Systems", progress: 65, status: "Active — Schema modeling, CRUD operations, indexing, and aggregation pipelines.", date: "April 2026" },
  { name: "Docker & Containerization", progress: 40, status: "New — Learning Dockerfiles, container lifecycles, and docker-compose setups.", date: "Recent" }
];

export const LearningProgress = () => {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
      {LEARNING_ITEMS.map((item, idx) => (
        <div 
          key={idx} 
          className="glass-panel" 
          style={{
            padding: '1.25rem',
            borderRadius: 'var(--border-radius-md)',
            border: '1px solid hsl(var(--border))',
            display: 'flex',
            flexDirection: 'column',
            gap: '0.5rem',
            textAlign: 'left'
          }}
        >
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span style={{ fontWeight: 700, fontSize: '0.95rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <BookOpen size={16} style={{ color: 'hsl(var(--primary))' }} />
              {item.name}
            </span>
            <span className="mono-font" style={{ fontSize: '0.8rem', color: 'hsl(var(--primary))', fontWeight: 600 }}>{item.progress}%</span>
          </div>

          <div style={{ height: '5px', width: '100%', backgroundColor: 'hsl(var(--border))', borderRadius: '3px', overflow: 'hidden' }}>
            <div 
              style={{
                height: '100%',
                width: `${item.progress}%`,
                backgroundColor: 'hsl(var(--primary))',
                borderRadius: '3px'
              }}
            />
          </div>

          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', fontSize: '0.75rem', marginTop: '0.15rem' }}>
            <span style={{ color: 'hsl(var(--foreground-muted))', maxWidth: '80%' }}>
              {item.status}
            </span>
            <span className="mono-font" style={{ color: 'hsl(var(--foreground-muted))', whiteSpace: 'nowrap' }}>
              Started: {item.date}
            </span>
          </div>
        </div>
      ))}
    </div>
  );
};

export default LearningProgress;
