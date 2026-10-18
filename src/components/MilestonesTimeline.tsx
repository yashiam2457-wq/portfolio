import React, { useState } from 'react';
import { milestonesData } from '../data/milestones';

export const MilestonesTimeline: React.FC = () => {
  const [selectedProject, setSelectedProject] = useState<string>('All');
  const [selectedStatus, setSelectedStatus] = useState<string>('All');

  const projects = ['All', 'VAI Operating System', 'Enterprise GraphRAG', 'Stock AI Terminal', 'Hand Sign & ASL Recognition'];
  const statuses = ['All', 'Completed', 'Hardware Verified', 'In Progress', 'Planned'];

  const filteredMilestones = milestonesData.filter((m) => {
    const matchProject = selectedProject === 'All' || m.projectTitle === selectedProject;
    const matchStatus = selectedStatus === 'All' || m.status === selectedStatus;
    return matchProject && matchStatus;
  });

  return (
    <section id="milestones" className="sec-editorial">
      <div className="container-editorial">
        
        {/* Section Header */}
        <div className="kick">
          <i></i>
          <span>Execution Track · Subsystem Milestones</span>
        </div>

        <h2 className="h-editorial-md">
          Project Progress &amp; Verification Milestones
        </h2>

        <p className="sub-editorial">
          Detailed chronological progress across low-level kernels, cryptographic subsystems, and ML retrieval pipelines.
        </p>

        {/* Project Filter Pills */}
        <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', marginTop: '28px', marginBottom: '12px' }}>
          {projects.map((proj) => (
            <button
              key={proj}
              onClick={() => setSelectedProject(proj)}
              className={selectedProject === proj ? 'pill-ac' : 'pill-dim'}
              style={{ minHeight: '34px', fontSize: '12px', padding: '0 14px' }}
            >
              {proj}
            </button>
          ))}
        </div>

        {/* Status Filter Pills */}
        <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', marginBottom: '32px' }}>
          {statuses.map((st) => (
            <button
              key={st}
              onClick={() => setSelectedStatus(st)}
              className={selectedStatus === st ? 'pill-ac' : 'pill-dim'}
              style={{ minHeight: '28px', fontSize: '11px', padding: '0 10px' }}
            >
              {st}
            </button>
          ))}
        </div>

        {/* Milestones List */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          {filteredMilestones.map((m) => (
            <div 
              key={m.id}
              className="duo-card"
              style={{
                padding: '22px 26px',
                background: 'rgba(244, 241, 234, 0.012)'
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '12px', marginBottom: '10px' }}>
                <div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '4px' }}>
                    <span style={{ fontSize: '11.5px', color: 'var(--ac)', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.08em' }}>
                      {m.projectTitle}
                    </span>
                    <span style={{ color: 'var(--dim)', fontSize: '12px' }}>· {m.phase}</span>
                  </div>
                  <h3 className="h-editorial-sm" style={{ fontSize: '20px' }}>
                    {m.name}
                  </h3>
                </div>

                <span style={{
                  fontSize: '11px',
                  fontFamily: 'var(--font-mono)',
                  color: m.status === 'Completed' || m.status === 'Hardware Verified' ? '#34d399' : 'var(--ac)',
                  border: '1px solid currentColor',
                  padding: '3px 10px',
                  borderRadius: '999px',
                  textTransform: 'uppercase',
                  fontWeight: 600,
                  letterSpacing: '0.08em'
                }}>
                  {m.status}
                </span>
              </div>

              <p style={{ fontSize: '15px', color: 'var(--mut)', lineHeight: 1.6, marginBottom: '14px' }}>
                {m.objective}
              </p>

              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', paddingTop: '12px', borderTop: '1px solid var(--hair)' }}>
                {m.technologies.map((t) => (
                  <span
                    key={t}
                    style={{
                      fontSize: '11.5px',
                      fontFamily: 'var(--font-mono)',
                      color: 'var(--dim)',
                      background: 'rgba(244, 241, 234, 0.03)',
                      padding: '2px 8px',
                      borderRadius: '4px'
                    }}
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
