import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Info } from 'lucide-react';
import Preloader from './components/Preloader';
import CustomCursor from './components/CustomCursor';
import AnimatedBackground from './components/AnimatedBackground';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import AboutSection from './components/AboutSection';
import SkillsSection from './components/SkillsSection';
import ProjectsSection from './components/ProjectsSection';
import ExperienceSection from './components/ExperienceSection';
import AchievementsSection from './components/AchievementsSection';
import CertificatesSection from './components/CertificatesSection';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';

export default function App() {
  const [theme, setTheme] = useState('dark');
  const [toast, setToast] = useState(null);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  };

  const handlePlaceholderAction = (message) => {
    setToast(message);
    window.clearTimeout(window.__portfolioToastTimer);
    window.__portfolioToastTimer = window.setTimeout(() => {
      setToast(null);
    }, 3600);
  };

  return (
    <>
      <Preloader />
      <CustomCursor />
      <AnimatedBackground />

      <Navbar theme={theme} toggleTheme={toggleTheme} />

      <main>
        <HeroSection onPlaceholderAction={handlePlaceholderAction} />
        <AboutSection />
        <SkillsSection />
        <ProjectsSection onPlaceholderAction={handlePlaceholderAction} />
        <ExperienceSection />
        <AchievementsSection />
        <CertificatesSection onPlaceholderAction={handlePlaceholderAction} />
        <ContactSection onPlaceholderAction={handlePlaceholderAction} />
      </main>

      <Footer onPlaceholderAction={handlePlaceholderAction} />

      <AnimatePresence>
        {toast && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.96 }}
            style={{
              position: 'fixed',
              bottom: 24,
              right: 24,
              zIndex: 300,
              maxWidth: 380,
              padding: '14px 18px',
              borderRadius: 14,
              background: 'var(--bg-card)',
              border: '1px solid var(--accent)',
              boxShadow: '0 12px 32px rgba(0,0,0,0.5), 0 0 20px rgba(57,255,20,0.18)',
              display: 'flex',
              alignItems: 'flex-start',
              gap: 10,
              fontSize: '0.86rem',
              color: 'var(--text-main)'
            }}
            role="status"
          >
            <Info size={17} style={{ color: 'var(--accent)', flexShrink: 0, marginTop: 2 }} />
            <span>{toast}</span>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
