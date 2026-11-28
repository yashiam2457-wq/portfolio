import React from 'react';
import { ArrowUp } from 'lucide-react';
import { personalProfile } from '../data/profile';

interface FooterProps {
  onOpenResume?: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onOpenResume }) => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer style={{
      background: 'var(--ink)',
      borderTop: '1px solid var(--hair)',
      padding: ' clamp(40px, 6vh, 60px) 0 36px 0',
      position: 'relative'
    }}>
      <div className="container-editorial">
        
        {/* Main Footer Row */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '20px', marginBottom: '28px' }}>
          <div>
            <div style={{ fontFamily: 'var(--font-display)', fontSize: '20px', fontWeight: 700, color: 'var(--fg)', marginBottom: '4px' }}>
              Yash Gupta · Systems &amp; AI Architect
            </div>
            <div style={{ fontSize: '13px', color: 'var(--dim)' }}>
              Kanpur, India · B.Tech CSE (AIML), Kanpur Institute of Technology
            </div>
          </div>

          <button
            onClick={scrollToTop}
            className="pill-dim"
            style={{ minHeight: '36px', fontSize: '12px' }}
          >
            <span>Back to Top</span>
            <ArrowUp size={13} />
          </button>
        </div>

        {/* Divider */}
        <div style={{ height: '1px', background: 'var(--hair)', marginBottom: '20px' }}></div>

        {/* Bottom Credits */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '14px', fontSize: '12.5px', color: 'var(--dim)' }}>
          <div>
            © {new Date().getFullYear()} Yash Gupta.
          </div>

          <div style={{ display: 'flex', gap: '18px', alignItems: 'center' }}>
            <button 
              type="button"
              onClick={onOpenResume}
              style={{ background: 'none', border: 'none', padding: 0, color: 'var(--mut)', cursor: 'pointer', fontSize: '12.5px', fontFamily: 'inherit' }}
              onMouseEnter={(e) => (e.currentTarget.style.color = 'var(--ac)')}
              onMouseLeave={(e) => (e.currentTarget.style.color = 'var(--mut)')}
            >
              Resume
            </button>
            <a 
              href={personalProfile.links.gmail} 
              target="_blank" 
              rel="noopener noreferrer" 
              style={{ color: 'var(--mut)', textDecoration: 'none' }}
              onMouseEnter={(e) => (e.currentTarget.style.color = 'var(--ac)')}
              onMouseLeave={(e) => (e.currentTarget.style.color = 'var(--mut)')}
            >
              Email
            </a>
            <a 
              href={personalProfile.links.github} 
              target="_blank" 
              rel="noopener noreferrer" 
              style={{ color: 'var(--mut)', textDecoration: 'none' }}
              onMouseEnter={(e) => (e.currentTarget.style.color = 'var(--ac)')}
              onMouseLeave={(e) => (e.currentTarget.style.color = 'var(--mut)')}
            >
              GitHub
            </a>
            <a 
              href={personalProfile.links.linkedin} 
              target="_blank" 
              rel="noopener noreferrer" 
              style={{ color: 'var(--mut)', textDecoration: 'none' }}
              onMouseEnter={(e) => (e.currentTarget.style.color = 'var(--ac)')}
              onMouseLeave={(e) => (e.currentTarget.style.color = 'var(--mut)')}
            >
              LinkedIn
            </a>
            <a 
              href="https://nerdlume.com" 
              target="_blank" 
              rel="noopener noreferrer" 
              style={{ color: 'var(--mut)', textDecoration: 'none' }}
              onMouseEnter={(e) => (e.currentTarget.style.color = 'var(--ac)')}
              onMouseLeave={(e) => (e.currentTarget.style.color = 'var(--mut)')}
            >
              NerdLume
            </a>
            <a 
              href="https://pradite.com" 
              target="_blank" 
              rel="noopener noreferrer" 
              style={{ color: 'var(--mut)', textDecoration: 'none' }}
              onMouseEnter={(e) => (e.currentTarget.style.color = 'var(--ac)')}
              onMouseLeave={(e) => (e.currentTarget.style.color = 'var(--mut)')}
            >
              Pradite
            </a>
          </div>
        </div>

      </div>
    </footer>
  );
};
