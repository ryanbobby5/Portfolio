import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  Download,
  Github,
  Linkedin,
  Mail,
  MapPin,
  GraduationCap,
  Send,
  User
} from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';

export default function HeroSection({ onPlaceholderAction }) {
  const titles = PERSONAL_INFO.rotatingTitles;
  const [titleIndex, setTitleIndex] = useState(0);
  const [displayedText, setDisplayedText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const currentWord = titles[titleIndex];
    const speed = isDeleting ? 45 : 85;

    const timer = setTimeout(() => {
      if (!isDeleting && displayedText === currentWord) {
        setTimeout(() => setIsDeleting(true), 1300);
        return;
      }

      if (isDeleting && displayedText === '') {
        setIsDeleting(false);
        setTitleIndex((prev) => (prev + 1) % titles.length);
        return;
      }

      setDisplayedText((prev) =>
        isDeleting ? currentWord.slice(0, prev.length - 1) : currentWord.slice(0, prev.length + 1)
      );
    }, speed);

    return () => clearTimeout(timer);
  }, [displayedText, isDeleting, titleIndex, titles]);

  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const handleResumeClick = () => {
    if (PERSONAL_INFO.resumeUrl) {
      window.open(PERSONAL_INFO.resumeUrl, '_blank', 'noopener,noreferrer');
    } else if (onPlaceholderAction) {
      onPlaceholderAction(
        `Resume file placeholder (${PERSONAL_INFO.resumePlaceholder}) — add your PDF URL in src/data/portfolioData.js.`
      );
    }
  };

  const socialItems = [
    { key: 'github', icon: Github, data: PERSONAL_INFO.socials.github },
    { key: 'linkedin', icon: Linkedin, data: PERSONAL_INFO.socials.linkedin },
    { key: 'email', icon: Mail, data: PERSONAL_INFO.socials.email }
  ];

  return (
    <section id="home" className="hero-section">
      <div className="container">
        <div className="hero-grid">
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          >
            <span className="hero-eyebrow">HELLO, I&apos;M</span>
            <h1 className="hero-title">
              RYAN{' '}
              <span
                style={{
                  color: 'var(--accent)',
                  textShadow: '0 0 28px rgba(57, 255, 20, 0.25)'
                }}
              >
                BOBBY
              </span>
            </h1>

            <div className="hero-typing-row" aria-live="polite">
              <span>{displayedText}</span>
              <span className="typing-cursor" aria-hidden="true" />
            </div>

            <p className="hero-desc">{PERSONAL_INFO.heroDescription}</p>

            <div className="hero-meta-strip">
              <span className="meta-chip">
                <MapPin size={15} />
                {PERSONAL_INFO.location}
              </span>
              <span className="meta-chip">
                <GraduationCap size={15} />
                {PERSONAL_INFO.academicYear} | {PERSONAL_INFO.branch}
              </span>
            </div>

            <div className="hero-cta-group">
              <button
                type="button"
                className="btn btn-primary"
                onClick={() => scrollToSection('projects')}
              >
                <span>Explore My Work</span>
                <ArrowRight size={17} className="arrow-icon" />
              </button>

              <button type="button" className="btn btn-outline" onClick={handleResumeClick}>
                <Download size={17} />
                <span>Download Resume</span>
              </button>

              <button
                type="button"
                className="btn btn-ghost"
                onClick={() => scrollToSection('contact')}
              >
                <Send size={16} />
                <span>Contact Me</span>
              </button>
            </div>

            <div className="hero-socials">
              {socialItems.map(({ key, icon: Icon, data }) => (
                <button
                  key={key}
                  type="button"
                  className="social-pill"
                  onClick={() => {
                    if (data.url) {
                      window.open(data.url, '_blank', 'noopener,noreferrer');
                    } else if (onPlaceholderAction) {
                      onPlaceholderAction(`${data.label} placeholder: ${data.placeholder}`);
                    }
                  }}
                >
                  <Icon size={15} style={{ color: 'var(--accent)' }} />
                  <span>{data.url ? data.label : data.placeholder}</span>
                </button>
              ))}
            </div>
          </motion.div>

          {/* Right Side Profile Visual */}
          <motion.div
            className="hero-visual-wrap"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
          >
            {/* Interactive Ambient Glow */}
            <motion.div
              animate={{ scale: [1, 1.08, 1], opacity: [0.45, 0.75, 0.45] }}
              transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
              style={{
                position: 'absolute',
                width: 340,
                height: 340,
                borderRadius: '50%',
                background: 'radial-gradient(circle, rgba(57,255,20,0.22) 0%, transparent 70%)',
                filter: 'blur(30px)',
                pointerEvents: 'none'
              }}
            />

            {/* Floating Orbit Dots */}
            {[
              { top: '8%', left: '12%', delay: 0 },
              { top: '18%', right: '8%', delay: 1.2 },
              { bottom: '14%', left: '10%', delay: 2.1 },
              { bottom: '10%', right: '16%', delay: 0.7 }
            ].map((pos, idx) => (
              <motion.span
                key={idx}
                animate={{ y: [0, -10, 0], opacity: [0.4, 1, 0.4] }}
                transition={{ duration: 3.4, repeat: Infinity, delay: pos.delay }}
                style={{
                  position: 'absolute',
                  width: 8,
                  height: 8,
                  borderRadius: '50%',
                  background: 'var(--accent)',
                  boxShadow: '0 0 12px var(--accent)',
                  ...pos
                }}
              />
            ))}

            <motion.div
              className="hero-orb"
              animate={{ y: [0, -12, 0] }}
              transition={{ duration: 5.5, repeat: Infinity, ease: 'easeInOut' }}
            >
              <div className="hero-ring-outer" />
              <div className="hero-ring-inner" />
              <div className="hero-avatar-box">
                {PERSONAL_INFO.profileImage ? (
                  <img src={PERSONAL_INFO.profileImage} alt={PERSONAL_INFO.name} />
                ) : (
                  <>
                    <div
                      style={{
                        width: 78,
                        height: 78,
                        borderRadius: '50%',
                        background: 'var(--accent-dim)',
                        border: '1px solid var(--border-color)',
                        display: 'grid',
                        placeItems: 'center',
                        color: 'var(--accent)'
                      }}
                    >
                      <User size={34} />
                    </div>
                    <span
                      style={{
                        fontFamily: 'var(--font-display)',
                        fontWeight: 700,
                        fontSize: '1.1rem'
                      }}
                    >
                      {PERSONAL_INFO.profileImagePlaceholder}
                    </span>
                    <span style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', maxWidth: 220 }}>
                      {PERSONAL_INFO.college}
                    </span>
                  </>
                )}
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>

      <motion.a
        href="#about"
        className="scroll-indicator"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1 }}
        onClick={(e) => {
          e.preventDefault();
          scrollToSection('about');
        }}
      >
        <div className="scroll-mouse">
          <motion.span
            className="scroll-wheel"
            animate={{ y: [0, 10, 0], opacity: [1, 0.3, 1] }}
            transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }}
          />
        </div>
        <span>Scroll</span>
      </motion.a>
    </section>
  );
}
