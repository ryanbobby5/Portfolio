import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Layers, Sparkles } from 'lucide-react';
import { SKILLS } from '../data/portfolioData';

function TechIcon({ id }) {
  switch (id) {
    case 'html':
      return (
        <svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" strokeWidth="1.8">
          <path d="M4 3l1.5 16.5L12 21l6.5-1.5L20 3H4z" />
          <path d="M8.5 8h7l-.3 3.2H9l.3 3.3 2.7.8 2.7-.8.2-2" />
        </svg>
      );
    case 'css':
      return (
        <svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" strokeWidth="1.8">
          <path d="M4 3l1.5 16.5L12 21l6.5-1.5L20 3H4z" />
          <path d="M8 8h8l-.5 4H9.5l.2 3 2.3.7 2.3-.7.2-1.5" />
        </svg>
      );
    case 'javascript':
      return (
        <svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" strokeWidth="1.8">
          <rect x="3" y="3" width="18" height="18" rx="3" />
          <path d="M10.5 10v5.2a1.8 1.8 0 0 1-3 1.3" />
          <path d="M17 11.2a2 2 0 0 0-3.2 1.2c0 1.8 3.4 1.3 3.4 3.2a2 2 0 0 1-3.4 1.2" />
        </svg>
      );
    case 'react':
      return (
        <svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" strokeWidth="1.7">
          <circle cx="12" cy="12" r="2" fill="currentColor" />
          <ellipse cx="12" cy="12" rx="9.5" ry="3.8" />
          <ellipse cx="12" cy="12" rx="9.5" ry="3.8" transform="rotate(60 12 12)" />
          <ellipse cx="12" cy="12" rx="9.5" ry="3.8" transform="rotate(120 12 12)" />
        </svg>
      );
    default:
      return <Layers size={24} />;
  }
}

export default function SkillsSection() {
  const [selectedSkill, setSelectedSkill] = useState(SKILLS[0]);

  return (
    <section id="skills" className="section">
      <div className="container">
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.6 }}
        >
          <span className="section-eyebrow">Capabilities</span>
          <h2 className="section-title">MY TECH STACK</h2>
          <p className="section-subtitle">Technologies I&apos;m learning and working with.</p>
        </motion.div>

        <div className="skills-layout">
          <div className="skills-grid">
            {SKILLS.map((skill, idx) => {
              const isSelected = selectedSkill.id === skill.id;
              return (
                <motion.div
                  key={skill.id}
                  className={`glass-card skill-card ${isSelected ? 'selected' : ''}`}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.45, delay: idx * 0.08 }}
                  whileHover={{ y: -5 }}
                  onClick={() => setSelectedSkill(skill)}
                  data-cursor="interactive"
                >
                  <div className="skill-card-top">
                    <div className="skill-icon-box">
                      <TechIcon id={skill.id} />
                    </div>
                    <span className="stage-badge">{skill.stage}</span>
                  </div>

                  <h3 className="skill-name">{skill.name}</h3>
                  <p className="skill-desc">{skill.description}</p>

                  <div className="skill-tags">
                    {skill.focusAreas.map((area) => (
                      <span key={area} className="skill-tag">
                        {area}
                      </span>
                    ))}
                  </div>
                </motion.div>
              );
            })}
          </div>

          {/* Interactive Skill Visualizer Panel */}
          <motion.aside
            className="glass-card skills-visualizer"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55 }}
          >
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                marginBottom: 18
              }}
            >
              <span
                style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.75rem',
                  color: 'var(--accent)',
                  textTransform: 'uppercase',
                  letterSpacing: '0.12em'
                }}
              >
                Interactive Inspector
              </span>
              <Sparkles size={16} style={{ color: 'var(--accent)' }} />
            </div>

            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 14,
                marginBottom: 18,
                paddingBottom: 18,
                borderBottom: '1px solid var(--border-subtle)'
              }}
            >
              <div className="skill-icon-box">
                <TechIcon id={selectedSkill.id} />
              </div>
              <div>
                <h3 style={{ fontFamily: 'var(--font-heading)', fontSize: '1.25rem', fontWeight: 700 }}>
                  {selectedSkill.name}
                </h3>
                <span style={{ fontSize: '0.84rem', color: 'var(--text-secondary)' }}>
                  {selectedSkill.category} • Stage:{' '}
                  <strong style={{ color: 'var(--accent)' }}>{selectedSkill.stage}</strong>
                </span>
              </div>
            </div>

            <p style={{ fontSize: '0.92rem', color: 'var(--text-secondary)', marginBottom: 18 }}>
              {selectedSkill.description}
            </p>

            <div style={{ marginBottom: 18 }}>
              <div
                style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.74rem',
                  color: 'var(--text-secondary)',
                  marginBottom: 10,
                  textTransform: 'uppercase'
                }}
              >
                Active Focus Nodes
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                {selectedSkill.focusAreas.map((focus) => (
                  <div
                    key={focus}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: 10,
                      padding: '10px 12px',
                      borderRadius: 10,
                      background: 'var(--bg-primary)',
                      border: '1px solid var(--border-color)',
                      fontSize: '0.86rem'
                    }}
                  >
                    <span
                      style={{
                        width: 7,
                        height: 7,
                        borderRadius: '50%',
                        background: 'var(--accent)',
                        boxShadow: '0 0 8px var(--accent)'
                      }}
                    />
                    <span>{focus}</span>
                  </div>
                ))}
              </div>
            </div>

            <div style={{ fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
              Click any technology card to inspect its current learning stage and focus areas.
            </div>
          </motion.aside>
        </div>
      </div>
    </section>
  );
}
