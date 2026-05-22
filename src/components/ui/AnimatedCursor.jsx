import { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';

/**
 * AnimatedCursor — Custom cursor with dot + ring that responds to hover states.
 * Hidden on touch devices via pointer: coarse media query check.
 */
export default function AnimatedCursor() {
  const [isPointer, setIsPointer] = useState(false);
  const [isTouch, setIsTouch] = useState(false);

  /* Mouse position for the dot (instant follow) */
  const dotX = useMotionValue(0);
  const dotY = useMotionValue(0);

  /* Spring-based position for the ring (lagging follow) */
  const ringX = useSpring(0, { damping: 25, stiffness: 200 });
  const ringY = useSpring(0, { damping: 25, stiffness: 200 });

  useEffect(() => {
    /* Detect touch device */
    const isTouchDevice = window.matchMedia('(pointer: coarse)').matches;
    setIsTouch(isTouchDevice);
    if (isTouchDevice) return;

    const handleMouseMove = (e) => {
      dotX.set(e.clientX);
      dotY.set(e.clientY);
      ringX.set(e.clientX);
      ringY.set(e.clientY);
    };

    const handleMouseOver = (e) => {
      const target = e.target;
      const isInteractive =
        target.tagName === 'A' ||
        target.tagName === 'BUTTON' ||
        target.closest('a') ||
        target.closest('button') ||
        target.dataset.cursor === 'pointer';
      setIsPointer(isInteractive);
    };

    window.addEventListener('mousemove', handleMouseMove);
    document.addEventListener('mouseover', handleMouseOver);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseover', handleMouseOver);
    };
  }, [dotX, dotY, ringX, ringY]);

  /* Don't render on touch devices */
  if (isTouch) return null;

  return (
    <>
      {/* Small filled dot — follows exactly */}
      <motion.div
        className="fixed top-0 left-0 z-[9999] pointer-events-none mix-blend-difference"
        style={{
          x: dotX,
          y: dotY,
          width: 8,
          height: 8,
          borderRadius: '50%',
          backgroundColor: 'white',
          transform: 'translate(-50%, -50%)',
        }}
        animate={{
          scale: isPointer ? 0 : 1,
        }}
        transition={{ duration: 0.15 }}
      />

      {/* Larger hollow ring — follows with spring physics */}
      <motion.div
        className="fixed top-0 left-0 z-[9999] pointer-events-none"
        style={{
          x: ringX,
          y: ringY,
          width: 40,
          height: 40,
          borderRadius: '50%',
          border: '1.5px solid rgba(124, 58, 237, 0.6)',
          transform: 'translate(-50%, -50%)',
        }}
        animate={{
          scale: isPointer ? 1.5 : 1,
          opacity: isPointer ? 0.4 : 0.7,
        }}
        transition={{ duration: 0.2 }}
      />
    </>
  );
}
