import { useScrollProgress } from '../../hooks/useScrollProgress';

/**
 * ScrollProgress — Thin gradient bar at the top of the viewport
 * that fills from 0% to 100% as the user scrolls down the page.
 */
export default function ScrollProgress() {
  const progress = useScrollProgress();

  return (
    <div
      className="fixed top-0 left-0 right-0 z-50 h-[3px]"
      aria-hidden="true"
    >
      <div
        className="h-full bg-gradient-to-r from-violet-500 to-cyan-400 transition-none"
        style={{ width: `${progress * 100}%` }}
      />
    </div>
  );
}
