import React, { useState } from 'react';
import { ExternalLink, Code2, Sparkles, LayoutGrid, CheckSquare, FileSearch, LineChart, FileText, Lock } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { KanbanTracker } from '../components/KanbanTracker';
import { ResumeAnalyzer } from '../components/ResumeAnalyzer';
import { JDMatcher } from '../components/JDMatcher';
import { links } from '../config/links';
import { ResponsiveContainer, AreaChart, Area, XAxis, YAxis, Tooltip, BarChart, Bar } from 'recharts';

const MOCK_ANALYTICS_DATA = [
  { name: 'Week 1', apps: 2, score: 72 },
  { name: 'Week 2', apps: 4, score: 78 },
  { name: 'Week 3', apps: 7, score: 84 },
  { name: 'Week 4', apps: 10, score: 92 }
];

export const InternHQ = () => {
  const [activeTab, setActiveTab] = useState("case-study"); // "case-study" | "sandbox"
  const [sandboxTab, setSandboxTab] = useState("tracker"); // "tracker" | "analyzer" | "matcher" | "analytics"
  const [demoMode, setDemoMode] = useState(false);
  const [appCount, setAppCount] = useState(4);

  const enableDemoMode = () => {
    setDemoMode(true);
  };

  const handleAppCountUpdate = (count) => {
    setAppCount(count);
  };

  return (
    <section id="projects" className="section">
      <div className="grid-mesh"></div>
      <div className="container" style={{ position: 'relative', zIndex: 1 }}>
        <span className="section-title-tag">Featured Project</span>
        <h2 className="section-title" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', flexWrap: 'wrap' }}>
          <span>InternHQ</span>
          <span style={{ fontSize: '0.85rem', fontWeight: 500, color: 'hsl(var(--foreground-muted))', border: '1px solid hsl(var(--border))', padding: '0.1rem 0.5rem', borderRadius: '4px', fontFamily: 'var(--font-mono)' }}>flagship_project</span>
        </h2>
        <p className="section-subtitle">
          An all-in-one student career platform and internship command center. This centerpiece project is a fully-featured, production-ready workspace.
        </p>

        {/* Workspace Tab Switcher */}
        <div style={{
          display: 'flex',
          borderBottom: '1px solid hsl(var(--border))',
          marginBottom: '2rem',
          gap: '1.5rem',
          flexWrap: 'wrap'
        }}>
          <button
            onClick={() => setActiveTab("case-study")}
            className="mono-font"
            style={{
              padding: '0.75rem 0.5rem',
              border: 'none',
              background: 'none',
              color: activeTab === 'case-study' ? 'hsl(var(--primary))' : 'hsl(var(--foreground-muted))',
              borderBottom: activeTab === 'case-study' ? '2px solid hsl(var(--primary))' : '2px solid transparent',
              cursor: 'pointer',
              fontWeight: 600,
              fontSize: '0.9rem',
              transition: 'all var(--transition-fast)'
            }}
          >
            01. Product Case Study
          </button>
          <button
            onClick={() => setActiveTab("sandbox")}
            className="mono-font"
            style={{
              padding: '0.75rem 0.5rem',
              border: 'none',
              background: 'none',
              color: activeTab === 'sandbox' ? 'hsl(var(--primary))' : 'hsl(var(--foreground-muted))',
              borderBottom: activeTab === 'sandbox' ? '2px solid hsl(var(--primary))' : '2px solid transparent',
              cursor: 'pointer',
              fontWeight: 600,
              fontSize: '0.9rem',
              transition: 'all var(--transition-fast)',
              display: 'flex',
              alignItems: 'center',
              gap: '0.35rem'
            }}
          >
            <span>02. Live Sandbox Demo</span>
            <span style={{ fontSize: '0.65rem', backgroundColor: 'hsl(var(--accent-green) / 0.1)', color: 'hsl(var(--accent-green))', padding: '0.05rem 0.35rem', borderRadius: '4px' }}>interactive</span>
          </button>
        </div>

        {/* Tab Content Panels */}
        <AnimatePresence mode="wait">
          {activeTab === 'case-study' ? (
            <motion.div
              key="case-study"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
              style={{ display: 'flex', flexDirection: 'column', gap: '2.5rem' }}
            >
              {/* Showcase Banner / Hero Mock */}
              <div 
                className="glass-panel"
                style={{
                  borderRadius: 'var(--border-radius-lg)',
                  border: '1px solid hsl(var(--border))',
                  padding: '3rem 2rem',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '1.5rem',
                  textAlign: 'left',
                  backgroundImage: 'radial-gradient(ellipse at bottom, hsl(var(--primary) / 0.08), transparent)'
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '1rem' }}>
                  <div>
                    <h3 style={{ fontSize: '1.75rem', fontWeight: 800, marginBottom: '0.5rem' }}>InternHQ — Your Internship Command Center</h3>
                    <p style={{ color: 'hsl(var(--foreground-muted))', maxWidth: '700px' }}>
                      Designed to streamline the messy, disjointed process of securing developer internships. InternHQ analyzes resumes, compares keyword alignment, matches with job profiles, and compiles career readiness analytics in a single, responsive layout.
                    </p>
                  </div>
                  <div style={{ display: 'flex', gap: '0.5rem' }}>
                    <a href={links.internHQGithub} target="_blank" rel="noopener noreferrer" className="btn btn-secondary" style={{ gap: '0.35rem' }}>
                      <Code2 size={16} />
                      <span>Codebase</span>
                    </a>
                    <a href={links.internHQDemo} target="_blank" rel="noopener noreferrer" className="btn btn-primary" style={{ gap: '0.35rem' }}>
                      <ExternalLink size={16} />
                      <span>Live Site</span>
                    </a>
                  </div>
                </div>

                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', borderTop: '1px solid hsl(var(--border))', paddingTop: '1.25rem' }}>
                  {["React", "Vite", "React Router", "Recharts", "LocalStorage", "Vercel", "Framer Motion", "Vanilla CSS"].map((tech, idx) => (
                    <span key={idx} className="mono-font" style={{ fontSize: '0.725rem', padding: '0.25rem 0.75rem', backgroundColor: 'hsl(var(--border) / 0.4)', border: '1px solid hsl(var(--border))', borderRadius: 'var(--border-radius-sm)' }}>
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {/* Case study analysis grids */}
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem', textAlign: 'left' }}>
                <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                  <h4 style={{ fontSize: '1.1rem', fontWeight: 700, color: 'hsl(var(--primary))' }}>The Problem</h4>
                  <p style={{ fontSize: '0.9rem', color: 'hsl(var(--foreground-muted))' }}>
                    Students apply to dozens of internships daily across separate platforms, leading to fragmented tracking, inconsistent resume formats, and zero visibility into why their application was rejected. They lack concrete tools to identify skill deficiencies relative to specific job description requirements.
                  </p>
                </div>

                <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                  <h4 style={{ fontSize: '1.1rem', fontWeight: 700, color: 'hsl(var(--accent-green))' }}>Key Features Built</h4>
                  <ul style={{ paddingLeft: '1.25rem', fontSize: '0.9rem', color: 'hsl(var(--foreground-muted))', display: 'flex', flexDirection: 'column', gap: '0.35rem' }}>
                    <li>**Interactive Kanban Board**: Dynamic tracking pipeline using LocalStorage.</li>
                    <li>**Resume Analyzer Simulator**: Diagnostic scanning for template strengths and holes.</li>
                    <li>**Job Compliance Matcher**: Realtime parser showing keyword alignment percentages.</li>
                    <li>**Analytics Center**: Trend metrics mapping application rate and readiness scores.</li>
                  </ul>
                </div>

                <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                  <h4 style={{ fontSize: '1.1rem', fontWeight: 700, color: 'hsl(var(--accent-blue))' }}>Technical Challenges</h4>
                  <p style={{ fontSize: '0.9rem', color: 'hsl(var(--foreground-muted))' }}>
                    1. **Lexical Parser Optimization**: Designing a light weight, responsive algorithm running client-side to index and extract tags from raw text JDs.
                    2. **Responsive State Sync**: Propagating modifications in Kanban pipeline state into Recharts line charts dynamically without causing secondary component re-renders.
                  </p>
                </div>

                <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                  <h4 style={{ fontSize: '1.1rem', fontWeight: 700, color: 'hsl(var(--accent-yellow))' }}>What I Learned</h4>
                  <p style={{ fontSize: '0.9rem', color: 'hsl(var(--foreground-muted))' }}>
                    Building this project deepened my understanding of structured UI engineering. I mastered managing localized states inside complex dashboard apps, integrating custom data models in client environments, and mapping interactive components. It proved that good UX is just as crucial as performant code.
                  </p>
                </div>
              </div>

              {/* Transition CTA */}
              <div 
                className="glass-panel"
                style={{
                  padding: '1.5rem',
                  borderRadius: 'var(--border-radius-md)',
                  border: '1px solid hsl(var(--border))',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  flexWrap: 'wrap',
                  gap: '1rem',
                  backgroundColor: 'hsl(var(--background-alt) / 0.4)'
                }}
              >
                <div style={{ textAlign: 'left' }}>
                  <h4 style={{ fontSize: '0.95rem', fontWeight: 700 }}>Want to see the platform in action?</h4>
                  <p style={{ fontSize: '0.8rem', color: 'hsl(var(--foreground-muted))' }}>You can load mock recruiter statistics, parse resumes, and match job descriptions in our live workspace sandbox.</p>
                </div>
                <button onClick={() => { setActiveTab("sandbox"); enableDemoMode(); }} className="btn btn-primary btn-sm" style={{ gap: '0.35rem' }}>
                  <Sparkles size={14} />
                  <span>Launch Live Sandbox</span>
                </button>
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="sandbox"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
              className="glass-panel"
              style={{
                borderRadius: 'var(--border-radius-lg)',
                border: '1px solid hsl(var(--border))',
                overflow: 'hidden',
                boxShadow: 'var(--shadow-lg)'
              }}
            >
              {/* Sandbox Control Header */}
              <div 
                style={{
                  backgroundColor: 'hsl(var(--background-alt) / 0.8)',
                  padding: '0.85rem 1.25rem',
                  borderBottom: '1px solid hsl(var(--border))',
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  flexWrap: 'wrap',
                  gap: '1rem'
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', textAlign: 'left' }}>
                  <span style={{ display: 'inline-block', width: '8px', height: '8px', borderRadius: '50%', backgroundColor: demoMode ? 'hsl(var(--accent-green))' : 'hsl(var(--foreground-muted))' }}></span>
                  <span style={{ fontSize: '0.8rem', fontWeight: 700 }}>InternHQ Simulator Console</span>
                  {demoMode && (
                    <span className="mono-font" style={{ fontSize: '0.675rem', backgroundColor: 'hsl(var(--accent-green) / 0.1)', color: 'hsl(var(--accent-green))', padding: '0.1rem 0.4rem', borderRadius: '3px' }}>recruiter_demo_active</span>
                  )}
                </div>
                {!demoMode ? (
                  <button onClick={enableDemoMode} className="btn btn-primary btn-sm" style={{ gap: '0.25rem', padding: '0.4rem 0.85rem' }}>
                    <Sparkles size={12} />
                    <span>⚡ Load Recruiter Demo Data</span>
                  </button>
                ) : (
                  <span style={{ fontSize: '0.75rem', color: 'hsl(var(--foreground-muted))' }}>Demo data preloaded. Edit cards or analyzer below!</span>
                )}
              </div>

              {/* Sidebar + Main Sandbox Workspace */}
              <div style={{ display: 'grid', gridTemplateColumns: '220px 1fr', minHeight: '400px' }}>
                {/* Workspace Sidebar Tabs */}
                <div style={{ borderRight: '1px solid hsl(var(--border))', backgroundColor: 'hsl(var(--background-alt) / 0.3)', display: 'flex', flexDirection: 'column', textAlign: 'left' }}>
                  <button
                    onClick={() => setSandboxTab("tracker")}
                    style={{
                      padding: '1rem 1.25rem',
                      background: 'none',
                      border: 'none',
                      textAlign: 'left',
                      color: sandboxTab === 'tracker' ? 'hsl(var(--primary))' : 'hsl(var(--foreground))',
                      backgroundColor: sandboxTab === 'tracker' ? 'hsl(var(--background))' : 'transparent',
                      borderLeft: sandboxTab === 'tracker' ? '3px solid hsl(var(--primary))' : '3px solid transparent',
                      cursor: 'pointer',
                      fontSize: '0.85rem',
                      fontWeight: sandboxTab === 'tracker' ? 700 : 500,
                      display: 'flex',
                      alignItems: 'center',
                      gap: '0.5rem',
                      transition: 'all var(--transition-fast)'
                    }}
                  >
                    <LayoutGrid size={14} />
                    <span>Pipeline Tracker</span>
                  </button>

                  <button
                    onClick={() => setSandboxTab("analyzer")}
                    style={{
                      padding: '1rem 1.25rem',
                      background: 'none',
                      border: 'none',
                      textAlign: 'left',
                      color: sandboxTab === 'analyzer' ? 'hsl(var(--primary))' : 'hsl(var(--foreground))',
                      backgroundColor: sandboxTab === 'analyzer' ? 'hsl(var(--background))' : 'transparent',
                      borderLeft: sandboxTab === 'analyzer' ? '3px solid hsl(var(--primary))' : '3px solid transparent',
                      cursor: 'pointer',
                      fontSize: '0.85rem',
                      fontWeight: sandboxTab === 'analyzer' ? 700 : 500,
                      display: 'flex',
                      alignItems: 'center',
                      gap: '0.5rem',
                      transition: 'all var(--transition-fast)'
                    }}
                  >
                    <FileText size={14} />
                    <span>Resume Analyzer</span>
                  </button>

                  <button
                    onClick={() => setSandboxTab("matcher")}
                    style={{
                      padding: '1rem 1.25rem',
                      background: 'none',
                      border: 'none',
                      textAlign: 'left',
                      color: sandboxTab === 'matcher' ? 'hsl(var(--primary))' : 'hsl(var(--foreground))',
                      backgroundColor: sandboxTab === 'matcher' ? 'hsl(var(--background))' : 'transparent',
                      borderLeft: sandboxTab === 'matcher' ? '3px solid hsl(var(--primary))' : '3px solid transparent',
                      cursor: 'pointer',
                      fontSize: '0.85rem',
                      fontWeight: sandboxTab === 'matcher' ? 700 : 500,
                      display: 'flex',
                      alignItems: 'center',
                      gap: '0.5rem',
                      transition: 'all var(--transition-fast)'
                    }}
                  >
                    <FileSearch size={14} />
                    <span>JD Matcher</span>
                  </button>

                  <button
                    onClick={() => setSandboxTab("analytics")}
                    style={{
                      padding: '1rem 1.25rem',
                      background: 'none',
                      border: 'none',
                      textAlign: 'left',
                      color: sandboxTab === 'analytics' ? 'hsl(var(--primary))' : 'hsl(var(--foreground))',
                      backgroundColor: sandboxTab === 'analytics' ? 'hsl(var(--background))' : 'transparent',
                      borderLeft: sandboxTab === 'analytics' ? '3px solid hsl(var(--primary))' : '3px solid transparent',
                      cursor: 'pointer',
                      fontSize: '0.85rem',
                      fontWeight: sandboxTab === 'analytics' ? 700 : 500,
                      display: 'flex',
                      alignItems: 'center',
                      gap: '0.5rem',
                      transition: 'all var(--transition-fast)'
                    }}
                  >
                    <LineChart size={14} />
                    <span>Dashboard Analytics</span>
                  </button>
                </div>

                {/* Workspace Screen Viewport */}
                <div style={{ padding: '1.5rem', backgroundColor: 'hsl(var(--background))', overflowX: 'auto' }}>
                  {sandboxTab === 'tracker' && (
                    <KanbanTracker demoMode={demoMode} setAppCountState={handleAppCountUpdate} />
                  )}

                  {sandboxTab === 'analyzer' && (
                    <ResumeAnalyzer demoMode={demoMode} />
                  )}

                  {sandboxTab === 'matcher' && (
                    <JDMatcher demoMode={demoMode} />
                  )}

                  {sandboxTab === 'analytics' && (
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem', textAlign: 'left' }}>
                      <h4 style={{ fontSize: '1rem', fontWeight: 600 }}>Analytics Overview</h4>
                      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                        <div className="card" style={{ padding: '1rem', height: '180px', display: 'flex', flexDirection: 'column' }}>
                          <span style={{ fontSize: '0.75rem', fontWeight: 600, color: 'hsl(var(--foreground-muted))', marginBottom: '0.75rem' }}>APPLICATION VELOCITY (WEEKLY)</span>
                          <ResponsiveContainer width="100%" height="80%">
                            <BarChart data={MOCK_ANALYTICS_DATA}>
                              <XAxis dataKey="name" stroke="hsl(var(--foreground-muted))" fontSize={10} tickLine={false} axisLine={false} />
                              <Tooltip cursor={{ fill: 'hsl(var(--border) / 0.3)' }} contentStyle={{ backgroundColor: 'hsl(var(--card))', border: '1px solid hsl(var(--border))', borderRadius: '4px', fontSize: '11px' }} />
                              <Bar dataKey="apps" fill="hsl(var(--primary))" radius={[3, 3, 0, 0]} />
                            </BarChart>
                          </ResponsiveContainer>
                        </div>
                        <div className="card" style={{ padding: '1rem', height: '180px', display: 'flex', flexDirection: 'column' }}>
                          <span style={{ fontSize: '0.75rem', fontWeight: 600, color: 'hsl(var(--foreground-muted))', marginBottom: '0.75rem' }}>RESUME READINESS RATING TREND</span>
                          <ResponsiveContainer width="100%" height="80%">
                            <AreaChart data={MOCK_ANALYTICS_DATA}>
                              <XAxis dataKey="name" stroke="hsl(var(--foreground-muted))" fontSize={10} tickLine={false} axisLine={false} />
                              <Tooltip contentStyle={{ backgroundColor: 'hsl(var(--card))', border: '1px solid hsl(var(--border))', borderRadius: '4px', fontSize: '11px' }} />
                              <Area type="monotone" dataKey="score" stroke="hsl(var(--accent-green))" fill="hsl(var(--accent-green) / 0.15)" strokeWidth={2} />
                            </AreaChart>
                          </ResponsiveContainer>
                        </div>
                      </div>

                      {/* Stat summary cards */}
                      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(120px, 1fr))', gap: '1rem' }}>
                        <div className="card" style={{ padding: '1rem', textAlign: 'center' }}>
                          <div style={{ fontSize: '1.5rem', fontWeight: 800, fontFamily: 'var(--font-mono)' }}>{appCount}</div>
                          <span style={{ fontSize: '0.7rem', color: 'hsl(var(--foreground-muted))', fontWeight: 600 }}>APPLICATIONS SENT</span>
                        </div>
                        <div className="card" style={{ padding: '1rem', textAlign: 'center' }}>
                          <div style={{ fontSize: '1.5rem', fontWeight: 800, fontFamily: 'var(--font-mono)', color: 'hsl(var(--accent-green))' }}>{demoMode ? "92%" : "72%"}</div>
                          <span style={{ fontSize: '0.7rem', color: 'hsl(var(--foreground-muted))', fontWeight: 600 }}>RESUME READINESS</span>
                        </div>
                        <div className="card" style={{ padding: '1rem', textAlign: 'center' }}>
                          <div style={{ fontSize: '1.5rem', fontWeight: 800, fontFamily: 'var(--font-mono)', color: 'hsl(var(--primary))' }}>{demoMode ? "4" : "1"}</div>
                          <span style={{ fontSize: '0.7rem', color: 'hsl(var(--foreground-muted))', fontWeight: 600 }}>INTERVIEW REQUESTS</span>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
};

export default InternHQ;
