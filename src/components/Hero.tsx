import React from 'react';
import { ArrowDown, ArrowUpRight, Eye } from 'lucide-react';

interface HeroProps {
  onSelectProject?: (projectId: string) => void;
  onOpenResume?: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onOpenResume }) => {
  return (
    <section 
      style={{ 
        paddingTop: 'clamp(110px, 15vh, 160px)', 
        paddingBottom: 'clamp(50px, 8vh, 90px)',
        borderBottom: '1px solid var(--hair)',
        position: 'relative'
      }}
    >
      <div className="container-editorial">
        
        {/* Kicker */}
        <div className="kick">
          <i></i>
          <span>Systems &amp; Machine Learning Engineer</span>
        </div>

        {/* Editorial Headline */}
        <h1 className="h-editorial-lg" style={{ maxWidth: '20ch', marginBottom: '22px' }}>
          Building bare-metal kernels, zero-knowledge security, and offline AI.
        </h1>

        {/* Concise, Human Engineering Description */}
        <p className="sub-editorial" style={{ maxWidth: '58ch', fontSize: '18px', color: 'var(--mut)' }}>
          Undergraduate engineer at Kanpur Institute of Technology (AKTU) specializing in low-level operating systems and machine learning. Co-founder and security architect at Pradite (privacy-first verification for AI agent code). I build 16-bit real-mode bare-metal kernels, client-side WebAssembly cryptography, and offline knowledge graph retrieval engines that execute without external cloud APIs.
        </p>

        {/* Primary Action Pills */}
        <div style={{ display: 'flex', gap: '14px', flexWrap: 'wrap', marginTop: '34px' }}>
          <a href="#projects" className="pill-ac">
            <span>Explore The Work</span>
            <ArrowDown size={14} />
          </a>

          <button 
            type="button"
            onClick={onOpenResume}
            className="pill-dim"
            style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', borderColor: 'rgba(37, 99, 235, 0.4)', cursor: 'pointer' }}
          >
            <Eye size={14} color="var(--ac)" />
            <span>Resume</span>
          </button>

          <a 
            href="https://nerdlume.com" 
            target="_blank" 
            rel="noopener noreferrer" 
            className="pill-dim"
          >
            <span>Visit NerdLume</span>
            <ArrowUpRight size={14} />
          </a>

          <a 
            href="https://pradite.com" 
            target="_blank" 
            rel="noopener noreferrer" 
            className="pill-dim"
          >
            <span>Visit Pradite</span>
            <ArrowUpRight size={14} />
          </a>

          <a href="#contact" className="pill-dim">
            <span>Get in Touch</span>
          </a>
        </div>

        {/* Impact Proof Numbers Row (Jeff Brokaw signature tabular figures) */}
        <div className="proof-row">
          <div className="proof-item">
            <span className="proof-val">310ms</span>
            <span>Bare-Metal Boot</span>
          </div>

          <div className="proof-item">
            <span className="proof-val">Zero</span>
            <span>Cloud API Tokens</span>
          </div>

          <div className="proof-item">
            <span className="proof-val">64MB</span>
            <span>Argon2id WASM KDF</span>
          </div>

          <div className="proof-item">
            <span className="proof-val">92%+</span>
            <span>Alphabet Sign Accuracy</span>
          </div>
        </div>

      </div>
    </section>
  );
};
