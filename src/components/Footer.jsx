import React from 'react';
import { ArrowUp, Github, Linkedin, Instagram, Mail } from 'lucide-react';
import { NAV_LINKS, PERSONAL_INFO } from '../data/portfolioData';

export default function Footer({ onPlaceholderAction }) {
  const currentYear = new Date().getFullYear();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const socialItems = [
    { key: 'github', icon: Github, data: PERSONAL_INFO.socials.github },
    { key: 'linkedin', icon: Linkedin, data: PERSONAL_INFO.socials.linkedin },
    { key: 'instagram', icon: Instagram, data: PERSONAL_INFO.socials.instagram },
    { key: 'email', icon: Mail, data: PERSONAL_INFO.socials.email }
  ];

  return (
    <footer className="footer">
      <div className="container">
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            justifyContent: 'space-between',
            alignItems: 'center',
            gap: 24,
            marginBottom: 28
          }}
        >
          <div>
            <div className="brand-logo" style={{ marginBottom: 6 }}>
              <span className="brand-monogram">{PERSONAL_INFO.monogram}</span>
              <div>
                <div style={{ fontWeight: 700, fontSize: '1.05rem' }}>{PERSONAL_INFO.name}</div>
                <div style={{ fontSize: '0.84rem', color: 'var(--text-secondary)', fontWeight: 400 }}>
                  {PERSONAL_INFO.title} • {PERSONAL_INFO.location}
                </div>
              </div>
            </div>
          </div>

          <nav aria-label="Footer Navigation" style={{ display: 'flex', flexWrap: 'wrap', gap: 16 }}>
            {NAV_LINKS.map((link) => (
              <a
                key={link.id}
                href={`#${link.id}`}
                style={{
                  fontSize: '0.88rem',
                  color: 'var(--text-secondary)',
                  transition: 'color 0.2s ease'
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.color = 'var(--accent)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.color = 'var(--text-secondary)';
                }}
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            {socialItems.map(({ key, icon: Icon, data }) => (
              <button
                key={key}
                type="button"
                className="icon-btn"
                title={data.url ? data.label : `${data.label}: ${data.placeholder}`}
                aria-label={data.label}
                onClick={() => {
                  if (data.url) {
                    window.open(data.url, '_blank', 'noopener,noreferrer');
                  } else if (onPlaceholderAction) {
                    onPlaceholderAction(`${data.label} link is currently a placeholder: ${data.placeholder}`);
                  }
                }}
              >
                <Icon size={17} />
              </button>
            ))}

            <button
              type="button"
              className="btn btn-outline"
              onClick={scrollToTop}
              style={{ padding: '9px 14px', fontSize: '0.82rem' }}
              aria-label="Back to top"
            >
              <span>Top</span>
              <ArrowUp size={15} />
            </button>
          </div>
        </div>

        <div className="neon-divider" />

        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            justifyContent: 'space-between',
            alignItems: 'center',
            gap: 12,
            fontSize: '0.86rem',
            color: 'var(--text-secondary)'
          }}
        >
          <span>Designed &amp; Built by {PERSONAL_INFO.name}</span>
          <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.8rem' }}>
            &copy; {currentYear} {PERSONAL_INFO.name}. All rights reserved.
          </span>
        </div>
      </div>
    </footer>
  );
}
