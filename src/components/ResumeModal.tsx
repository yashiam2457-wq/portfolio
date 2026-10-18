import React, { useEffect, useState } from 'react';
import { X, FileDown, ExternalLink, FileText, Check } from 'lucide-react';
import { personalProfile } from '../data/profile';

interface ResumeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ResumeModal: React.FC<ResumeModalProps> = ({ isOpen, onClose }) => {
  const [copied, setCopied] = useState<boolean>(false);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };

    if (isOpen) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    }

    return () => {
      document.body.style.overflow = 'unset';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleCopyLink = () => {
    const fullUrl = window.location.origin + personalProfile.links.resume;
    navigator.clipboard.writeText(fullUrl);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div 
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        zIndex: 300,
        background: 'rgba(8, 9, 12, 0.88)',
        backdropFilter: 'blur(12px)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: 'clamp(12px, 2.5vw, 28px)'
      }}
      onClick={onClose}
    >
      <div 
        style={{
          width: '100%',
          maxWidth: '1050px',
          height: '92vh',
          maxHeight: '950px',
          display: 'flex',
          flexDirection: 'column',
          background: '#0d0e12',
          border: '1px solid rgba(37, 99, 235, 0.35)',
          borderRadius: '16px',
          boxShadow: '0 25px 70px rgba(0, 0, 0, 0.85), 0 0 50px rgba(37, 99, 235, 0.15)',
          overflow: 'hidden',
          position: 'relative'
        }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Top Header Bar */}
        <div 
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            padding: '16px 22px',
            borderBottom: '1px solid var(--hair)',
            background: 'rgba(13, 14, 18, 0.95)',
            flexWrap: 'wrap',
            gap: '12px',
            zIndex: 10
          }}
        >
          {/* Title & Metadata */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <div 
              style={{
                width: '38px',
                height: '38px',
                borderRadius: '8px',
                background: 'rgba(37, 99, 235, 0.12)',
                border: '1px solid rgba(37, 99, 235, 0.3)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                flexShrink: 0
              }}
            >
              <FileText size={18} color="var(--ac)" />
            </div>
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '17px', fontWeight: 700, color: 'var(--fg)', margin: 0 }}>
                  Yash Gupta — Curriculum Vitae
                </h3>
                <span 
                  style={{
                    fontSize: '11px',
                    padding: '2px 8px',
                    borderRadius: '12px',
                    background: 'rgba(37, 99, 235, 0.15)',
                    color: 'var(--ac)',
                    border: '1px solid rgba(37, 99, 235, 0.3)',
                    fontWeight: 600
                  }}
                >
                  PDF
                </span>
              </div>
              <div style={{ fontSize: '12.5px', color: 'var(--dim)', marginTop: '2px' }}>
                Systems &amp; AI Architect · Verified Academic &amp; Engineering Credentials
              </div>
            </div>
          </div>

          {/* Action Buttons: Download, Open, Close */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px', flexWrap: 'wrap' }}>
            
            {/* Primary Action: Download Resume */}
            <a
              href={personalProfile.links.resume}
              download="Yash_Gupta_Resume.pdf"
              className="pill-ac"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '7px',
                padding: '8px 16px',
                fontSize: '13px',
                fontWeight: 600,
                textDecoration: 'none'
              }}
              title="Download PDF to your computer"
            >
              <FileDown size={15} />
              <span>Download PDF</span>
            </a>

            {/* Open in New Tab */}
            <a
              href={personalProfile.links.resume}
              target="_blank"
              rel="noopener noreferrer"
              className="pill-dim"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '6px',
                padding: '8px 14px',
                fontSize: '12.5px',
                textDecoration: 'none'
              }}
              title="Open full PDF in separate browser tab"
            >
              <ExternalLink size={14} />
              <span className="hide-on-mobile">Open in Tab</span>
            </a>

            {/* Close Button */}
            <button
              onClick={onClose}
              aria-label="Close Preview"
              style={{
                background: 'rgba(255, 255, 255, 0.04)',
                border: '1px solid var(--hair)',
                borderRadius: '8px',
                color: 'var(--fg)',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                width: '36px',
                height: '36px',
                transition: 'all 0.18s'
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
              <X size={18} />
            </button>
          </div>
        </div>

        {/* Modal PDF Viewer Body */}
        <div style={{ flex: 1, position: 'relative', background: '#14151a' }}>
          <iframe
            src={`${personalProfile.links.resume}#view=FitH`}
            title="Yash Gupta Resume Preview"
            width="100%"
            height="100%"
            style={{
              border: 'none',
              width: '100%',
              height: '100%',
              display: 'block'
            }}
          />

          {/* Fallback Overlay note visible if iframe cannot render on specific mobile browser */}
          <noscript>
            <div style={{ padding: '30px', textAlign: 'center', color: 'var(--fg)' }}>
              <p>Your browser does not support embedded PDF preview.</p>
              <a href={personalProfile.links.resume} download="Yash_Gupta_Resume.pdf" className="pill-ac">
                Download Resume PDF
              </a>
            </div>
          </noscript>
        </div>

        {/* Modal Footer Bar */}
        <div 
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            padding: '10px 22px',
            borderTop: '1px solid var(--hair)',
            background: 'rgba(13, 14, 18, 0.98)',
            fontSize: '12px',
            color: 'var(--dim)',
            flexWrap: 'wrap',
            gap: '8px'
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <span style={{ width: '6px', height: '6px', borderRadius: '50%', background: '#10b981' }}></span>
            <span>Document verified: Yash_Gupta_Resume.pdf (A4 Formatted)</span>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
            <button
              onClick={handleCopyLink}
              style={{
                background: 'transparent',
                border: 'none',
                color: copied ? '#10b981' : 'var(--mut)',
                cursor: 'pointer',
                fontSize: '12px',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '4px',
                padding: 0
              }}
            >
              {copied ? <Check size={12} /> : null}
              <span>{copied ? 'Link Copied!' : 'Copy Direct Link'}</span>
            </button>

            <span>Press Esc to close</span>
          </div>
        </div>
      </div>
    </div>
  );
};
