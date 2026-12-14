import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Briefcase, Calendar, CheckCircle2 } from 'lucide-react';
import { JOURNEY_ITEMS } from '../data/portfolioData';

export default function ExperienceSection() {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start 75%', 'end 60%']
  });

  const lineHeight = useTransform(scrollYProgress, [0, 1], ['0%', '100%']);

  return (
    <section id="experience" className="section">
      <div className="container">
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.6 }}
        >
          <span className="section-eyebrow">Timeline</span>
          <h2 className="section-title">MY JOURNEY</h2>
          <p className="section-subtitle">
            Academic foundation, continuous learning, and future milestones.
          </p>
        </motion.div>

        <div className="timeline" ref={containerRef}>
          <div className="timeline-track" />
          <motion.div className="timeline-progress" style={{ height: lineHeight }} />

          {JOURNEY_ITEMS.map((item, idx) => (
            <motion.div
              key={item.id}
              className="timeline-item"
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.5, delay: idx * 0.08 }}
            >
              <motion.span
                className="timeline-dot"
                initial={{ scale: 0 }}
                whileInView={{ scale: 1 }}
                viewport={{ once: true }}
                transition={{ type: 'spring', stiffness: 300, damping: 18, delay: idx * 0.08 }}
              />

              <div className="glass-card timeline-card">
                <div
                  style={{
                    display: 'flex',
                    flexWrap: 'wrap',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    gap: 10,
                    marginBottom: 10
                  }}
                >
                  <span
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: 7,
                      fontFamily: 'var(--font-mono)',
                      fontSize: '0.78rem',
                      color: 'var(--accent)'
                    }}
                  >
                    <Calendar size={14} />
                    {item.period}
                  </span>

                  <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                    <span className="stage-badge">{item.type}</span>
                    {item.isPlaceholder && <span className="placeholder-pill">Placeholder</span>}
                  </div>
                </div>

                <h3
                  style={{
                    fontFamily: 'var(--font-heading)',
                    fontSize: '1.22rem',
                    fontWeight: 700,
                    marginBottom: 4
                  }}
                >
                  {item.title}
                </h3>

                <div
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: 7,
                    fontSize: '0.92rem',
                    color: 'var(--text-secondary)',
                    marginBottom: 14
                  }}
                >
                  <Briefcase size={14} style={{ color: 'var(--accent)' }} />
                  <span>{item.organization}</span>
                </div>

                <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: 8 }}>
                  {item.highlights.map((point, pIdx) => (
                    <li
                      key={pIdx}
                      style={{
                        display: 'flex',
                        alignItems: 'flex-start',
                        gap: 10,
                        fontSize: '0.92rem',
                        color: 'var(--text-secondary)'
                      }}
                    >
                      <CheckCircle2
                        size={16}
                        style={{ color: 'var(--accent)', flexShrink: 0, marginTop: 3 }}
                      />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
