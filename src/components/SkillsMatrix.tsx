import React, { useState } from 'react';
import { skillsData } from '../data/skills';

export const SkillsMatrix: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<string>(skillsData[0].category);

  return (
    <section id="skills" className="sec-editorial">
      <div className="container-editorial">
        
        {/* Section Header */}
        <div className="kick">
          <i></i>
          <span>Core Capabilities · Technical Stack</span>
        </div>

        <h2 className="h-editorial-md">
          Engineering Capabilities &amp; Architecture Depth
        </h2>

        <p className="sub-editorial">
          Hands-on technical capabilities verified through real codebases: zero arbitrary percentage bars or vague buzzwords.
        </p>

        {/* Category Navigation Pills */}
        <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', marginTop: '28px', marginBottom: '32px' }}>
          {skillsData.map((cat) => (
            <button
              key={cat.category}
              onClick={() => setActiveCategory(cat.category)}
              className={activeCategory === cat.category ? 'pill-ac' : 'pill-dim'}
              style={{ minHeight: '34px', fontSize: '12px', padding: '0 14px' }}
            >
              {cat.category}
            </button>
          ))}
        </div>

        {/* Active Category Skills */}
        {skillsData.filter((c) => c.category === activeCategory).map((currentCat) => (
          <div key={currentCat.category}>
            <p style={{ marginBottom: '24px', fontSize: '15px', color: 'var(--mut)' }}>
              {currentCat.description}
            </p>

            <div className="duo-grid" style={{ marginTop: '0' }}>
              {currentCat.skills.map((skill) => (
                <div key={skill.name} className="duo-card" style={{ padding: '22px 24px' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '8px', gap: '10px' }}>
                    <h3 className="h-editorial-sm" style={{ fontSize: '18px' }}>
                      {skill.name}
                    </h3>
                    <span style={{
                      fontSize: '11px',
                      color: 'var(--ac)',
                      border: '1px solid rgba(37, 99, 235, 0.3)',
                      padding: '2px 8px',
                      borderRadius: '999px',
                      whiteSpace: 'nowrap'
                    }}>
                      {skill.depth}
                    </span>
                  </div>

                  <p style={{ fontSize: '14.5px', color: 'var(--mut)', lineHeight: 1.55, marginBottom: '12px' }}>
                    {skill.highlights}
                  </p>

                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px', paddingTop: '10px', borderTop: '1px solid var(--hair)' }}>
                    <span style={{ fontSize: '11px', color: 'var(--dim)', marginRight: '4px' }}>Verified in:</span>
                    {skill.verifiedIn.map((p) => (
                      <span
                        key={p}
                        style={{
                          fontSize: '11px',
                          fontFamily: 'var(--font-mono)',
                          color: 'var(--fg)',
                          background: 'rgba(244, 241, 234, 0.03)',
                          padding: '1px 6px',
                          borderRadius: '3px'
                        }}
                      >
                        {p}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}

      </div>
    </section>
  );
};
