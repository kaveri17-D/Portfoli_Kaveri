import React, { useState, useRef, useEffect } from 'react';
import { Terminal, CornerDownLeft } from 'lucide-react';
import { links } from '../config/links';

export const InteractiveTerminal = () => {
  const [history, setHistory] = useState([
    { text: "Kaveri Doye CLI [Version 1.0.0]", isCommand: false },
    { text: "Type 'help' to see list of available commands.", isCommand: false },
    { text: "", isCommand: false }
  ]);
  const [input, setInput] = useState("");
  const terminalEndRef = useRef(null);
  const inputRef = useRef(null);

  const focusInput = () => {
    if (inputRef.current) {
      inputRef.current.focus();
    }
  };

  useEffect(() => {
    if (terminalEndRef.current) {
      terminalEndRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [history]);

  const handleCommand = (cmd) => {
    const trimmed = cmd.trim().toLowerCase();
    let response = [];

    if (trimmed === "") {
      setHistory(prev => [...prev, { text: `kd-shell > ${cmd}`, isCommand: true }]);
      return;
    }

    switch (trimmed) {
      case 'help':
        response = [
          "Available commands:",
          "  about        - Quick professional summary",
          "  skills       - Print key technical stack",
          "  education    - Show academic degree and timeline",
          "  contact      - Display contact phone, email, and social handles",
          "  achievements - View key accolades and rankings",
          "  hack         - Run technical simulation",
          "  clear        - Clear shell screen"
        ];
        break;
      case 'about':
        response = [
          "CAREER OBJECTIVE:",
          "  Motivated B.Tech CSE (AI) student with skills in HTML, CSS, JavaScript, Python, and SQL.",
          "  Seeking a Full Stack Development internship to gain practical experience, enhance my",
          "  web development skills, and contribute to real-world projects while learning modern technologies."
        ];
        break;
      case 'skills':
        response = [
          "TECHNICAL STACK:",
          "  Languages  : C++, C, Python, SQL, JavaScript",
          "  Frontend   : HTML, CSS, React.js, Vite",
          "  Backend    : Node.js, Express.js",
          "  Database   : MongoDB, SQL",
          "  Tools      : Git, GitHub, VS Code, Jupyter Notebook",
          "  Concepts   : Data Structures & Algorithms, OOP, DBMS"
        ];
        break;
      case 'education':
        response = [
          "EDUCATION TIMELINE:",
          "  Bachelor of Technology (B.Tech)",
          "  Computer Science & Engineering (Artificial Intelligence)",
          "  G H Raisoni College Of Engineering Nagpur (GHRCE)",
          "  Timeline: 2024 - 2028 (Expected)"
        ];
        break;
      case 'contact':
        response = [
          "CONTACT DETAILS:",
          `  Email    : ${links.email}`,
          `  Phone    : ${links.phone}`,
          `  LinkedIn : ${links.linkedin}`,
          `  GitHub   : ${links.github}`,
          `  LeetCode : ${links.leetcode}`
        ];
        break;
      case 'achievements':
        response = [
          "ACHIEVEMENTS:",
          "  - Smart India Hackathon (SIH) Internal Round Qualifier",
          "  - Ranked Top 3 out of 200 competing teams",
          "  - Volunteer / Technical Team Member at SYS'26 by YIN (Sakal initiative)"
        ];
        break;
      case 'hack':
        response = [
          "Initiating connection security matrix...",
          "████████████████████ 100%",
          "ACCESS GRANTED.",
          "---------------------------------",
          "  _  __                             _ ",
          " | |/ /  __ _  __   __  ___  _ __  (_)",
          " | ' /  / _` | \\ \\ / / / _ \\| '__| | |",
          " | . \\ | (_| |  \\ V / |  __/| |    | |",
          " |_|\\_\\ \\__,_|   \\_/   \\___||_|    |_|",
          "  _ __    ___   _   _   ___ ",
          " | '_ \\  / _ \\ | | | | / _ \\",
          " | |_) || (_) || |_| ||  __/",
          " | .__/  \\___/  \\__, | \\___|",
          " |_|            |___/       ",
          "---------------------------------",
          "READY."
        ];
        break;
      case 'clear':
        setHistory([]);
        setInput("");
        return;
      default:
        response = [`Command not found: '${trimmed}'. Type 'help' for options.`];
    }

    setHistory(prev => [
      ...prev,
      { text: `kd-shell > ${cmd}`, isCommand: true },
      ...response.map(r => ({ text: r, isCommand: false })),
      { text: "", isCommand: false }
    ]);
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') {
      handleCommand(input);
      setInput("");
    }
  };

  return (
    <div 
      className="glass-panel" 
      style={{
        borderRadius: 'var(--border-radius-md)',
        overflow: 'hidden',
        border: '1px solid hsl(var(--border))',
        fontFamily: 'var(--font-mono)',
        fontSize: '0.85rem',
        boxShadow: 'var(--shadow-lg)'
      }}
      onClick={focusInput}
    >
      {/* Title bar */}
      <div 
        style={{
          backgroundColor: 'hsl(var(--background-alt))',
          padding: '0.6rem 1rem',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          borderBottom: '1px solid hsl(var(--border))'
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <Terminal size={14} style={{ color: 'hsl(var(--primary))' }} />
          <span style={{ color: 'hsl(var(--foreground-muted))', fontWeight: 600 }}>developer-shell.sh</span>
        </div>
        <div style={{ display: 'flex', gap: '0.35rem' }}>
          <div style={{ width: '8px', height: '8px', borderRadius: '50%', backgroundColor: '#ef4444' }}></div>
          <div style={{ width: '8px', height: '8px', borderRadius: '50%', backgroundColor: '#eab308' }}></div>
          <div style={{ width: '8px', height: '8px', borderRadius: '50%', backgroundColor: '#22c55e' }}></div>
        </div>
      </div>

      {/* Terminal Screen */}
      <div 
        style={{
          padding: '1.25rem',
          height: '280px',
          overflowY: 'auto',
          backgroundColor: 'hsl(var(--background) / 0.85)',
          color: 'hsl(var(--foreground))',
          display: 'flex',
          flexDirection: 'column',
          gap: '0.2rem',
          textAlign: 'left'
        }}
      >
        {history.map((item, idx) => (
          <div 
            key={idx} 
            style={{ 
              color: item.isCommand ? 'hsl(var(--primary))' : 'hsl(var(--foreground))',
              whiteSpace: 'pre-wrap'
            }}
          >
            {item.text}
          </div>
        ))}
        <div ref={terminalEndRef} />
      </div>

      {/* Shell input row */}
      <div 
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: '0.5rem',
          padding: '0.6rem 1.25rem',
          backgroundColor: 'hsl(var(--background-alt) / 0.5)',
          borderTop: '1px solid hsl(var(--border))'
        }}
      >
        <span style={{ color: 'hsl(var(--accent-green))', fontWeight: 'bold' }}>kd-shell &gt;</span>
        <input 
          ref={inputRef}
          type="text" 
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={handleKeyDown}
          style={{
            flex: 1,
            background: 'none',
            border: 'none',
            outline: 'none',
            color: 'hsl(var(--foreground))',
            fontFamily: 'var(--font-mono)',
            fontSize: '0.85rem'
          }}
          placeholder="type command here..."
          aria-label="Terminal command input"
        />
        <CornerDownLeft size={12} style={{ color: 'hsl(var(--foreground-muted))' }} />
      </div>
    </div>
  );
};

export default InteractiveTerminal;
