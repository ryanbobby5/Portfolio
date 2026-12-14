import React, { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';

export default function CustomCursor() {
  const [enabled, setEnabled] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [visible, setVisible] = useState(false);

  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);
  const ringX = useSpring(cursorX, { stiffness: 320, damping: 28, mass: 0.5 });
  const ringY = useSpring(cursorY, { stiffness: 320, damping: 28, mass: 0.5 });

  useEffect(() => {
    const isPointerFine = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    const isTouch = 'ontouchstart' in window || navigator.maxTouchPoints > 0;
    if (!isPointerFine || isTouch) {
      return;
    }

    setEnabled(true);
    document.body.classList.add('custom-cursor-enabled');

    const handleMove = (e) => {
      cursorX.set(e.clientX);
      cursorY.set(e.clientY);
      setVisible(true);
    };

    const handleOver = (e) => {
      const interactive = e.target.closest('a, button, input, textarea, [data-cursor="interactive"]');
      setHovered(Boolean(interactive));
    };

    const handleLeave = () => setVisible(false);

    window.addEventListener('mousemove', handleMove);
    window.addEventListener('mouseover', handleOver);
    document.addEventListener('mouseleave', handleLeave);

    return () => {
      document.body.classList.remove('custom-cursor-enabled');
      window.removeEventListener('mousemove', handleMove);
      window.removeEventListener('mouseover', handleOver);
      document.removeEventListener('mouseleave', handleLeave);
    };
  }, [cursorX, cursorY]);

  if (!enabled || !visible) return null;

  return (
    <>
      <motion.div
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          x: cursorX,
          y: cursorY,
          translateX: '-50%',
          translateY: '-50%',
          width: hovered ? 10 : 7,
          height: hovered ? 10 : 7,
          borderRadius: '50%',
          backgroundColor: 'var(--accent)',
          boxShadow: '0 0 12px var(--accent)',
          pointerEvents: 'none',
          zIndex: 9998
        }}
      />
      <motion.div
        animate={{
          width: hovered ? 44 : 28,
          height: hovered ? 44 : 28,
          borderColor: hovered ? 'var(--accent)' : 'rgba(57, 255, 20, 0.45)',
          backgroundColor: hovered ? 'rgba(57, 255, 20, 0.08)' : 'transparent'
        }}
        transition={{ duration: 0.18 }}
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          x: ringX,
          y: ringY,
          translateX: '-50%',
          translateY: '-50%',
          borderRadius: '50%',
          border: '1.5px solid rgba(57, 255, 20, 0.45)',
          pointerEvents: 'none',
          zIndex: 9997
        }}
      />
    </>
  );
}
