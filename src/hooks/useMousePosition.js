import { useState, useEffect } from 'react';

/**
 * Tracks the current mouse position across the viewport.
 * Returns { x, y } coordinates updated on mousemove.
 */
export function useMousePosition() {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const updatePosition = (e) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };

    window.addEventListener('mousemove', updatePosition);
    return () => window.removeEventListener('mousemove', updatePosition);
  }, []);

  return mousePosition;
}
