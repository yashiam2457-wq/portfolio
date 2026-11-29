import React, { useEffect } from 'react';
import { 
  X, 
  Sliders, 
  AlertTriangle, 
  GitBranch,
  ArrowUpRight,
  CheckCircle2
} from 'lucide-react';
import { Project } from '../types/portfolio';

interface ProjectModalProps {
  project: Project | null;
  onClose: () => void;
}

export const ProjectModal: React.FC<ProjectModalProps> = ({ project, onClose }) => {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };

    if (project) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    }

    return () => {
      document.body.style.overflow = 'unset';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div 
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        zIndex: 200,
        background: 'rgba(10, 10, 10, 0.88)',
        backdropFilter: 'blur(12px)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: 'clamp(16px, 3vw, 32px)'
      }}
      onClick={onClose}
    >
      <div 
        style={{
          width: '100%',
          maxWidth: '1000px',
          maxHeight: '92vh',
          overflowY: 'auto',
          background: '#0d0d0c',
          border: '1px solid rgba(37, 99, 235, 0.35)',
          borderRadius: '16px',
          boxShadow: '0 20px 60px rgba(0, 0, 0, 0.8), 0 0 40px rgba(37, 99, 235, 0.1)',
          padding: 'clamp(24px, 4vw, 42px)',
          position: 'relative'
        }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Header */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', borderBottom: '1px solid var(--hair)', paddingBottom: '20px', marginBottom: '28px', flexWrap: 'wrap', gap: '16px' }}>
          <div>
            <div className="kick" style={{ marginBottom: '10px' }}>
              <i></i>
              <span>{project.codename.replace(/_/g, ' ')} · Version {project.version} · {project.period}</span>
            </div>

            <h2 className="h-editorial-md" style={{ color: 'var(--fg)', marginBottom: '8px' }}>
              {project.title}
            </h2>
            <p style={{ fontSize: '16px', color: 'var(--mut)', fontWeight: 500 }}>
              {project.tagline}
            </p>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '12px', flexWrap: 'wrap' }}>
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="pill-ac"
                style={{ minHeight: '38px', fontSize: '12px' }}
              >
                <span>{project.liveUrl.includes('pradite') ? 'Visit Pradite' : project.liveUrl.includes('nerdlume') ? 'Visit NerdLume' : 'Live Platform'}</span>
                <ArrowUpRight size={14} />
              </a>
            )}

            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="pill-ac"
                style={{ minHeight: '38px', fontSize: '12px' }}
              >
                <GitBranch size={14} />
                <span>Source Code</span>
                <ArrowUpRight size={14} />
              </a>
            )}

            <button
              onClick={onClose}
              aria-label="Close modal"
              style={{
                background: 'rgba(244, 241, 234, 0.05)',
                border: '1px solid var(--hair)',
                color: 'var(--fg)',
                padding: '8px',
                borderRadius: '50%',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                transition: 'all 0.15s ease'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.borderColor = 'var(--ac)';
                e.currentTarget.style.color = 'var(--ac)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.borderColor = 'var(--hair)';
                e.currentTarget.style.color = 'var(--fg)';
              }}
            >
              <X size={20} />
            </button>
          </div>
        </div>

        {/* Technical Architecture & System Specifications */}
        <div style={{
          background: '#0d0e12',
          border: '1px solid var(--hair)',
          borderRadius: '12px',
          marginBottom: '32px',
          overflow: 'hidden'
        }}>
          <div style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            background: '#121319',
            padding: '12px 18px',
            borderBottom: '1px solid var(--hair)',
            flexWrap: 'wrap',
            gap: '8px'
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <Sliders size={14} color="var(--ac)" />
              <span style={{ fontFamily: 'var(--font-mono)', fontSize: '12.5px', color: 'var(--fg)', fontWeight: 600, letterSpacing: '0.04em' }}>
                System Architecture &amp; Key Parameters
              </span>
            </div>

            <span style={{
              fontSize: '11px',
              fontFamily: 'var(--font-mono)',
              color: 'var(--ac)',
              border: '1px solid rgba(37, 99, 235, 0.35)',
              padding: '2px 10px',
              borderRadius: '999px',
              fontWeight: 600
            }}>
              {project.codename.replace(/_/g, ' ')} · {project.version}
            </span>
          </div>

          {/* Metrics Grid */}
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
            gap: '12px',
            padding: '18px'
          }}>
            {project.metrics.map((m, idx) => (
              <div key={idx} style={{
                background: 'rgba(255, 255, 255, 0.02)',
                border: '1px solid var(--hair)',
                borderRadius: '8px',
                padding: '12px 14px',
                display: 'flex',
                flexDirection: 'column',
                gap: '4px'
              }}>
                <span style={{ fontSize: '10px', fontFamily: 'var(--font-mono)', color: 'var(--dim)', textTransform: 'uppercase', letterSpacing: '0.06em' }}>
                  {m.label}
                </span>
                <span style={{ fontSize: '14px', fontWeight: 600, color: 'var(--fg)', fontFamily: 'var(--font-mono)' }}>
                  {m.value}
                </span>
                <span style={{ fontSize: '11.5px', color: 'var(--mut)', lineHeight: 1.4 }}>
                  {m.detail}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Section 1: Problem Statement & Architectural Overview */}
        <div style={{ marginBottom: '32px' }}>
          <h3 className="h-editorial-sm" style={{ marginBottom: '14px' }}>
            01. Problem Statement &amp; Engineering Approach
          </h3>
          <div style={{ border: '1px solid var(--hair)', borderRadius: '10px', padding: '18px', background: 'rgba(244, 241, 234, 0.015)', marginBottom: '14px' }}>
            <div style={{ fontSize: '11px', color: 'var(--ac)', textTransform: 'uppercase', letterSpacing: '0.12em', fontWeight: 600, marginBottom: '6px' }}>
              The Problem:
            </div>
            <p style={{ fontSize: '15px', color: 'var(--mut)', lineHeight: 1.65 }}>
              {project.problemStatement}
            </p>
          </div>

          <div style={{ border: '1px solid var(--hair)', borderRadius: '10px', padding: '18px', background: 'rgba(244, 241, 234, 0.015)' }}>
            <div style={{ fontSize: '11px', color: 'var(--ac)', textTransform: 'uppercase', letterSpacing: '0.12em', fontWeight: 600, marginBottom: '6px' }}>
              Architectural Overview:
            </div>
            <p style={{ fontSize: '15px', color: 'var(--mut)', lineHeight: 1.65 }}>
              {project.architecturalOverview}
            </p>
          </div>
        </div>

        {/* Section 2: Subsystems Breakdown */}
        <div style={{ marginBottom: '32px' }}>
          <h3 className="h-editorial-sm" style={{ marginBottom: '14px' }}>
            02. Subsystems &amp; Core Components
          </h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
            {project.subsystems.map((sub, idx) => (
              <div 
                key={idx}
                style={{
                  border: '1px solid var(--hair)',
                  borderRadius: '10px',
                  padding: '14px 18px',
                  background: 'rgba(244, 241, 234, 0.015)',
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'flex-start',
                  flexWrap: 'wrap',
                  gap: '12px'
                }}
              >
                <div style={{ maxWidth: '640px' }}>
                  <div style={{ fontWeight: 600, color: 'var(--fg)', fontSize: '15px', marginBottom: '4px' }}>
                    {sub.name}
                  </div>
                  <div style={{ fontSize: '14px', color: 'var(--mut)', lineHeight: 1.55 }}>
                    {sub.responsibility}
                  </div>
                </div>

                <div style={{ textAlign: 'right' }}>
                  <span style={{ fontFamily: 'var(--font-mono)', fontSize: '12px', color: 'var(--ac)', background: 'rgba(37, 99, 235, 0.08)', padding: '3px 8px', borderRadius: '4px' }}>
                    {sub.evidence}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Section 3: Technical Decisions */}
        <div style={{ marginBottom: '32px' }}>
          <h3 className="h-editorial-sm" style={{ marginBottom: '14px' }}>
            03. Architectural Trade-offs &amp; Decisions
          </h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            {project.techDecisions.map((td, idx) => (
              <div key={idx} style={{ border: '1px solid var(--hair)', borderRadius: '10px', padding: '16px 18px', background: 'rgba(244, 241, 234, 0.015)' }}>
                <div style={{ fontWeight: 700, color: 'var(--fg)', fontSize: '15.5px', marginBottom: '6px' }}>
                  {td.choice}
                </div>
                <div style={{ fontSize: '14px', color: 'var(--mut)', lineHeight: 1.6, marginBottom: '6px' }}>
                  <b>Rationale: </b>{td.rationale}
                </div>
                <div style={{ fontSize: '13px', color: 'var(--dim)' }}>
                  <b>Alternative Considered: </b>{td.alternativeConsidered}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Section 4: Engineering Challenges */}
        <div style={{ marginBottom: '32px' }}>
          <h3 className="h-editorial-sm" style={{ marginBottom: '14px' }}>
            04. Engineering Challenges &amp; Measurable Outcomes
          </h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            {project.challenges.map((ch, idx) => (
              <div key={idx} style={{ border: '1px solid var(--hair)', borderRadius: '10px', padding: '16px 18px', background: 'rgba(244, 241, 234, 0.015)' }}>
                <div style={{ fontWeight: 600, color: 'var(--fg)', fontSize: '15px', marginBottom: '6px' }}>
                  {ch.challenge}
                </div>
                <div style={{ fontSize: '14px', color: 'var(--mut)', lineHeight: 1.6, marginBottom: '8px' }}>
                  {ch.solution}
                </div>
                <div style={{ fontSize: '13.5px', color: 'var(--ac)', background: 'rgba(37, 99, 235, 0.06)', padding: '6px 10px', borderRadius: '4px', borderLeft: '2px solid var(--ac)' }}>
                  <b>Measured Outcome: </b>{ch.measuredOutcome}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Section 5: Verification & Constraints */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '18px' }} className="modal-two-col">
          <div style={{ border: '1px solid var(--hair)', borderRadius: '10px', padding: '18px', background: 'rgba(244, 241, 234, 0.015)' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--ac)', fontSize: '13px', fontWeight: 600, marginBottom: '10px', letterSpacing: '0.04em' }}>
              <CheckCircle2 size={15} />
              <span>Verification Method</span>
            </div>
            <div style={{ fontFamily: 'var(--font-mono)', fontSize: '12px', background: '#0a0a09', padding: '8px 12px', borderRadius: '4px', color: 'var(--fg)', marginBottom: '8px' }}>
              $ {project.validationDetails.command}
            </div>
            <div style={{ fontSize: '13px', color: 'var(--mut)' }}>
              {project.validationDetails.evidence}
            </div>
          </div>

          <div style={{ border: '1px solid var(--hair)', borderRadius: '10px', padding: '18px', background: 'rgba(244, 241, 234, 0.015)' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--dim)', fontSize: '13px', fontWeight: 600, marginBottom: '10px', letterSpacing: '0.04em' }}>
              <AlertTriangle size={15} />
              <span>Known Constraints</span>
            </div>
            <ul style={{ paddingLeft: '18px', fontSize: '13px', color: 'var(--mut)', lineHeight: 1.6 }}>
              {project.limitations.map((lim, idx) => (
                <li key={idx} style={{ marginBottom: '4px' }}>{lim}</li>
              ))}
            </ul>
          </div>
        </div>

      </div>

      <style>{`
        @media (max-width: 720px) {
          .modal-two-col {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </div>
  );
};
