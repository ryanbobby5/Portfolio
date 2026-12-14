import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function Preloader({ onComplete }) {
  const [progress, setProgress] = useState(0);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          return 100;
        }
        return Math.min(100, prev + Math.floor(Math.random() * 18) + 12);
      });
    }, 85);

    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    if (progress === 100) {
      const timer = setTimeout(() => {
        setVisible(false);
        if (onComplete) onComplete();
      }, 320);
      return () => clearTimeout(timer);
    }
  }, [progress, onComplete]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] } }}
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 9999,
            background: '#050505',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '24px'
          }}
          aria-label="Loading portfolio"
        >
          <motion.div
            initial={{ scale: 0.75, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.5, ease: 'easeOut' }}
            style={{
              width: 88,
              height: 88,
              borderRadius: 22,
              display: 'grid',
              placeItems: 'center',
              border: '1.5px solid rgba(57, 255, 20, 0.55)',
              background: 'rgba(57, 255, 20, 0.08)',
              boxShadow: '0 0 40px rgba(57, 255, 20, 0.25)',
              fontFamily: 'var(--font-display)',
              fontWeight: 800,
              fontSize: '2rem',
              color: '#39FF14',
              letterSpacing: '-0.03em'
            }}
          >
            RB
          </motion.div>

          <div style={{ width: 220 }}>
            <div
              style={{
                height: 3,
                width: '100%',
                borderRadius: 999,
                background: 'rgba(255,255,255,0.08)',
                overflow: 'hidden'
              }}
            >
              <motion.div
                animate={{ width: `${progress}%` }}
                transition={{ ease: 'easeOut', duration: 0.2 }}
                style={{
                  height: '100%',
                  background: 'linear-gradient(90deg, #39FF14, #A3FF78)',
                  boxShadow: '0 0 12px rgba(57, 255, 20, 0.7)'
                }}
              />
            </div>
            <div
              style={{
                marginTop: 10,
                display: 'flex',
                justifyContent: 'space-between',
                fontFamily: 'var(--font-mono)',
                fontSize: '0.72rem',
                color: '#A0A0A0',
                letterSpacing: '0.12em'
              }}
            >
              <span>INITIALIZING</span>
              <span style={{ color: '#39FF14' }}>{progress}%</span>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
