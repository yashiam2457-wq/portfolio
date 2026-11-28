import React from 'react';
import { ArrowUpRight, Calendar, MapPin } from 'lucide-react';
import { personalProfile } from '../data/profile';

export const TechnicalExperienceSection: React.FC = () => {
  return (
    <section id="experience" className="sec-editorial">
      <div className="container-editorial">
        
        {/* Section Header */}
        <div className="kick">
          <i></i>
          <span>Track Record / Professional Experience</span>
        </div>

        <h2 className="h-editorial-md">
          Engineering Roles &amp; Research Appointments
        </h2>

        <p className="sub-editorial">
          Systems architecture, zero-knowledge security engineering, and large-scale geospatial pipelines delivered across industry and research environments.
        </p>

        {/* Experience Cards */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '24px', marginTop: '40px' }}>
          {personalProfile.technicalExperience.map((exp) => {
            const isPradite = exp.company === 'Pradite';
            const isNerdLume = exp.company === 'NerdLume';
            return (
              <div 
                key={exp.company}
                className="duo-card"
                style={{
                  padding: 'clamp(24px, 3.5vw, 36px)',
                  background: 'rgba(244, 241, 234, 0.012)'
                }}
              >
                {/* Header */}
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '14px', marginBottom: '18px' }}>
                  <div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '6px' }}>
                      <span style={{ fontSize: '12px', color: 'var(--ac)', fontWeight: 600, letterSpacing: '0.08em', textTransform: 'uppercase' }}>
                        {isNerdLume ? 'Founder & Lead Cloud Architect' : isPradite ? 'Co-Founder & Lead Security Architect' : 'Geospatial Research Engineer'}
                      </span>
                      {isNerdLume && (
                        <a
                          href="https://nerdlume.com"
                          target="_blank"
                          rel="noopener noreferrer"
                          className="pill-ac"
                          style={{ minHeight: '28px', padding: '0 10px', fontSize: '11px' }}
                        >
                          <span>nerdlume.com</span>
                          <ArrowUpRight size={11} />
                        </a>
                      )}
                      {isPradite && (
                        <a
                          href="https://pradite.com"
                          target="_blank"
                          rel="noopener noreferrer"
                          className="pill-ac"
                          style={{ minHeight: '28px', padding: '0 10px', fontSize: '11px' }}
                        >
                          <span>pradite.com</span>
                          <ArrowUpRight size={11} />
                        </a>
                      )}
                    </div>

                    <h3 className="h-editorial-sm" style={{ fontSize: '24px', color: 'var(--fg)' }}>
                      {exp.role} · <span style={{ color: 'var(--mut)' }}>{exp.company}</span>
                    </h3>
                  </div>

                  <div style={{ display: 'flex', alignItems: 'center', gap: '16px', fontSize: '13px', color: 'var(--dim)', fontFamily: 'var(--font-mono)' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                      <Calendar size={14} color="var(--ac)" />
                      <span>{exp.period}</span>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                      <MapPin size={14} color="var(--ac)" />
                      <span>{exp.location}</span>
                    </div>
                  </div>
                </div>

                {/* Highlights */}
                <ul style={{ listStyle: 'none', padding: 0, display: 'flex', flexDirection: 'column', gap: '10px', marginBottom: '22px' }}>
                  {exp.highlights.map((h, hIdx) => (
                    <li key={hIdx} style={{ display: 'flex', gap: '12px', alignItems: 'flex-start', fontSize: '15px', color: 'var(--mut)', lineHeight: 1.6 }}>
                      <span style={{ width: '6px', height: '6px', borderRadius: '50%', background: 'var(--ac)', marginTop: '9px', flexShrink: 0 }}></span>
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>

                {/* Technologies */}
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', paddingTop: '16px', borderTop: '1px solid var(--hair)' }}>
                  {exp.technologies.map((tech) => (
                    <span 
                      key={tech}
                      style={{
                        fontSize: '12px',
                        padding: '4px 12px',
                        background: 'rgba(37, 99, 235, 0.05)',
                        border: '1px solid rgba(37, 99, 235, 0.2)',
                        color: 'var(--mut)',
                        borderRadius: '999px',
                        fontFamily: 'var(--font-mono)'
                      }}
                    >
                      {tech}
                    </span>
                  ))}
                </div>

              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
