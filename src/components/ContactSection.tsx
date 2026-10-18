import React, { useState } from 'react';
import { Mail, MapPin, ArrowUpRight, Send, Check } from 'lucide-react';
import { personalProfile } from '../data/profile';

export const ContactSection: React.FC = () => {
  const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' });
  const [sent, setSent] = useState<boolean>(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSent(true);
    const mailtoUrl = `mailto:${personalProfile.email}?subject=${encodeURIComponent(formData.subject || 'Engineering Inquiry')}&body=${encodeURIComponent(`From: ${formData.name} (${formData.email})\n\n${formData.message}`)}`;
    window.location.href = mailtoUrl;
    setTimeout(() => setSent(false), 4000);
  };

  return (
    <section id="contact" className="sec-editorial">
      <div className="container-editorial">
        
        {/* Section Header */}
        <div className="kick">
          <i></i>
          <span>Get in Touch · Direct Communication</span>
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
                <a 
                  href={`mailto:${personalProfile.email}`} 
                  style={{ display: 'flex', alignItems: 'center', gap: '12px', color: 'var(--fg)', textDecoration: 'none' }}
                >
                  <div style={{ width: '36px', height: '36px', borderRadius: '8px', background: 'rgba(37, 99, 235, 0.08)', border: '1px solid rgba(37, 99, 235, 0.25)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <Mail size={16} color="var(--ac)" />
                  </div>
                  <div>
                    <div style={{ fontSize: '11px', color: 'var(--dim)', textTransform: 'uppercase' }}>Email</div>
                    <div style={{ fontSize: '15px', fontWeight: 600 }}>{personalProfile.email}</div>
                  </div>
                </a>

                <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                  <div style={{ width: '36px', height: '36px', borderRadius: '8px', background: 'rgba(37, 99, 235, 0.08)', border: '1px solid rgba(37, 99, 235, 0.25)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <MapPin size={16} color="var(--ac)" />
                  </div>
                  <div>
                    <div style={{ fontSize: '11px', color: 'var(--dim)', textTransform: 'uppercase' }}>Location</div>
                    <div style={{ fontSize: '15px', fontWeight: 600 }}>{personalProfile.location}</div>
                  </div>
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

              <button
                type="submit"
                className="pill-ac"
                style={{ alignSelf: 'flex-start', marginTop: '6px' }}
              >
                {sent ? (
                  <>
                    <Check size={14} />
                    <span>Dispatched to Client</span>
                  </>
                ) : (
                  <>
                    <span>Send Message</span>
                    <Send size={13} />
                  </>
                )}
              </button>
            </form>
          </div>

        </div>

      </div>
    </section>
  );
};
