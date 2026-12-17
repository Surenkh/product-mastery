import { useEffect, useRef, useState } from 'react';
import { BookOpen, X } from 'lucide-react';
import type { Citation } from '../types/course';
import { BOOK_CATALOG } from '../data/curriculum';
import { playPageFlip } from '../utils/soundEngine';

interface CitationListProps {
  citations: Citation[];
}

export function CitationList({ citations }: CitationListProps) {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const [alignRight, setAlignRight] = useState(false);
  const wrapRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (activeIndex === null) return;

    const handlePointerDown = (event: MouseEvent) => {
      if (wrapRef.current && !wrapRef.current.contains(event.target as Node)) {
        setActiveIndex(null);
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setActiveIndex(null);
      }
    };

    // On mobile the citation opens as a fixed bottom sheet; dismiss it when the
    // reader scrolls so it never keeps covering the lesson content.
    const handleScroll = () => {
      if (window.innerWidth <= 767) setActiveIndex(null);
    };

    document.addEventListener('mousedown', handlePointerDown);
    document.addEventListener('keydown', handleKeyDown);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => {
      document.removeEventListener('mousedown', handlePointerDown);
      document.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('scroll', handleScroll);
    };
  }, [activeIndex]);

  if (citations.length === 0) return null;

  const activeCitation = activeIndex !== null ? citations[activeIndex] : null;
  const activeBook = activeCitation ? BOOK_CATALOG[activeCitation.bookId] : null;

  const handleToggle = (idx: number, target: HTMLButtonElement) => {
    playPageFlip();
    if (activeIndex === idx) {
      setActiveIndex(null);
      return;
    }
    const rect = target.getBoundingClientRect();
    const triggerCenter = rect.left + rect.width / 2;
    setAlignRight(triggerCenter > window.innerWidth * 0.52);
    setActiveIndex(idx);
  };

  return (
    <div className="citation-wrap" ref={wrapRef}>
      <div className="citation-pills" role="group" aria-label="Book references">
        <span className="citation-lead" aria-hidden="true">
          <BookOpen size={11} />
          <span>Ref</span>
        </span>
        {citations.map((cite, idx) => {
          const isOpen = activeIndex === idx;
          return (
            <button
              key={`${cite.bookId}-${cite.location}-${idx}`}
              type="button"
              className="citation-pill tabular-nums"
              aria-expanded={isOpen}
              aria-label={`Source ${idx + 1}: ${cite.bookShortTitle}, ${cite.location}`}
              title={`${cite.bookShortTitle} · ${cite.location}`}
              onClick={(event) => handleToggle(idx, event.currentTarget)}
            >
              <span>{idx + 1}</span>
            </button>
          );
        })}
      </div>

      {activeCitation && activeBook && (
        <div
          className="citation-drawer"
          data-align={alignRight ? 'right' : 'left'}
          role="dialog"
          aria-label="Source citation details"
        >
          <div className="citation-drawer-head">
            <span>{activeBook.fullTitle}</span>
            <button
              type="button"
              className="icon-action-btn citation-close-btn"
              aria-label="Close source details"
              onClick={() => setActiveIndex(null)}
            >
              <X size={13} aria-hidden="true" />
            </button>
          </div>
          <div>
            <strong>{activeBook.author}</strong> · {activeCitation.location} ·{' '}
            <span style={{ color: 'var(--color-ink-muted)' }}>
              Books/{activeBook.filename} ({activeBook.pages} pp.)
            </span>
          </div>
        </div>
      )}
    </div>
  );
}
