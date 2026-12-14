import React from 'react';
import { motion } from 'framer-motion';
import { Award, Medal, Trophy } from 'lucide-react';
import { ACHIEVEMENTS } from '../data/portfolioData';

function BasketballVisual() {
  return (
    <div
      style={{
        position: 'relative',
        height: 220,
        borderRadius: 16,
        border: '1px solid var(--border-color)',
        background: 'radial-gradient(circle at center, rgba(57,255,20,0.14), rgba(5,5,5,0.85))',
        display: 'grid',
        placeItems: 'center',
        overflow: 'hidden'
      }}
    >
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ duration: 28, repeat: Infinity, ease: 'linear' }}
        style={{
          position: 'absolute',
          width: 170,
          height: 170,
          borderRadius: '50%',
          border: '1px dashed rgba(57,255,20,0.35)'
        }}
      />
      <motion.svg
        viewBox="0 0 100 100"
        width="108"
        height="108"
        fill="none"
        stroke="var(--accent)"
        strokeWidth="2.4"
        animate={{ y: [0, -8, 0] }}
        transition={{ duration: 3.2, repeat: Infinity, ease: 'easeInOut' }}
        style={{ filter: 'drop-shadow(0 0 16px rgba(57, 255, 20, 0.4))' }}
      >
        <circle cx="50" cy="50" r="40" />
        <path d="M10 50h80" />
        <path d="M50 10v80" />
        <path d="M22 22c16 14 16 42 0 56" />
        <path d="M78 22c-16 14-16 42 0 56" />
      </motion.svg>
      <span
        style={{
          position: 'absolute',
          bottom: 12,
          right: 14,
          fontFamily: 'var(--font-mono)',
          fontSize: '0.72rem',
          color: 'var(--accent)'
        }}
      >
        NATIONAL LEVEL
      </span>
    </div>
  );
}

export default function AchievementsSection() {
  const featured = ACHIEVEMENTS.find((a) => a.featured);
  const others = ACHIEVEMENTS.filter((a) => !a.featured);

  return (
    <section id="achievements" className="section section-alt">
      <div className="container">
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.6 }}
        >
          <span className="section-eyebrow">Recognition</span>
          <h2 className="section-title">ACHIEVEMENTS &amp; MILESTONES</h2>
          <p className="section-subtitle">
            Highlights of dedication, teamwork, and milestones along the way.
          </p>
        </motion.div>

        <div className="achievements-grid">
          {featured && (
            <motion.article
              className="glass-card achievement-featured"
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.55 }}
              whileHover={{ y: -4 }}
            >
              <div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 14 }}>
                  <span
                    style={{
                      width: 42,
                      height: 42,
                      borderRadius: 12,
                      background: 'var(--accent-dim)',
                      border: '1px solid var(--border-color)',
                      display: 'grid',
                      placeItems: 'center',
                      color: 'var(--accent)'
                    }}
                  >
                    <Trophy size={20} />
                  </span>
                  <span className="stage-badge">{featured.category}</span>
                </div>

                <h3
                  style={{
                    fontFamily: 'var(--font-display)',
                    fontSize: 'clamp(1.6rem, 3vw, 2.1rem)',
                    fontWeight: 800,
                    letterSpacing: '-0.02em',
                    marginBottom: 12,
                    color: 'var(--accent)'
                  }}
                >
                  {featured.title}
                </h3>

                <p
                  style={{
                    color: 'var(--text-secondary)',
                    fontSize: '1.02rem',
                    lineHeight: 1.7,
                    marginBottom: 20
                  }}
                >
                  {featured.description}
                </p>

                <div className="skill-tags">
                  {featured.tags.map((tag) => (
                    <span key={tag} className="skill-tag">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              <BasketballVisual />
            </motion.article>
          )}

          {others.map((item, idx) => (
            <motion.article
              key={item.id}
              className="glass-card"
              style={{
                padding: 24,
                gridColumn: others.length === 2 && idx === 0 ? 'span 1' : undefined
              }}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: idx * 0.1 }}
              whileHover={{ y: -4 }}
            >
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  marginBottom: 14
                }}
              >
                <div className="info-card-icon">
                  {idx % 2 === 0 ? <Medal size={18} /> : <Award size={18} />}
                </div>
                {item.isPlaceholder && <span className="placeholder-pill">Editable</span>}
              </div>

              <div
                style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.72rem',
                  color: 'var(--accent)',
                  marginBottom: 6,
                  textTransform: 'uppercase'
                }}
              >
                {item.category}
              </div>

              <h3 style={{ fontFamily: 'var(--font-heading)', fontSize: '1.14rem', fontWeight: 700, marginBottom: 10 }}>
                {item.title}
              </h3>

              <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', marginBottom: 16 }}>
                {item.description}
              </p>

              <div className="skill-tags">
                {item.tags.map((t, i) => (
                  <span key={i} className="skill-tag">
                    {t}
                  </span>
                ))}
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
