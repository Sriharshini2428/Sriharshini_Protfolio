import { useState, useCallback } from 'react';

/**
 * GlowCard — Glassmorphism card with mouse-tracking radial glow effect.
 * The glow follows the cursor within the card boundaries.
 */
export default function GlowCard({ children, className = '', glowColor = 'violet' }) {
  const [glowPos, setGlowPos] = useState({ x: 0, y: 0 });
  const [isHovered, setIsHovered] = useState(false);

  const glowColors = {
    violet: 'rgba(124, 58, 237, 0.15)',
    cyan: 'rgba(6, 182, 212, 0.15)',
    green: 'rgba(34, 197, 94, 0.15)',
  };

  const handleMouseMove = useCallback((e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setGlowPos({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    });
  }, []);

  return (
    <div
      className={`glass-card-hover relative overflow-hidden ${className}`}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Radial glow that follows cursor */}
      <div
        className="absolute pointer-events-none transition-opacity duration-300"
        style={{
          left: glowPos.x - 150,
          top: glowPos.y - 150,
          width: 300,
          height: 300,
          borderRadius: '50%',
          background: `radial-gradient(circle, ${glowColors[glowColor] || glowColors.violet}, transparent 70%)`,
          opacity: isHovered ? 1 : 0,
        }}
        aria-hidden="true"
      />
      {/* Card content */}
      <div className="relative z-10">{children}</div>
    </div>
  );
}
