import React, { useState, useEffect } from 'react';
import { Plus, ArrowRight, ArrowLeft, Trash2, Calendar, MapPin } from 'lucide-react';

const DEFAULT_APPLICATIONS = [
  { id: '1', company: 'Vercel', role: 'Frontend Engineer Intern', status: 'Interviewing', date: '2026-06-15', location: 'Remote' },
  { id: '2', company: 'Stripe', role: 'Software Engineer Intern', status: 'Applied', date: '2026-06-18', location: 'Bengaluru, India' },
  { id: '3', company: 'Linear', role: 'Product Engineer Intern', status: 'Offer', date: '2026-06-10', location: 'Remote' },
  { id: '4', company: 'Notion', role: 'Software Dev Intern', status: 'Applied', date: '2026-06-20', location: 'Hybrid' }
];

export const KanbanTracker = ({ demoMode, setAppCountState }) => {
  const [apps, setApps] = useState(() => {
    const saved = localStorage.getItem('internhq_apps');
    if (saved) return JSON.parse(saved);
    return DEFAULT_APPLICATIONS;
  });

  const [newCompany, setNewCompany] = useState("");
  const [newRole, setNewRole] = useState("");
  const [newStatus, setNewStatus] = useState("Applied");
  const [showAddForm, setShowAddForm] = useState(false);

  useEffect(() => {
    localStorage.setItem('internhq_apps', JSON.stringify(apps));
    if (setAppCountState) {
      setAppCountState(apps.length);
    }
  }, [apps, setAppCountState]);

  useEffect(() => {
    if (demoMode) {
      setApps(DEFAULT_APPLICATIONS);
    }
  }, [demoMode]);

  const addApplication = (e) => {
    e.preventDefault();
    if (!newCompany || !newRole) return;
    
    const newApp = {
      id: Date.now().toString(),
      company: newCompany,
      role: newRole,
      status: newStatus,
      date: new Date().toISOString().split('T')[0],
      location: 'Nagpur, India'
    };

    setApps(prev => [newApp, ...prev]);
    setNewCompany("");
    setNewRole("");
    setShowAddForm(false);
  };

  const deleteApp = (id) => {
    setApps(prev => prev.filter(app => app.id !== id));
  };

  const shiftStatus = (id, direction) => {
    const statuses = ["Applied", "Interviewing", "Offer", "Rejected"];
    setApps(prev => prev.map(app => {
      if (app.id !== id) return app;
      const currentIdx = statuses.indexOf(app.status);
      let nextIdx = currentIdx + direction;
      if (nextIdx >= 0 && nextIdx < statuses.length) {
        return { ...app, status: statuses[nextIdx] };
      }
      return app;
    }));
  };

  const getColApps = (status) => apps.filter(app => app.status === status);

  const columns = [
    { title: "Applied", status: "Applied", color: "hsl(var(--accent-blue))" },
    { title: "Interviewing", status: "Interviewing", color: "hsl(var(--accent-yellow))" },
    { title: "Offer 🎉", status: "Offer", color: "hsl(var(--accent-green))" },
    { title: "Rejected", status: "Rejected", color: "rgb(239, 68, 68)" }
  ];

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <h4 style={{ fontSize: '1rem', fontWeight: 600 }}>Internship Pipeline</h4>
        <button 
          onClick={() => setShowAddForm(!showAddForm)}
          className="btn btn-primary btn-sm"
          style={{ gap: '0.25rem' }}
        >
          <Plus size={14} />
          <span>Add Application</span>
        </button>
      </div>

      {showAddForm && (
        <form 
          onSubmit={addApplication}
          className="glass-panel"
          style={{
            padding: '1.25rem',
            borderRadius: 'var(--border-radius-md)',
            border: '1px solid hsl(var(--border))',
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
            gap: '1rem',
            alignItems: 'end'
          }}
        >
          <div>
            <label style={{ display: 'block', fontSize: '0.75rem', fontWeight: 600, marginBottom: '0.35rem', color: 'hsl(var(--foreground-muted))' }}>Company</label>
            <input 
              type="text" 
              value={newCompany}
              onChange={(e) => setNewCompany(e.target.value)}
              placeholder="e.g. Stripe"
              style={{
                width: '100%',
                padding: '0.5rem',
                backgroundColor: 'hsl(var(--background))',
                border: '1px solid hsl(var(--border))',
                borderRadius: 'var(--border-radius-sm)',
                color: 'hsl(var(--foreground))',
                fontSize: '0.85rem'
              }}
              required
            />
          </div>
          <div>
            <label style={{ display: 'block', fontSize: '0.75rem', fontWeight: 600, marginBottom: '0.35rem', color: 'hsl(var(--foreground-muted))' }}>Role</label>
            <input 
              type="text" 
              value={newRole}
              onChange={(e) => setNewRole(e.target.value)}
              placeholder="e.g. Software Engineer Intern"
              style={{
                width: '100%',
                padding: '0.5rem',
                backgroundColor: 'hsl(var(--background))',
                border: '1px solid hsl(var(--border))',
                borderRadius: 'var(--border-radius-sm)',
                color: 'hsl(var(--foreground))',
                fontSize: '0.85rem'
              }}
              required
            />
          </div>
          <div>
            <label style={{ display: 'block', fontSize: '0.75rem', fontWeight: 600, marginBottom: '0.35rem', color: 'hsl(var(--foreground-muted))' }}>Status</label>
            <select 
              value={newStatus}
              onChange={(e) => setNewStatus(e.target.value)}
              style={{
                width: '100%',
                padding: '0.5rem',
                backgroundColor: 'hsl(var(--background))',
                border: '1px solid hsl(var(--border))',
                borderRadius: 'var(--border-radius-sm)',
                color: 'hsl(var(--foreground))',
                fontSize: '0.85rem'
              }}
            >
              <option value="Applied">Applied</option>
              <option value="Interviewing">Interviewing</option>
              <option value="Offer">Offer</option>
              <option value="Rejected">Rejected</option>
            </select>
          </div>
          <div style={{ display: 'flex', gap: '0.5rem' }}>
            <button type="submit" className="btn btn-primary btn-sm" style={{ flex: 1 }}>Save</button>
            <button type="button" onClick={() => setShowAddForm(false)} className="btn btn-secondary btn-sm" style={{ flex: 1 }}>Cancel</button>
          </div>
        </form>
      )}

      {/* Pipeline Grid */}
      <div className="kanban-board">
        {columns.map(col => {
          const colApps = getColApps(col.status);
          return (
            <div key={col.status} className="kanban-column">
              <div className="kanban-column-header">
                <span className="kanban-column-title" style={{ color: col.color }}>
                  <span style={{ display: 'inline-block', width: '6px', height: '6px', borderRadius: '50%', backgroundColor: col.color }}></span>
                  {col.title}
                </span>
                <span className="kanban-column-count">{colApps.length}</span>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem', flex: 1, overflowY: 'auto' }}>
                {colApps.length === 0 ? (
                  <div style={{
                    fontSize: '0.75rem',
                    color: 'hsl(var(--foreground-muted))',
                    textAlign: 'center',
                    padding: '2rem 1rem',
                    border: '1px dashed hsl(var(--border))',
                    borderRadius: 'var(--border-radius-sm)',
                    margin: 'auto 0'
                  }}>
                    Empty column
                  </div>
                ) : (
                  colApps.map(app => (
                    <div key={app.id} className="kanban-card">
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                        <span className="kanban-card-company">{app.company}</span>
                        <button 
                          onClick={() => deleteApp(app.id)}
                          style={{ background: 'none', border: 'none', color: 'hsl(var(--foreground-muted))', cursor: 'pointer', padding: '0.1rem' }}
                          aria-label="Delete application"
                        >
                          <Trash2 size={12} />
                        </button>
                      </div>
                      <span className="kanban-card-role">{app.role}</span>
                      
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginTop: '0.35rem', flexWrap: 'wrap' }}>
                        <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.2rem', fontSize: '0.65rem', color: 'hsl(var(--foreground-muted))' }}>
                          <MapPin size={10} />
                          {app.location}
                        </span>
                        <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.2rem', fontSize: '0.65rem', color: 'hsl(var(--foreground-muted))' }}>
                          <Calendar size={10} />
                          {app.date}
                        </span>
                      </div>

                      {/* Shift controls */}
                      <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '0.35rem', marginTop: '0.5rem', borderTop: '1px solid hsl(var(--border) / 0.5)', paddingTop: '0.35rem' }}>
                        {app.status !== 'Applied' && (
                          <button 
                            onClick={() => shiftStatus(app.id, -1)}
                            className="btn btn-secondary btn-icon-only"
                            style={{ padding: '0.15rem 0.35rem', borderRadius: '4px' }}
                            aria-label="Move left"
                          >
                            <ArrowLeft size={10} />
                          </button>
                        )}
                        {app.status !== 'Rejected' && (
                          <button 
                            onClick={() => shiftStatus(app.id, 1)}
                            className="btn btn-secondary btn-icon-only"
                            style={{ padding: '0.15rem 0.35rem', borderRadius: '4px' }}
                            aria-label="Move right"
                          >
                            <ArrowRight size={10} />
                          </button>
                        )}
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default KanbanTracker;
