import React from 'react';
import { GitCommit, Award, BookOpen, Calendar, HelpCircle } from 'lucide-react';

const TIMELINE_DATA = [
  {
    type: "education",
    hash: "edu_9c82",
    tag: "main",
    title: "Bachelor of Technology (B.Tech)",
    subtitle: "Computer Science & Engineering (Artificial Intelligence)",
    institution: "G H Raisoni College of Engineering (GHRCE), Nagpur",
    date: "2024 - 2028 (Expected)",
    details: "Focusing on computational logic and core software development. CGPA: 8.65 / 10.0 (Placeholder). Coursework: Data Structures & Algorithms, DBMS, OOP, Operating Systems, Computer Networks, Artificial Intelligence, Machine Learning Fundamentals."
  },
  {
    type: "activity",
    hash: "hack_4b1a",
    tag: "feature/hackathon",
    title: "Smart India Hackathon Development Team",
    subtitle: "Internal Round Qualifier — Ranked Top 3 out of 200 Teams",
    institution: "GHRCE Nagpur",
    date: "Sep 2025 - Dec 2025",
    details: "Worked on conceptualizing and requirement gathering for Chanakya, a gamified learning platform for rural students with multilingual, offline, and personalized features."
  },
  {
    type: "activity",
    hash: "vol_f62e",
    tag: "feature/community",
    title: "Technical Team Member, SYS'26 by YIN",
    subtitle: "Sakal Initiative initiative volunteering",
    institution: "YIN Youth Network",
    date: "Jan 2026 - Present",
    details: "Assisting with technical execution, logistics, and coordinating workshops during the Young Inspirators Network (YIN) summit SYS'26."
  },
  {
    type: "activity",
    hash: "learn_182d",
    tag: "feature/learning",
    title: "AI Workshops & Technology Seminars",
    subtitle: "Technical participant and volunteer",
    institution: "College & Local Community",
    date: "Continuous",
    details: "Attending and supporting college AI seminars, workshops on neural networks, web developer bootcamps, and competitive coding sprints."
  }
];

const CERTIFICATIONS = [
  {
    issuer: "Google Cloud",
    title: "Introduction to Generative AI Studio",
    hash: "cred_goog_ai",
    link: "https://cloud.google.com/training"
  },
  {
    issuer: "AWS",
    title: "Solutions Architecture Job Simulation",
    hash: "cred_aws_arch",
    link: "https://aws.amazon.com/certification"
  }
];

const ACHIEVEMENTS = [
  {
    title: "SIH Internal Round Qualifier",
    desc: "Ranked Top 3 among 200 competing teams for Smart India Hackathon problem statements.",
    badge: "Top 3 Team"
  },
  {
    title: "AWS Solutions Architecture Job Simulation",
    desc: "Completed simulated cloud system design architectures.",
    badge: "Cloud Design"
  },
  {
    title: "Google Generative AI Studio Certified",
    desc: "Fundamentals of generative model development.",
    badge: "AI Certified"
  }
];

export const TimelineSection = () => {
  return (
    <section id="timeline" className="section" style={{ backgroundColor: 'hsl(var(--background-alt) / 0.2)' }}>
      <div className="container" style={{ textAlign: 'left' }}>
        <span className="section-title-tag">03. History</span>
        <h2 className="section-title">Milestones & Achievements</h2>
        <p className="section-subtitle">
          Timeline mapping academic progression, hackathon accomplishments, active certifications, and extracurriculars.
        </p>

        <div style={{ display: 'grid', gridTemplateColumns: '1.5fr 1fr', gap: '3rem', alignItems: 'flex-start', marginTop: '1rem' }}>
          {/* Left: Git Branch Timeline */}
          <div>
            <h3 className="mono-font" style={{ fontSize: '0.875rem', fontWeight: 600, color: 'hsl(var(--foreground-muted))', marginBottom: '1.5rem', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
              🌿 Git Commit Timeline
            </h3>
            <div className="git-timeline">
              {TIMELINE_DATA.map((item, idx) => (
                <div key={idx} className="git-timeline-item">
                  <div className={`git-timeline-node ${item.type === 'education' ? 'active' : ''}`}></div>
                  <div style={{ paddingLeft: '0.5rem' }}>
                    <div className="git-timeline-header">
                      <span className="git-timeline-tag">{item.tag}</span>
                      <span className="git-timeline-hash">{item.hash}</span>
                      <span style={{ fontSize: '0.725rem', color: 'hsl(var(--foreground-muted))', display: 'flex', alignItems: 'center', gap: '0.2rem', marginLeft: 'auto' }}>
                        <Calendar size={10} />
                        {item.date}
                      </span>
                    </div>
                    <h4 className="git-timeline-title">{item.title}</h4>
                    <p className="git-timeline-subtitle">{item.subtitle} — <span style={{ fontWeight: 600 }}>{item.institution}</span></p>
                    <p className="git-timeline-body">{item.details}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right: Certifications & Achievements Panel */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
            {/* Certifications Card */}
            <div>
              <h3 className="mono-font" style={{ fontSize: '0.875rem', fontWeight: 600, color: 'hsl(var(--foreground-muted))', marginBottom: '1rem', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                📜 Credentials & Certifications
              </h3>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                {CERTIFICATIONS.map((cert, idx) => (
                  <div key={idx} className="card" style={{ padding: '1.25rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <div>
                      <span className="mono-font" style={{ fontSize: '0.7rem', color: 'hsl(var(--primary))', fontWeight: 600 }}>{cert.issuer}</span>
                      <h4 style={{ fontSize: '0.95rem', fontWeight: 700, marginTop: '0.15rem' }}>{cert.title}</h4>
                      <span className="mono-font" style={{ fontSize: '0.675rem', color: 'hsl(var(--foreground-muted))' }}>ref: {cert.hash}</span>
                    </div>
                    <a href={cert.link} target="_blank" rel="noopener noreferrer" className="btn btn-secondary btn-sm btn-icon-only" aria-label={`Verify credential for ${cert.title}`}>
                      <GitCommit size={14} />
                    </a>
                  </div>
                ))}
              </div>
            </div>

            {/* Achievements Card */}
            <div>
              <h3 className="mono-font" style={{ fontSize: '0.875rem', fontWeight: 600, color: 'hsl(var(--foreground-muted))', marginBottom: '1rem', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                🏆 Key Accolades
              </h3>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                {ACHIEVEMENTS.map((ach, idx) => (
                  <div key={idx} className="card" style={{ padding: '1.25rem', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                      <h4 style={{ fontSize: '0.95rem', fontWeight: 700 }}>{ach.title}</h4>
                      <span className="mono-font" style={{ fontSize: '0.65rem', backgroundColor: 'hsl(var(--accent-green) / 0.1)', color: 'hsl(var(--accent-green))', padding: '0.1rem 0.4rem', borderRadius: '3px', border: '1px solid hsl(var(--accent-green) / 0.2)' }}>
                        {ach.badge}
                      </span>
                    </div>
                    <p style={{ fontSize: '0.825rem', color: 'hsl(var(--foreground-muted))', lineHeight: 1.4 }}>{ach.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TimelineSection;
