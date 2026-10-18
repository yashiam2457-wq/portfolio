import React from 'react';
import { Cpu, Network, Shield, Eye, BookOpen, Award } from 'lucide-react';
import { personalProfile } from '../data/profile';

export const EngineeringProfile: React.FC = () => {
  return (
    <section id="profile" className="sec-editorial">
      <div className="container-editorial">
        
        {/* Section Header */}
        <div className="kick">
          <i></i>
          <span>Foundations &amp; Core Disciplines</span>
        </div>

        <h2 className="h-editorial-md">
          Technical Focus &amp; Academic Credentials
        </h2>

        <p className="sub-editorial">
          Specialized in computer systems software, client-side cryptographic protocols, and machine learning. Bridging bare-metal assembly kernels, zero-knowledge WebAssembly authentication, and offline semantic retrieval.
        </p>

        {/* 4 Core Focus Areas (Dual Column Grid) */}
        <div className="duo-grid" style={{ marginBottom: '44px' }}>
          {personalProfile.domains.map((dom) => {
            const IconComponent = dom.id === 'kernel-os' ? Cpu : dom.id === 'local-llm' ? Network : dom.id === 'systems-security' ? Shield : Eye;
            return (
              <div key={dom.id} className="duo-card">
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '14px' }}>
                  <div style={{
                    width: '36px',
                    height: '36px',
                    borderRadius: '8px',
                    background: 'rgba(37, 99, 235, 0.08)',
                    border: '1px solid rgba(37, 99, 235, 0.3)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center'
                  }}>
                    <IconComponent size={18} color="var(--ac)" />
                  </div>
                  <h3 className="h-editorial-sm" style={{ fontSize: '19px' }}>
                    {dom.name}
                  </h3>
                </div>

                <p style={{ fontSize: '15px', color: 'var(--mut)', lineHeight: 1.6 }}>
                  {dom.description}
                </p>
              </div>
            );
          })}
        </div>

        {/* Education & Academic Credentials */}
        <div className="duo-grid">
          {/* Degree */}
          <div className="duo-card">
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '14px' }}>
              <BookOpen size={18} color="var(--ac)" />
              <h3 className="h-editorial-sm" style={{ fontSize: '19px' }}>
                Academic Degree
              </h3>
            </div>

            <div style={{ fontWeight: 700, color: 'var(--fg)', fontSize: '17px', marginBottom: '4px' }}>
              {personalProfile.education.degree}
            </div>
            <div style={{ fontSize: '14px', color: 'var(--ac)', marginBottom: '8px' }}>
              {personalProfile.education.institution} · {personalProfile.education.period}
            </div>
            <p style={{ fontSize: '14.5px', color: 'var(--mut)', lineHeight: 1.55 }}>
              Specialization in {personalProfile.education.specialization}. Rigorous coursework across Operating Systems, Advanced Algorithms, Network Architectures, and Machine Learning Systems.
            </p>
          </div>

          {/* Academic Honors */}
          <div className="duo-card">
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '14px' }}>
              <Award size={18} color="var(--ac)" />
              <h3 className="h-editorial-sm" style={{ fontSize: '19px' }}>
                Verified Honors &amp; Leadership
              </h3>
            </div>

            <ul style={{ listStyle: 'none', padding: 0, display: 'flex', flexDirection: 'column', gap: '12px' }}>
              {personalProfile.achievements.map((ach, idx) => (
                <li key={idx} style={{ display: 'flex', gap: '10px', alignItems: 'flex-start', fontSize: '14.5px', color: 'var(--mut)', lineHeight: 1.5 }}>
                  <span style={{ width: '6px', height: '6px', borderRadius: '50%', background: 'var(--ac)', marginTop: '8px', flexShrink: 0 }}></span>
                  <div>
                    <strong style={{ color: 'var(--fg)' }}>{ach.title}: </strong>
                    <span>{ach.description}</span>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>

      </div>
    </section>
  );
};
