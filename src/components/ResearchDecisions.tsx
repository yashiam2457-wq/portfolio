import React from 'react';
import { Quote } from 'lucide-react';
import { researchDecisions } from '../data/research';

export const ResearchDecisions: React.FC = () => {
  return (
    <section id="research" className="sec-editorial">
      <div className="container-editorial">
        
        {/* Section Header */}
        <div className="kick">
          <i></i>
          <span>Architecture &amp; Technical Decisions</span>
        </div>

        <h2 className="h-editorial-md">
          Research Investigations &amp; Trade-Offs
        </h2>

        <p className="sub-editorial">
          Systems engineering requires deliberate trade-offs rather than default framework adoption. Key investigations, literature citations, and decisions made across the codebases.
        </p>

        {/* Research Decisions Grid */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px', marginTop: '40px' }}>
          {researchDecisions.map((rd) => (
            <div key={rd.id} className="duo-card" style={{ padding: 'clamp(22px, 3vw, 32px)' }}>
              
              {/* Header */}
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '10px', marginBottom: '14px' }}>
                <div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '4px' }}>
                    <span style={{ fontSize: '11.5px', color: 'var(--ac)', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.08em' }}>
                      {rd.project}
                    </span>
                    <span style={{ color: 'var(--dim)', fontSize: '12px' }}>· {rd.domain}</span>
                  </div>

                  <h3 className="h-editorial-sm" style={{ fontSize: '21px' }}>
                    {rd.title}
                  </h3>
                </div>

                <span style={{
                  fontSize: '11px',
                  fontFamily: 'var(--font-mono)',
                  color: 'var(--ac)',
                  border: '1px solid rgba(37, 99, 235, 0.35)',
                  padding: '2px 8px',
                  borderRadius: '999px',
                  textTransform: 'uppercase'
                }}>
                  Evaluated Trade-off
                </span>
              </div>

              {/* The Decision */}
              <div style={{ background: 'rgba(37, 99, 235, 0.05)', borderLeft: '2px solid var(--ac)', padding: '12px 16px', borderRadius: '4px', marginBottom: '16px' }}>
                <div style={{ fontSize: '11px', color: 'var(--ac)', textTransform: 'uppercase', fontWeight: 600, letterSpacing: '0.08em', marginBottom: '4px' }}>
                  Architecture Choice:
                </div>
                <div style={{ fontSize: '15px', color: 'var(--fg)', fontWeight: 600, lineHeight: 1.5 }}>
                  {rd.decision}
                </div>
              </div>

              {/* Context & Trade-Off */}
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px', marginBottom: '16px' }} className="research-two-col">
                <div>
                  <div style={{ fontSize: '11px', color: 'var(--dim)', textTransform: 'uppercase', fontWeight: 600, marginBottom: '4px' }}>
                    Technical Context:
                  </div>
                  <p style={{ fontSize: '14px', color: 'var(--mut)', lineHeight: 1.55 }}>
                    {rd.context}
                  </p>
                </div>

                <div>
                  <div style={{ fontSize: '11px', color: 'var(--dim)', textTransform: 'uppercase', fontWeight: 600, marginBottom: '4px' }}>
                    Evaluated Trade-Off:
                  </div>
                  <p style={{ fontSize: '14px', color: 'var(--mut)', lineHeight: 1.55 }}>
                    {rd.tradeOff}
                  </p>
                </div>
              </div>

              {/* Citation Footer */}
              {rd.citation && (
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', paddingTop: '12px', borderTop: '1px solid var(--hair)', fontSize: '12.5px', color: 'var(--dim)' }}>
                  <Quote size={13} color="var(--ac)" />
                  <span>{rd.citation}</span>
                </div>
              )}

            </div>
          ))}
        </div>

      </div>

      <style>{`
        @media (max-width: 720px) {
          .research-two-col {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </section>
  );
};
