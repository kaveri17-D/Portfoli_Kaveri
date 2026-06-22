import React, { useState } from 'react';
import { Mail, Phone, MapPin, Copy, Check, Send, Download, Award, CheckCircle } from 'lucide-react';
import { links } from '../config/links';
import { Badge } from '../components/Badge';

const SOFT_SKILLS = [
  "Analytical Problem Solving",
  "Technical Communication",
  "Team Collaboration",
  "Agile Adaptability",
  "Structured Time Management",
  "Rapid Concept Acquisition"
];

export const Contact = () => {
  const [copied, setCopied] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [msg, setMsg] = useState("");
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);

  const copyEmail = () => {
    navigator.clipboard.writeText(links.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleSend = (e) => {
    e.preventDefault();
    if (!name || !email || !msg) return;

    setSending(true);
    setTimeout(() => {
      setSending(false);
      setSent(true);
      setName("");
      setEmail("");
      setMsg("");
      setTimeout(() => setSent(false), 4000);
    }, 1200);
  };

  return (
    <section id="contact" className="section" style={{ borderBottom: 'none', paddingBottom: '5rem' }}>
      <div className="container" style={{ textAlign: 'left' }}>
        <span className="section-title-tag">04. Connection</span>
        <h2 className="section-title">Get In Touch</h2>
        <p className="section-subtitle">
          If you are looking for a software development intern ready to contribute to real-world products, let's connect.
        </p>

        <div style={{ display: 'grid', gridTemplateColumns: '1.2fr 1fr', gap: '3rem', alignItems: 'flex-start', marginTop: '1rem' }}>
          {/* Left: Contact Form & Cards */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
            {/* Interactive Cards */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1rem' }}>
              {/* Email Card */}
              <div className="card" style={{ padding: '1.25rem', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                <span className="mono-font" style={{ fontSize: '0.7rem', color: 'hsl(var(--primary))', display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
                  <Mail size={12} />
                  <span>EMAIL ADDRESS</span>
                </span>
                <span style={{ fontSize: '0.85rem', fontWeight: 600, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{links.email}</span>
                <button 
                  onClick={copyEmail}
                  className="btn btn-secondary btn-sm"
                  style={{ gap: '0.35rem', marginTop: '0.35rem', justifyContent: 'center' }}
                >
                  {copied ? (
                    <>
                      <Check size={12} style={{ color: 'hsl(var(--accent-green))' }} />
                      <span style={{ color: 'hsl(var(--accent-green))' }}>Copied!</span>
                    </>
                  ) : (
                    <>
                      <Copy size={12} />
                      <span>Copy Email</span>
                    </>
                  )}
                </button>
              </div>

              {/* Phone Card */}
              <div className="card" style={{ padding: '1.25rem', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                <span className="mono-font" style={{ fontSize: '0.7rem', color: 'hsl(var(--accent-blue))', display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
                  <Phone size={12} />
                  <span>PHONE NUMBER</span>
                </span>
                <span style={{ fontSize: '0.85rem', fontWeight: 600 }}>{links.phone}</span>
                <a 
                  href={`tel:${links.phone}`}
                  className="btn btn-secondary btn-sm"
                  style={{ gap: '0.35rem', marginTop: '0.35rem', justifyContent: 'center' }}
                >
                  Dial Phone
                </a>
              </div>
            </div>

            {/* Contact Form */}
            <form onSubmit={handleSend} className="glass-panel" style={{ padding: '1.5rem', borderRadius: 'var(--border-radius-md)', border: '1px solid hsl(var(--border))', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                <div>
                  <label style={{ display: 'block', fontSize: '0.75rem', fontWeight: 600, marginBottom: '0.35rem', color: 'hsl(var(--foreground-muted))' }}>Full Name</label>
                  <input 
                    type="text" 
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Recruiter Name"
                    style={{
                      width: '100%',
                      padding: '0.5rem 0.75rem',
                      backgroundColor: 'hsl(var(--background))',
                      border: '1px solid hsl(var(--border))',
                      borderRadius: 'var(--border-radius-sm)',
                      color: 'hsl(var(--foreground))',
                      fontSize: '0.85rem',
                      outline: 'none'
                    }}
                    required
                  />
                </div>
                <div>
                  <label style={{ display: 'block', fontSize: '0.75rem', fontWeight: 600, marginBottom: '0.35rem', color: 'hsl(var(--foreground-muted))' }}>Email Address</label>
                  <input 
                    type="email" 
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="recruiter@company.com"
                    style={{
                      width: '100%',
                      padding: '0.5rem 0.75rem',
                      backgroundColor: 'hsl(var(--background))',
                      border: '1px solid hsl(var(--border))',
                      borderRadius: 'var(--border-radius-sm)',
                      color: 'hsl(var(--foreground))',
                      fontSize: '0.85rem',
                      outline: 'none'
                    }}
                    required
                  />
                </div>
              </div>
              <div>
                <label style={{ display: 'block', fontSize: '0.75rem', fontWeight: 600, marginBottom: '0.35rem', color: 'hsl(var(--foreground-muted))' }}>Message Details</label>
                <textarea 
                  value={msg}
                  onChange={(e) => setMsg(e.target.value)}
                  placeholder="Describe your internship opportunity or interview inquiries..."
                  style={{
                    width: '100%',
                    height: '100px',
                    padding: '0.5rem 0.75rem',
                    backgroundColor: 'hsl(var(--background))',
                    border: '1px solid hsl(var(--border))',
                    borderRadius: 'var(--border-radius-sm)',
                    color: 'hsl(var(--foreground))',
                    fontSize: '0.85rem',
                    resize: 'none',
                    outline: 'none'
                  }}
                  required
                />
              </div>

              <button type="submit" disabled={sending} className="btn btn-primary" style={{ width: '100%', gap: '0.35rem', justifyContent: 'center' }}>
                {sending ? (
                  <span>Sending message...</span>
                ) : sent ? (
                  <span style={{ display: 'flex', alignItems: 'center', gap: '0.25rem', color: 'hsl(var(--accent-green))' }}>
                    <Check size={16} />
                    <span>Message Dispatched Successfully!</span>
                  </span>
                ) : (
                  <>
                    <Send size={14} />
                    <span>Send Message</span>
                  </>
                )}
              </button>
            </form>
          </div>

          {/* Right: Soft Skills & Links */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
            {/* Status Panel */}
            <div className="card" style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column', gap: '1rem', alignItems: 'flex-start' }}>
              <Badge text="Open to Software Development Internships" />
              <p style={{ fontSize: '0.825rem', color: 'hsl(var(--foreground-muted))' }}>
                Actively seeking opportunities to join product development and backend engineering teams. Nagpur-based, ready for hybrid/remote setups.
              </p>
              <a 
                href={links.resume} 
                download="KaveriDoye_Resume.pdf"
                className="btn btn-secondary" 
                style={{ width: '100%', gap: '0.35rem', justifyContent: 'center' }}
              >
                <Download size={14} />
                <span>Download Resume PDF</span>
              </a>
              <div style={{ display: 'flex', gap: '0.5rem', width: '100%', marginTop: '0.25rem' }}>
                <a href={links.linkedin} target="_blank" rel="noopener noreferrer" className="btn btn-secondary btn-sm" style={{ flex: 1, gap: '0.25rem', display: 'inline-flex', alignItems: 'center', justifyContent: 'center' }}>
                  <svg viewBox="0 0 24 24" width="12" height="12" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-linkedin"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path><circle cx="4" cy="4" r="2"></circle><rect width="4" height="12" x="2" y="9"></rect></svg>
                  <span>LinkedIn</span>
                </a>
                <a href={links.github} target="_blank" rel="noopener noreferrer" className="btn btn-secondary btn-sm" style={{ flex: 1, gap: '0.25rem', display: 'inline-flex', alignItems: 'center', justifyContent: 'center' }}>
                  <svg viewBox="0 0 24 24" width="12" height="12" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-github"><path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"></path><path d="M9 18c-4.51 2-5-2-7-2"></path></svg>
                  <span>GitHub</span>
                </a>
                <a href={links.leetcode} target="_blank" rel="noopener noreferrer" className="btn btn-secondary btn-sm" style={{ flex: 1, gap: '0.25rem', display: 'inline-flex', alignItems: 'center', justifyContent: 'center' }}>
                  <span className="mono-font" style={{ fontWeight: 'bold', fontSize: '10px' }}>LC</span>
                  <span>LeetCode</span>
                </a>
              </div>
            </div>

            {/* Soft Skills List */}
            <div className="card" style={{ padding: '1.5rem' }}>
              <h3 className="mono-font" style={{ fontSize: '0.825rem', fontWeight: 600, color: 'hsl(var(--foreground-muted))', marginBottom: '1rem', textTransform: 'uppercase' }}>
                ⚡ Core Soft Competencies
              </h3>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.75rem' }}>
                {SOFT_SKILLS.map((skill, idx) => (
                  <div key={idx} style={{ display: 'flex', alignItems: 'center', gap: '0.35rem', fontSize: '0.8rem', color: 'hsl(var(--foreground-muted))' }}>
                    <CheckCircle size={14} style={{ color: 'hsl(var(--accent-green))', minWidth: '14px' }} />
                    <span>{skill}</span>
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

export default Contact;
