import { memo, useEffect, useRef } from 'react';

interface ReadingProgressBarProps {
  /** Changes whenever the active lesson or content changes so scroll height is re-measured. */
  resetKey: string;
}

/**
 * Zero-re-render GPU-composited reading progress hairline.
 * Updates `transform: scaleX(...)` directly via a ref inside `requestAnimationFrame`
 * so scrolling never triggers React reconciliation in `App` or sibling views.
 */
export const ReadingProgressBar = memo(function ReadingProgressBar({
  resetKey,
}: ReadingProgressBarProps) {
  const barRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let rafId = 0;

    const applyProgress = () => {
      rafId = 0;
      const bar = barRef.current;
      if (!bar) return;
      const doc = document.documentElement;
      const maxScroll = doc.scrollHeight - window.innerHeight;
      const ratio = maxScroll <= 0 ? 0 : Math.min(1, Math.max(0, window.scrollY / maxScroll));
      bar.style.transform = `scaleX(${ratio})`;
    };

    const scheduleUpdate = () => {
      if (rafId !== 0) return;
      rafId = window.requestAnimationFrame(applyProgress);
    };

    applyProgress();
    window.addEventListener('scroll', scheduleUpdate, { passive: true });
    window.addEventListener('resize', scheduleUpdate, { passive: true });

    return () => {
      if (rafId !== 0) {
        window.cancelAnimationFrame(rafId);
      }
      window.removeEventListener('scroll', scheduleUpdate);
      window.removeEventListener('resize', scheduleUpdate);
    };
  }, [resetKey]);

  return (
    <div
      ref={barRef}
      className="reading-progress-bar"
      style={{ transform: 'scaleX(0)' }}
      aria-hidden="true"
    />
  );
});
