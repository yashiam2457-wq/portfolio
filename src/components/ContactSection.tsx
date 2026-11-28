import React, { useState } from 'react';
import { Mail, MapPin, ArrowUpRight, Send, Check, Copy, FileDown, ExternalLink, Eye } from 'lucide-react';
import { personalProfile } from '../data/profile';

interface ContactSectionProps {
  onOpenResume?: () => void;
}

export const ContactSection: React.FC<ContactSectionProps> = ({ onOpenResume }) => {
  const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' });
  const [sent, setSent] = useState<boolean>(false);
  const [copied, setCopied] = useState<boolean>(false);

  const getGmailUrl = (customSubject?: string, customBody?: string) => {
    const subject = encodeURIComponent(customSubject || 'Engineering Inquiry - Yash Gupta Portfolio');
    const body = encodeURIComponent(customBody || `Hi Yash,\n\nI came across your portfolio and wanted to get in touch.`);
    return `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(personalProfile.email)}&su=${subject}&body=${body}`;
  };

  const copyEmailToClipboard = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    navigator.clipboard.writeText(personalProfile.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSent(true);

    const subjectText = formData.subject.trim() || 'Engineering Inquiry - Yash Gupta Portfolio';
    const bodyText = `Hi Yash,\n\n${formData.message}\n\n---\nSender: ${formData.name}\nEmail: ${formData.email}`;

    const gmailUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(personalProfile.email)}&su=${encodeURIComponent(subjectText)}&body=${encodeURIComponent(bodyText)}`;
    
    // Open Gmail compose in a new tab without opening desktop app
    window.open(gmailUrl, '_blank', 'noopener,noreferrer');
    setTimeout(() => setSent(false), 5000);
  };

  return (
    <section id="contact" className="sec-editorial">
      <div className="container-editorial">
        
        {/* Section Header */}
        <div className="kick">
          <i></i>
          <span>Get in Touch</span>
        </div>

        <h2 className="h-editorial-md">
          Start a Conversation
        </h2>

        <p className="sub-editorial">
          Available for systems engineering, operating systems, and applied machine learning roles. Direct channels below.
        </p>

        {/* Contact Dual Grid */}
        <div className="duo-grid" style={{ marginTop: '36px' }}>
          
          {/* Left: Contact Info */}
          <div className="duo-card" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
            <div>
              <h3 className="h-editorial-sm" style={{ marginBottom: '18px' }}>
                Direct Channels
              </h3>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', marginBottom: '28px' }}>
                {/* Email Item with Direct Gmail Link & Copy Button */}
                <div 
                  style={{ 
                    display: 'flex', 
                    alignItems: 'center', 
                    justifyContent: 'space-between',
                    gap: '12px', 
                    padding: '10px 12px',
                    borderRadius: '8px',
                    background: 'rgba(255, 255, 255, 0.02)',
                    border: '1px solid var(--hair)'
                  }}
                >
                  <a 
                    href={getGmailUrl()}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{ display: 'flex', alignItems: 'center', gap: '12px', color: 'var(--fg)', textDecoration: 'none', flex: 1 }}
                    title="Compose email to Yash in Gmail"
                  >
                    <div style={{ width: '36px', height: '36px', borderRadius: '8px', background: 'rgba(37, 99, 235, 0.08)', border: '1px solid rgba(37, 99, 235, 0.25)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                      <Mail size={16} color="var(--ac)" />
                    </div>
                    <div>
                      <div style={{ fontSize: '11px', color: 'var(--dim)', textTransform: 'uppercase', display: 'flex', alignItems: 'center', gap: '4px' }}>
                        <span>Email (Gmail Web)</span>
                        <ExternalLink size={10} color="var(--ac)" />
                      </div>
                      <div style={{ fontSize: '14.5px', fontWeight: 600, wordBreak: 'break-all' }}>{personalProfile.email}</div>
                    </div>
                  </a>

                  <button
                    type="button"
                    onClick={copyEmailToClipboard}
                    className="pill-dim"
                    style={{ 
                      minHeight: '30px', 
                      padding: '4px 10px', 
                      fontSize: '11px', 
                      display: 'flex', 
                      alignItems: 'center', 
                      gap: '5px',
                      cursor: 'pointer'
                    }}
                    title="Copy email address"
                  >
                    {copied ? (
                      <>
                        <Check size={12} color="#10b981" />
                        <span style={{ color: '#10b981' }}>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy size={12} />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                </div>

                {/* Location Item */}
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px', padding: '6px 12px' }}>
                  <div style={{ width: '36px', height: '36px', borderRadius: '8px', background: 'rgba(37, 99, 235, 0.08)', border: '1px solid rgba(37, 99, 235, 0.25)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <MapPin size={16} color="var(--ac)" />
                  </div>
                  <div>
                    <div style={{ fontSize: '11px', color: 'var(--dim)', textTransform: 'uppercase' }}>Location</div>
                    <div style={{ fontSize: '15px', fontWeight: 600 }}>{personalProfile.location}</div>
                  </div>
                </div>

                {/* Resume Download Direct Card */}
                <div 
                  style={{ 
                    display: 'flex', 
                    alignItems: 'center', 
                    justifyContent: 'space-between',
                    gap: '12px', 
                    padding: '12px 14px',
                    borderRadius: '8px',
                    background: 'linear-gradient(135deg, rgba(37, 99, 235, 0.08), rgba(37, 99, 235, 0.02))',
                    border: '1px solid rgba(37, 99, 235, 0.3)'
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                    <div style={{ width: '36px', height: '36px', borderRadius: '8px', background: 'rgba(37, 99, 235, 0.15)', border: '1px solid rgba(37, 99, 235, 0.4)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                      <FileDown size={16} color="var(--ac)" />
                    </div>
                    <div>
                      <div style={{ fontSize: '11px', color: 'var(--dim)', textTransform: 'uppercase' }}>Resume</div>
                      <div style={{ fontSize: '14.5px', fontWeight: 600 }}>Yash_Gupta_Resume.pdf</div>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={onOpenResume}
                    className="pill-ac"
                    style={{ minHeight: '32px', padding: '6px 12px', fontSize: '12px', display: 'inline-flex', alignItems: 'center', gap: '6px', cursor: 'pointer' }}
                  >
                    <span>View Resume</span>
                    <Eye size={13} />
                  </button>
                </div>
              </div>

              <h4 style={{ fontSize: '12px', color: 'var(--dim)', textTransform: 'uppercase', letterSpacing: '0.12em', fontWeight: 600, marginBottom: '12px' }}>
                Profiles &amp; Codebases
              </h4>

              <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
                <a 
                  href={personalProfile.links.github} 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="pill-dim"
                  style={{ minHeight: '36px', fontSize: '12px' }}
                >
                  <span>GitHub</span>
                  <ArrowUpRight size={13} />
                </a>

                <a 
                  href={personalProfile.links.linkedin} 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="pill-dim"
                  style={{ minHeight: '36px', fontSize: '12px' }}
                >
                  <span>LinkedIn</span>
                  <ArrowUpRight size={13} />
                </a>

                <a 
                  href="https://nerdlume.com" 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="pill-dim"
                  style={{ minHeight: '36px', fontSize: '12px' }}
                >
                  <span>NerdLume</span>
                  <ArrowUpRight size={13} />
                </a>

                <a 
                  href="https://pradite.com" 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="pill-dim"
                  style={{ minHeight: '36px', fontSize: '12px' }}
                >
                  <span>Pradite</span>
                  <ArrowUpRight size={13} />
                </a>
              </div>
            </div>

            <div style={{ paddingTop: '20px', borderTop: '1px solid var(--hair)', marginTop: '24px' }}>
              <div style={{ fontSize: '13px', color: 'var(--dim)' }}>
                Response time: typically within 24 hours.
              </div>
            </div>
          </div>

          {/* Right: Message Form */}
          <div className="duo-card">
            <h3 className="h-editorial-sm" style={{ marginBottom: '18px' }}>
              Send a Message
            </h3>

            <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
              <div>
                <label style={{ display: 'block', fontSize: '12px', color: 'var(--dim)', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '6px' }}>
                  Name
                </label>
                <input
                  type="text"
                  required
                  placeholder="Your Name"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  style={{
                    width: '100%',
                    background: '#0a0a09',
                    border: '1px solid var(--hair)',
                    borderRadius: '8px',
                    padding: '10px 14px',
                    color: 'var(--fg)',
                    fontFamily: 'inherit',
                    fontSize: '14px',
                    outline: 'none',
                    transition: 'border-color 0.2s'
                  }}
                  onFocus={(e) => (e.target.style.borderColor = 'var(--ac)')}
                  onBlur={(e) => (e.target.style.borderColor = 'var(--hair)')}
                />
              </div>

              <div>
                <label style={{ display: 'block', fontSize: '12px', color: 'var(--dim)', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '6px' }}>
                  Email
                </label>
                <input
                  type="email"
                  required
                  placeholder="your.email@example.com"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  style={{
                    width: '100%',
                    background: '#0a0a09',
                    border: '1px solid var(--hair)',
                    borderRadius: '8px',
                    padding: '10px 14px',
                    color: 'var(--fg)',
                    fontFamily: 'inherit',
                    fontSize: '14px',
                    outline: 'none',
                    transition: 'border-color 0.2s'
                  }}
                  onFocus={(e) => (e.target.style.borderColor = 'var(--ac)')}
                  onBlur={(e) => (e.target.style.borderColor = 'var(--hair)')}
                />
              </div>

              <div>
                <label style={{ display: 'block', fontSize: '12px', color: 'var(--dim)', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '6px' }}>
                  Subject
                </label>
                <input
                  type="text"
                  placeholder="Engineering Inquiry / Role"
                  value={formData.subject}
                  onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                  style={{
                    width: '100%',
                    background: '#0a0a09',
                    border: '1px solid var(--hair)',
                    borderRadius: '8px',
                    padding: '10px 14px',
                    color: 'var(--fg)',
                    fontFamily: 'inherit',
                    fontSize: '14px',
                    outline: 'none',
                    transition: 'border-color 0.2s'
                  }}
                  onFocus={(e) => (e.target.style.borderColor = 'var(--ac)')}
                  onBlur={(e) => (e.target.style.borderColor = 'var(--hair)')}
                />
              </div>

              <div>
                <label style={{ display: 'block', fontSize: '12px', color: 'var(--dim)', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '6px' }}>
                  Message
                </label>
                <textarea
                  rows={4}
                  required
                  placeholder="Your message or project scope..."
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  style={{
                    width: '100%',
                    background: '#0a0a09',
                    border: '1px solid var(--hair)',
                    borderRadius: '8px',
                    padding: '10px 14px',
                    color: 'var(--fg)',
                    fontFamily: 'inherit',
                    fontSize: '14px',
                    outline: 'none',
                    resize: 'vertical',
                    transition: 'border-color 0.2s'
                  }}
                  onFocus={(e) => (e.target.style.borderColor = 'var(--ac)')}
                  onBlur={(e) => (e.target.style.borderColor = 'var(--hair)')}
                />
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', marginTop: '6px' }}>
                <button
                  type="submit"
                  className="pill-ac"
                  style={{ alignSelf: 'flex-start', display: 'inline-flex', alignItems: 'center', gap: '8px', cursor: 'pointer' }}
                >
                  {sent ? (
                    <>
                      <Check size={14} color="#10b981" />
                      <span>Opening Gmail...</span>
                    </>
                  ) : (
                    <>
                      <span>Send via Gmail</span>
                      <Send size={13} />
                    </>
                  )}
                </button>
                <div style={{ fontSize: '12px', color: 'var(--dim)', lineHeight: 1.4 }}>
                  Opens Gmail in your browser with your message pre-filled.
                </div>
              </div>
            </form>
          </div>

        </div>

      </div>
    </section>
  );
};
