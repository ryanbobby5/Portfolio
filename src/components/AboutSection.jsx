import React from 'react';
import { motion } from 'framer-motion';
import {
  Building2,
  Calendar,
  GraduationCap,
  MapPin,
  Terminal,
  User,
  Image as ImageIcon
} from 'lucide-react';
import { ABOUT_CARDS, PERSONAL_INFO } from '../data/portfolioData';

const ICON_MAP = {
  User,
  GraduationCap,
  Building2,
  Calendar,
  MapPin,
  Terminal
};

export default function AboutSection() {
  return (
    <section id="about" className="section section-alt">
      <div className="container">
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.6 }}
        >
          <span className="section-eyebrow">Profile</span>
          <h2 className="section-title">ABOUT ME</h2>
          <p className="section-subtitle">Get to know the person behind the code.</p>
        </motion.div>

        <div className="about-grid">
          {/* Left: Profile Photograph Placeholder + Decorative Geometric Frame */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.65 }}
            style={{ position: 'relative' }}
          >
            {/* Geometric Corner Accents */}
            <motion.div
              animate={{ rotate: [0, 90, 180, 270, 360] }}
              transition={{ duration: 28, repeat: Infinity, ease: 'linear' }}
              style={{
                position: 'absolute',
                top: -16,
                left: -16,
                width: 54,
                height: 54,
                border: '1.5px solid var(--accent)',
                borderRadius: 12,
                opacity: 0.35,
                pointerEvents: 'none'
              }}
            />
            <div
              style={{
                position: 'absolute',
                bottom: -14,
                right: -14,
                width: 84,
                height: 84,
                borderRight: '2px solid var(--accent)',
                borderBottom: '2px solid var(--accent)',
                borderBottomRightRadius: 18,
                opacity: 0.5,
                pointerEvents: 'none'
              }}
            />

            <div className="about-photo-frame">
              <div className="about-photo-inner">
                {PERSONAL_INFO.profileImage ? (
                  <img
                    src={PERSONAL_INFO.profileImage}
                    alt={PERSONAL_INFO.name}
                    style={{ width: '100%', height: '100%', objectFit: 'cover', borderRadius: 14 }}
                  />
                ) : (
                  <>
                    <div
                      style={{
                        width: 68,
                        height: 68,
                        borderRadius: 18,
                        background: 'var(--accent-dim)',
                        border: '1px solid var(--border-color)',
                        display: 'grid',
                        placeItems: 'center',
                        color: 'var(--accent)'
                      }}
                    >
                      <ImageIcon size={30} />
                    </div>
                    <span style={{ fontFamily: 'var(--font-heading)', fontWeight: 700, fontSize: '1.1rem' }}>
                      {PERSONAL_INFO.profileImagePlaceholder}
                    </span>
                    <span style={{ fontSize: '0.86rem', color: 'var(--text-secondary)', maxWidth: 250 }}>
                      Add your portrait photo in <code style={{ color: 'var(--accent)' }}>portfolioData.js</code>
                    </span>
                  </>
                )}
              </div>
            </div>
          </motion.div>

          {/* Right: Bio & Info Cards */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.65 }}
          >
            <div className="about-copy">
              {PERSONAL_INFO.aboutParagraphs.map((para, idx) => (
                <p key={idx}>{para}</p>
              ))}
            </div>

            <div className="about-cards-grid">
              {ABOUT_CARDS.map((card, idx) => {
                const Icon = ICON_MAP[card.icon] || Terminal;
                return (
                  <motion.div
                    key={card.label}
                    className="info-card"
                    initial={{ opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.45, delay: idx * 0.06 }}
                  >
                    <div className="info-card-icon">
                      <Icon size={18} />
                    </div>
                    <div>
                      <div className="info-card-label">{card.label}</div>
                      <div className="info-card-value">{card.value}</div>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
