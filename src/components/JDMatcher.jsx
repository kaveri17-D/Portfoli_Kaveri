import React, { useState, useEffect } from 'react';
import { Sparkles, Check, X, FileSearch } from 'lucide-react';

const MOCK_JDS = [
  {
    title: "React Developer Intern",
    text: "Seeking a Frontend Developer Intern. Must be proficient in HTML, CSS, JavaScript, and React.js. Experience with Vite, Git, GitHub, and responsive web design. Familiarity with Node.js and REST APIs is a plus. Strong problem solving and communication skills."
  },
  {
    title: "Python AI / ML Intern",
    text: "Looking for an Artificial Intelligence and Machine Learning Intern. Required skills: Python programming, SQL, basic understanding of Machine Learning Fundamentals. Familiarity with NumPy, Pandas, Scikit-learn, and Jupyter Notebook. Data Structures and Algorithms knowledge is necessary."
  }
];

export const JDMatcher = ({ demoMode }) => {
  const [jdText, setJdText] = useState("");
  const [matching, setMatching] = useState(false);
  const [result, setResult] = useState(null);

  useEffect(() => {
    if (demoMode) {
      // Prepopulate with React Dev JD
      setJdText(MOCK_JDS[0].text);
      setResult({
        score: 94,
        matched: ["HTML", "CSS", "JavaScript", "React.js", "Vite", "Git", "GitHub", "Problem Solving", "Communication"],
        missing: ["REST APIs"],
        feedback: "Excellent match! Candidate possesses over 90% of the core competencies required for this role. Missing stack is a minor nice-to-have."
      });
    }
  }, [demoMode]);

  const selectMockJd = (jd) => {
    setJdText(jd.text);
    setResult(null);
  };

  const runMatcher = () => {
    if (!jdText.trim()) return;

    setMatching(true);
    setResult(null);

    // Simple keyword scanning logic against Kaveri's actual skill profile
    const skillsToMatch = [
      { name: "React.js", keywords: ["react", "react.js", "reactjs"] },
      { name: "JavaScript", keywords: ["javascript", "js", "ecmascript"] },
      { name: "Python", keywords: ["python", "py"] },
      { name: "SQL", keywords: ["sql", "database", "query", "mysql"] },
      { name: "HTML", keywords: ["html", "html5"] },
      { name: "CSS", keywords: ["css", "css3", "styling"] },
      { name: "Git", keywords: ["git", "version control"] },
      { name: "GitHub", keywords: ["github"] },
      { name: "C++", keywords: ["c++", "cpp"] },
      { name: "Data Structures", keywords: ["dsa", "data structures", "algorithms"] },
      { name: "Problem Solving", keywords: ["problem solving", "analytical"] },
      { name: "Communication", keywords: ["communication", "teamwork", "collaborate"] },
      { name: "Machine Learning", keywords: ["machine learning", "ml", "scikit-learn", "pandas", "numpy"] }
    ];

    setTimeout(() => {
      const lowerJd = jdText.toLowerCase();
      const matched = [];
      const missing = [];

      skillsToMatch.forEach(skill => {
        const hasMatch = skill.keywords.some(kw => lowerJd.includes(kw));
        if (hasMatch) {
          matched.push(skill.name);
        }
      });

      // Define some typical JD keywords that might be missing
      const typicalSWEKeywords = ["docker", "kubernetes", "aws", "typescript", "testing", "rest apis", "ci/cd", "graphql", "node.js"];
      typicalSWEKeywords.forEach(kw => {
        if (lowerJd.includes(kw)) {
          // Check if candidate lists it (Kaveri's resume has Node.js and Docker in currently learning, but not fully active yet)
          if (kw === 'node.js') {
            matched.push("Node.js (In Progress)");
          } else {
            missing.push(kw.charAt(0).toUpperCase() + kw.slice(1));
          }
        }
      });

      // Calculate score based on matches
      const totalKeywordsToCheck = matched.length + missing.length;
      const score = totalKeywordsToCheck > 0 
        ? Math.round((matched.length / totalKeywordsToCheck) * 100) 
        : 50;

      let feedback = "Good alignment with core fundamentals. Consider bolstering backend frameworks or containerization knowledge.";
      if (score >= 85) {
        feedback = "Outstanding alignment! The candidate matches almost all technical stacks and soft skill parameters for this role.";
      } else if (score < 65) {
        feedback = "Moderate alignment. Candidate has strong frontend basics but lacks domain-specific libraries mentioned in the JD.";
      }

      setResult({
        score,
        matched,
        missing: missing.length > 0 ? missing : ["None"],
        feedback
      });
      setMatching(false);
    }, 1500);
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.5rem' }}>
        <h4 style={{ fontSize: '1rem', fontWeight: 600 }}>JD Alignment Matcher</h4>
        <div style={{ display: 'flex', gap: '0.35rem' }}>
          {MOCK_JDS.map((jd, idx) => (
            <button 
              key={idx} 
              type="button" 
              onClick={() => selectMockJd(jd)}
              className="btn btn-secondary btn-sm"
              style={{ fontSize: '0.75rem', padding: '0.25rem 0.5rem' }}
            >
              Load {jd.title}
            </button>
          ))}
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.25rem' }}>
        {/* Input Pane */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
          <textarea
            value={jdText}
            onChange={(e) => { setJdText(e.target.value); setResult(null); }}
            placeholder="Paste a Job Description here to analyze keyword alignment..."
            style={{
              width: '100%',
              height: '180px',
              padding: '0.75rem',
              backgroundColor: 'hsl(var(--background))',
              border: '1px solid hsl(var(--border))',
              borderRadius: 'var(--border-radius-sm)',
              color: 'hsl(var(--foreground))',
              fontFamily: 'var(--font-sans)',
              fontSize: '0.85rem',
              resize: 'none',
              outline: 'none'
            }}
            aria-label="Job description content"
          />
          <button 
            onClick={runMatcher} 
            disabled={!jdText.trim() || matching}
            className="btn btn-primary"
            style={{ width: '100%', gap: '0.35rem' }}
          >
            {matching ? (
              <>
                <FileSearch size={16} className="animate-spin" />
                <span>Comparing skills...</span>
              </>
            ) : (
              <>
                <Sparkles size={16} />
                <span>Check JD Fit</span>
              </>
            )}
          </button>
        </div>

        {/* Results Pane */}
        <div 
          style={{
            border: '1px solid hsl(var(--border))',
            borderRadius: 'var(--border-radius-sm)',
            padding: '1rem',
            backgroundColor: 'hsl(var(--background-alt) / 0.3)',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            minHeight: '220px',
            textAlign: 'left'
          }}
        >
          {matching && (
            <div style={{ textAlign: 'center', color: 'hsl(var(--foreground-muted))', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.5rem' }}>
              <FileSearch size={32} className="animate-pulse" style={{ color: 'hsl(var(--primary))' }} />
              <span style={{ fontSize: '0.85rem' }}>Analyzing lexical matching vectors...</span>
            </div>
          )}

          {!matching && !result && (
            <div style={{ textAlign: 'center', color: 'hsl(var(--foreground-muted))', padding: '1rem' }}>
              <p style={{ fontSize: '0.85rem' }}>Paste a job description on the left and click **Check JD Fit** to run compliance scanner.</p>
            </div>
          )}

          {!matching && result && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', height: '100%' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid hsl(var(--border))', paddingBottom: '0.5rem' }}>
                <span style={{ fontSize: '0.85rem', fontWeight: 700 }}>Match Analytics</span>
                <span className="mono-font" style={{ fontSize: '1.125rem', fontWeight: 'bold', color: result.score >= 80 ? 'hsl(var(--accent-green))' : 'hsl(var(--accent-yellow))' }}>
                  {result.score}% FIT
                </span>
              </div>

              <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                <p style={{ fontSize: '0.8rem', color: 'hsl(var(--foreground-muted))', fontStyle: 'italic' }}>
                  "{result.feedback}"
                </p>

                <div>
                  <span style={{ fontSize: '0.725rem', fontWeight: 600, color: 'hsl(var(--accent-green))' }}>Keywords Matched:</span>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.2rem', marginTop: '0.15rem' }}>
                    {result.matched.map((kw, idx) => (
                      <span key={idx} style={{ fontSize: '0.65rem', display: 'inline-flex', alignItems: 'center', gap: '0.15rem', color: 'hsl(var(--accent-green))', backgroundColor: 'hsl(var(--accent-green) / 0.1)', padding: '0.1rem 0.35rem', borderRadius: '3px' }}>
                        <Check size={10} />
                        {kw}
                      </span>
                    ))}
                  </div>
                </div>

                {result.missing.length > 0 && result.missing[0] !== "None" && (
                  <div>
                    <span style={{ fontSize: '0.725rem', fontWeight: 600, color: 'rgb(239, 68, 68)' }}>JD Gaps Detected:</span>
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.2rem', marginTop: '0.15rem' }}>
                      {result.missing.map((kw, idx) => (
                        <span key={idx} style={{ fontSize: '0.65rem', display: 'inline-flex', alignItems: 'center', gap: '0.15rem', color: 'rgb(239, 68, 68)', backgroundColor: 'rgba(239, 68, 68, 0.1)', padding: '0.1rem 0.35rem', borderRadius: '3px' }}>
                          <X size={10} />
                          {kw}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default JDMatcher;
