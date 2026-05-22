import { useState, useEffect, useCallback } from 'react';
import { useReducedMotion } from 'framer-motion';

/**
 * TypeWriter — Cycles through an array of words with typing/deleting animation.
 * Shows blinking cursor. Falls back to static text if reduced motion is preferred.
 */
export default function TypeWriter({
  words = [],
  speed = 100,
  deleteSpeed = 50,
  pauseTime = 2000,
}) {
  const prefersReducedMotion = useReducedMotion();
  const [wordIndex, setWordIndex] = useState(0);
  const [text, setText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);

  const currentWord = words[wordIndex] || '';

  const tick = useCallback(() => {
    if (isDeleting) {
      setText((prev) => prev.slice(0, -1));
    } else {
      setText((prev) => currentWord.slice(0, prev.length + 1));
    }
  }, [currentWord, isDeleting]);

  useEffect(() => {
    if (prefersReducedMotion) {
      setText(words[0] || '');
      return;
    }

    let timeout;

    if (!isDeleting && text === currentWord) {
      /* Pause at full word, then start deleting */
      timeout = setTimeout(() => setIsDeleting(true), pauseTime);
    } else if (isDeleting && text === '') {
      /* Move to next word after deletion */
      setIsDeleting(false);
      setWordIndex((prev) => (prev + 1) % words.length);
    } else {
      /* Continue typing or deleting */
      timeout = setTimeout(tick, isDeleting ? deleteSpeed : speed);
    }

    return () => clearTimeout(timeout);
  }, [text, isDeleting, currentWord, words, speed, deleteSpeed, pauseTime, tick, prefersReducedMotion]);

  /* Static fallback for reduced motion */
  if (prefersReducedMotion) {
    return <span>{words[0] || ''}</span>;
  }

  return (
    <span>
      {text}
      <span className="inline-block w-[2px] h-[1em] bg-violet-400 ml-1 animate-pulse align-middle" />
    </span>
  );
}
