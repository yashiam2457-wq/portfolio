import React, { useState, useEffect } from 'react';
import { Menu, X, ArrowUpRight, FileText, Eye } from 'lucide-react';
import { personalProfile } from '../data/profile';

interface NavbarProps {
  onOpenResume?: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenResume }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState<boolean>(false);
  const [scrolled, setScrolled] = useState<boolean>(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { label: "Experience", href: "#experience" },
    { label: "Projects", href: "#projects" },
    { label: "Milestones", href: "#milestones" },
    { label: "Capabilities", href: "#skills" },
    { label: "Research", href: "#research" },
    { label: "Contact", href: "#contact" }
  ];

  return (
    <header 
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100%',
        zIndex: 100,
        background: scrolled ? 'rgba(10, 10, 10, 0.88)' : 'rgba(10, 10, 10, 0.65)',
        backdropFilter: 'blur(14px)',
        WebkitBackdropFilter: 'blur(14px)',
        borderBottom: '1px solid var(--hair)',
        transition: 'all 0.25s var(--ease)'
      }}
    >
      <div className="container-editorial" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', height: '68px' }}>
        
        {/* Brand Mark */}
        <a 
          href="#" 
          style={{ 
            fontFamily: 'var(--font-display)', 
            fontWeight: 700, 
            fontSize: '22px', 
            letterSpacing: '-0.02em', 
            color: 'var(--fg)', 
            textDecoration: 'none',
            display: 'flex',
            alignItems: 'center',
            gap: '8px'
          }}
        >
          <span>Yash Gupta</span>
          <span style={{ width: '6px', height: '6px', borderRadius: '50%', background: 'var(--ac)' }}></span>
        </a>

        {/* Desktop Nav Links */}
        <nav style={{ display: 'flex', alignItems: 'center', gap: '28px' }} className="desktop-nav">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              style={{
                fontSize: '13px',
                fontWeight: 500,
                letterSpacing: '0.12em',
                textTransform: 'uppercase',
                color: 'var(--mut)',
                textDecoration: 'none',
                transition: 'color 0.18s'
              }}
              onMouseEnter={(e) => (e.currentTarget.style.color = 'var(--ac)')}
              onMouseLeave={(e) => (e.currentTarget.style.color = 'var(--mut)')}
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Right CTA */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <button
            type="button"
            onClick={onOpenResume}
            className="pill-dim"
            style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', cursor: 'pointer' }}
            title="Preview & Download Resume"
          >
            <FileText size={14} color="var(--ac)" />
            <span>Resume</span>
          </button>

          <a
            href={personalProfile.links.github}
            target="_blank"
            rel="noopener noreferrer"
            className="pill-ac"
            style={{ display: 'inline-flex' }}
          >
            <span>GitHub</span>
            <ArrowUpRight size={14} />
          </a>

          {/* Mobile Hamburger Toggle */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="mobile-toggle"
            aria-label="Toggle navigation menu"
            style={{
              background: 'transparent',
              border: 'none',
              color: 'var(--fg)',
              cursor: 'pointer',
              display: 'none',
              padding: '6px'
            }}
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div 
          style={{
            background: 'var(--ink)',
            borderBottom: '1px solid var(--hair)',
            padding: '1.5rem',
            display: 'flex',
            flexDirection: 'column',
            gap: '1.25rem'
          }}
        >
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              onClick={() => setMobileMenuOpen(false)}
              style={{
                fontFamily: 'var(--font-display)',
                fontSize: '18px',
                fontWeight: 600,
                color: 'var(--fg)',
                textDecoration: 'none'
              }}
            >
              {link.label}
            </a>
          ))}
          <button
            type="button"
            onClick={() => {
              setMobileMenuOpen(false);
              onOpenResume?.();
            }}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '8px',
              background: 'none',
              border: 'none',
              fontFamily: 'var(--font-display)',
              fontSize: '18px',
              fontWeight: 600,
              color: 'var(--ac)',
              cursor: 'pointer',
              padding: 0,
              textAlign: 'left'
            }}
          >
            <Eye size={18} />
            <span>Preview &amp; Download Resume</span>
          </button>
        </div>
      )}

      <style>{`
        @media (max-width: 840px) {
          .desktop-nav {
            display: none !important;
          }
          .mobile-toggle {
            display: block !important;
          }
        }
      `}</style>
    </header>
  );
};
