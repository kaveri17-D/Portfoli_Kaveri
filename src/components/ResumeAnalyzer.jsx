import React, { useState, useEffect } from 'react';
import { UploadCloud, FileText, CheckCircle2, AlertTriangle, Play, RefreshCw } from 'lucide-react';

export const ResumeAnalyzer = ({ demoMode }) => {
  const [file, setFile] = useState(null);
  const [analyzing, setAnalyzing] = useState(false);
  const [progress, setProgress] = useState(0);
  const [statusText, setStatusText] = useState("");
  const [report, setReport] = useState(null);

  useEffect(() => {
    if (demoMode) {
      // Preload active sample report
      setFile({ name: "KaveriDoye_Resume.pdf", size: "42 KB" });
      setReport({
        score: 88,
        parsedSections: ["Objective", "Education", "Projects", "Skills", "Extracurriculars"],
        strengths: ["Clean one-page layout", "Includes modern full stack projects", "Strong baseline languages: Python, C++, SQL", "Clear data structures & algorithm mention"],
        recommendations: [
          "Docker and Node.js are currently missing in action. Consider adding them to your core skills grid.",
          "Add cloud deployment details for React applications (e.g., Vercel, Netlify).",
          "Ensure your LeetCode profile has active links."
        ],
        keywordsMatched: ["React.js", "JavaScript", "Python", "SQL", "HTML/CSS", "Git", "GitHub"]
      });
    }
  }, [demoMode]);

  const handleUpload = (e) => {
    const uploadedFile = e.target.files?.[0];
    if (!uploadedFile) return;

    setFile({
      name: uploadedFile.name,
      size: `${(uploadedFile.size / 1024).toFixed(1)} KB`
    });
    setReport(null);
  };

  const startAnalysis = () => {
    if (!file) return;

    setAnalyzing(true);
    setProgress(0);
    setReport(null);

    const steps = [
      { p: 15, text: "Extracting raw PDF text content..." },
      { p: 40, text: "Parsing structural sections (Education, Projects, Skills)..." },
      { p: 70, text: "Analyzing keyword densities relative to SWE Intern templates..." },
      { p: 90, text: "Evaluating layout metrics and readability index..." },
      { p: 100, text: "Compiling diagnostic report..." }
    ];

    let currentStep = 0;
    const interval = setInterval(() => {
      if (currentStep < steps.length) {
        setProgress(steps[currentStep].p);
        setStatusText(steps[currentStep].text);
        currentStep++;
      } else {
        clearInterval(interval);
        setTimeout(() => {
          setAnalyzing(false);
          setReport({
            score: file.name.includes("KaveriDoye") ? 92 : 78,
            parsedSections: ["Objective", "Education", "Projects", "Skills", "Extracurriculars"],
            strengths: file.name.includes("KaveriDoye") 
              ? ["Vite/React stack matches modern engineering setups", "Clear git workflow listed", "Cleared SIH rounds (proves problem solving)"] 
              : ["Sections are correctly structured", "Contact information verified"],
            recommendations: file.name.includes("KaveriDoye") 
              ? [
                  "Add Docker configuration details for your full stack projects.",
                  "Add database indexing details in backend projects to show scale competency."
                ]
              : [
                  "Include more projects showing end-to-end deployment.",
                  "Integrate Tailwind or CSS custom systems keywords.",
                  "Add more focus on Problem Solving or competitive programming."
                ],
            keywordsMatched: file.name.includes("KaveriDoye")
              ? ["React.js", "Vite", "JavaScript", "Python", "SQL", "Git", "C++", "DSA"]
              : ["JavaScript", "HTML", "CSS", "SQL"]
          });
        }, 500);
      }
    }, 800);
  };

  const resetAnalyzer = () => {
    setFile(null);
    setReport(null);
    setProgress(0);
    setAnalyzing(false);
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
      <h4 style={{ fontSize: '1rem', fontWeight: 600 }}>Resume Parsing Diagnostic</h4>

      {!file ? (
        <div 
          style={{
            border: '2px dashed hsl(var(--border))',
            borderRadius: 'var(--border-radius-md)',
            padding: '2.5rem 1.5rem',
            textAlign: 'center',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: '0.75rem',
            backgroundColor: 'hsl(var(--background-alt) / 0.3)',
            cursor: 'pointer'
          }}
          onClick={() => document.getElementById('resume-file-input').click()}
        >
          <input 
            id="resume-file-input" 
            type="file" 
            accept=".pdf,.docx" 
            onChange={handleUpload} 
            style={{ display: 'none' }} 
          />
          <UploadCloud size={36} style={{ color: 'hsl(var(--primary))' }} />
          <div>
            <p style={{ fontWeight: 600, fontSize: '0.9rem' }}>Drag & drop your resume, or browse</p>
            <p style={{ fontSize: '0.75rem', color: 'hsl(var(--foreground-muted))', marginTop: '0.15rem' }}>Supports PDF and DOCX (Max 5MB)</p>
          </div>
        </div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          {/* File Card */}
          <div 
            style={{
              padding: '0.85rem 1rem',
              backgroundColor: 'hsl(var(--background-alt))',
              border: '1px solid hsl(var(--border))',
              borderRadius: 'var(--border-radius-sm)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between'
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
              <FileText size={20} style={{ color: 'hsl(var(--primary))' }} />
              <div style={{ textAlign: 'left' }}>
                <p style={{ fontSize: '0.875rem', fontWeight: 600 }}>{file.name}</p>
                <p style={{ fontSize: '0.7rem', color: 'hsl(var(--foreground-muted))' }}>{file.size}</p>
              </div>
            </div>
            {!analyzing && !report && (
              <div style={{ display: 'flex', gap: '0.5rem' }}>
                <button onClick={startAnalysis} className="btn btn-primary btn-sm" style={{ gap: '0.25rem' }}>
                  <Play size={12} />
                  <span>Analyze</span>
                </button>
                <button onClick={resetAnalyzer} className="btn btn-secondary btn-sm">Remove</button>
              </div>
            )}
            {report && (
              <button onClick={resetAnalyzer} className="btn btn-secondary btn-sm" style={{ gap: '0.25rem' }}>
                <RefreshCw size={12} />
                <span>Upload New</span>
              </button>
            )}
          </div>

          {/* Analyzing Progress */}
          {analyzing && (
            <div className="glass-panel" style={{ padding: '1.25rem', borderRadius: 'var(--border-radius-md)', border: '1px solid hsl(var(--border))' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem', fontWeight: 600, marginBottom: '0.5rem' }}>
                <span>{statusText}</span>
                <span className="mono-font" style={{ color: 'hsl(var(--primary))' }}>{progress}%</span>
              </div>
              <div style={{ height: '6px', width: '100%', backgroundColor: 'hsl(var(--border))', borderRadius: '3px', overflow: 'hidden' }}>
                <div style={{ height: '100%', width: `${progress}%`, backgroundColor: 'hsl(var(--primary))', transition: 'width 0.4s ease' }} />
              </div>
            </div>
          )}

          {/* Report output */}
          {report && (
            <div 
              style={{
                display: 'grid',
                gridTemplateColumns: '150px 1fr',
                gap: '1.5rem',
                border: '1px solid hsl(var(--border))',
                borderRadius: 'var(--border-radius-md)',
                padding: '1.5rem',
                backgroundColor: 'hsl(var(--background) / 0.5)'
              }}
            >
              {/* Radial or text score container */}
              <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', borderRight: '1px solid hsl(var(--border))', paddingRight: '1.5rem' }}>
                <div style={{
                  width: '90px',
                  height: '90px',
                  borderRadius: '50%',
                  border: '5px solid hsl(var(--border))',
                  borderTopColor: 'hsl(var(--primary))',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '1.5rem',
                  fontWeight: 800,
                  fontFamily: 'var(--font-mono)'
                }}>
                  {report.score}
                </div>
                <span style={{ fontSize: '0.725rem', fontWeight: 600, color: 'hsl(var(--foreground-muted))', marginTop: '0.5rem', textTransform: 'uppercase' }}>Readiness Score</span>
              </div>

              {/* Strength & gaps output */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', textAlign: 'left' }}>
                <div>
                  <h5 style={{ fontSize: '0.85rem', fontWeight: 700, display: 'flex', alignItems: 'center', gap: '0.35rem', color: 'hsl(var(--accent-green))', marginBottom: '0.35rem' }}>
                    <CheckCircle2 size={14} />
                    <span>Identified Strengths</span>
                  </h5>
                  <ul style={{ paddingLeft: '1.25rem', fontSize: '0.8rem', color: 'hsl(var(--foreground-muted))', display: 'flex', flexDirection: 'column', gap: '0.15rem' }}>
                    {report.strengths.map((str, idx) => <li key={idx}>{str}</li>)}
                  </ul>
                </div>

                <div>
                  <h5 style={{ fontSize: '0.85rem', fontWeight: 700, display: 'flex', alignItems: 'center', gap: '0.35rem', color: 'hsl(var(--accent-yellow))', marginBottom: '0.35rem' }}>
                    <AlertTriangle size={14} />
                    <span>Skill Gaps / Recommendations</span>
                  </h5>
                  <ul style={{ paddingLeft: '1.25rem', fontSize: '0.8rem', color: 'hsl(var(--foreground-muted))', display: 'flex', flexDirection: 'column', gap: '0.15rem' }}>
                    {report.recommendations.map((rec, idx) => <li key={idx}>{rec}</li>)}
                  </ul>
                </div>

                <div style={{ borderTop: '1px solid hsl(var(--border))', paddingTop: '0.75rem' }}>
                  <span style={{ fontSize: '0.75rem', fontWeight: 600, color: 'hsl(var(--foreground-muted))' }}>Keywords Matched: </span>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.25rem', marginTop: '0.25rem' }}>
                    {report.keywordsMatched.map((kw, idx) => (
                      <span key={idx} className="mono-font" style={{ fontSize: '0.65rem', padding: '0.05rem 0.4rem', backgroundColor: 'hsl(var(--border) / 0.5)', borderRadius: '3px', border: '1px solid hsl(var(--border))' }}>
                        {kw}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default ResumeAnalyzer;
