import React, { useState } from 'react';
import { GitBranch, ArrowUpRight, Sliders } from 'lucide-react';
import { projectsData } from '../data/projects';

interface FeaturedProjectsProps {
  onSelectProject?: (id: string) => void;
}

export const FeaturedProjects: React.FC<FeaturedProjectsProps> = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');

  const categories = ['All', 'Operating Systems', 'AI / Knowledge Graphs', 'Cloud Platforms', 'Quantitative Finance', 'Computer Vision'];

  const filteredProjects = selectedCategory === 'All' 
    ? projectsData 
    : projectsData.filter(p => p.category === selectedCategory);

  return (
    <section id="projects" className="sec-editorial">
      <div className="container-editorial">
        
        {/* Section Header */}
        <div className="kick">
          <i></i>
          <span>The Lab / Engineering Builds</span>
        </div>
        
        <h2 className="h-editorial-md">
          Production Systems &amp; Low-Level Software
        </h2>

        <p className="sub-editorial">
          Independent systems built from the ground up: bare-metal multitasking operating system kernels, client-side zero-knowledge cryptography, offline knowledge graphs, and quantitative ML models. Every build includes verified runtime telemetry or live public access.
        </p>

        {/* Category Pills */}
        <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', marginTop: '28px', marginBottom: '10px' }}>
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={selectedCategory === cat ? 'pill-ac' : 'pill-dim'}
              style={{ minHeight: '36px', fontSize: '12px', padding: '0 16px' }}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* The Lab Rows */}
        <div className="lab-rows">
          {filteredProjects.map((project) => {
            return (
              <article key={project.id} className="lab-item">
                
                {/* Left / Narrative Body */}
                <div className="lab-body">
                  <div className="lab-top">
                    <span className="lab-status">
                      <span className="ls-dot"></span>
                      <span>{project.status}</span>
                    </span>
                    <span className="lab-kind">{project.category}</span>
                    <span style={{ color: 'var(--dim)', fontSize: '11.5px' }}>· {project.period}</span>
                  </div>

                  <h3 className="lab-name">
                    {project.title}
                  </h3>

                  <p className="lab-what">
                    {project.headlineSummary}
                  </p>

                  <div className="lab-proves">
                    <b>Core Architecture: </b>
                    <span>{project.tagline}</span>
                  </div>

                  {/* Actions & Links */}
                  <div style={{ display: 'flex', alignItems: 'center', gap: '14px', flexWrap: 'wrap', marginTop: '22px' }}>
                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="pill-ac"
                        style={{ minHeight: '36px', fontSize: '12px' }}
                      >
                        <span>{project.liveUrl.includes('pradite') ? 'Visit Pradite' : project.liveUrl.includes('nerdlume') ? 'Visit NerdLume' : 'Live Platform'}</span>
                        <ArrowUpRight size={13} />
                      </a>
                    )}

                    {project.githubUrl && (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="pill-ac"
                        style={{ minHeight: '36px', fontSize: '12px' }}
                      >
                        <GitBranch size={13} />
                        <span>GitHub Repository</span>
                        <ArrowUpRight size={13} />
                      </a>
                    )}

                    {!project.githubUrl && !project.liveUrl && (
                      <span
                        className="pill-dim"
                        style={{ minHeight: '36px', fontSize: '11.5px', cursor: 'default' }}
                      >
                        <span>Bare-Metal Monorepo (Local Hardware)</span>
                      </span>
                    )}
                  </div>
                </div>

                {/* Right / Architecture & System Specifications Panel */}
                <div className="lab-stage">
                  <div className="spec-head">
                    <div className="spec-head-left">
                      <Sliders size={13} className="spec-icon" />
                      <span className="spec-title">Architecture &amp; Specifications</span>
                    </div>
                    <span className="spec-badge">{project.codename.replace(/_/g, ' ')}</span>
                  </div>

                  <div className="spec-body">
                    {/* Key Metrics / Specs 2x2 Grid */}
                    <div className="spec-grid">
                      {project.metrics.map((m, mIdx) => (
                        <div key={mIdx} className="spec-card">
                          <span className="spec-label">{m.label}</span>
                          <span className="spec-val">{m.value}</span>
                          <span className="spec-sub">{m.detail}</span>
                        </div>
                      ))}
                    </div>

                    {/* Architectural Highlights */}
                    {project.subsystems && project.subsystems.length > 0 && (
                      <div className="spec-subsystems">
                        <div className="spec-section-label">Architecture Highlights</div>
                        <div className="spec-subs-list">
                          {project.subsystems.slice(0, 3).map((sub, sIdx) => (
                            <div key={sIdx} className="spec-sub-row">
                              <span className="spec-dot"></span>
                              <div className="spec-sub-info">
                                <strong className="spec-sub-title">{sub.name}</strong>
                                <span className="spec-sub-desc">{sub.responsibility}</span>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Footer: Tech Stack */}
                  <div className="spec-foot">
                    <span className="spec-foot-tag">Stack</span>
                    <div className="spec-tags-wrap">
                      {project.techStack.map((tech) => (
                        <span key={tech} className="spec-tag-item">{tech}</span>
                      ))}
                    </div>
                  </div>
                </div>

              </article>
            );
          })}
        </div>

      </div>
    </section>
  );
};
