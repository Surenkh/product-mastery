import { BookOpen, Cpu, ListTree, Zap } from 'lucide-react';

type MobileNavPath = 'course' | 'ai' | 'arena';

interface MobileBottomNavProps {
  activePath: MobileNavPath | null;
  drawerOpen: boolean;
  mapLabel: 'Map' | 'Tracks';
  onOpenCourse: () => void;
  onOpenAiHub: () => void;
  onOpenArena: () => void;
  onOpenDrawer: () => void;
}

export function MobileBottomNav({
  activePath,
  drawerOpen,
  mapLabel,
  onOpenCourse,
  onOpenAiHub,
  onOpenArena,
  onOpenDrawer,
}: MobileBottomNavProps) {
  return (
    <nav className="mobile-bottom-nav" aria-label="Primary mobile navigation">
      <button
        type="button"
        className="mobile-bottom-tab"
        data-path="course"
        data-active={activePath === 'course' ? 'true' : undefined}
        aria-current={activePath === 'course' ? 'page' : undefined}
        onClick={onOpenCourse}
      >
        <BookOpen size={18} aria-hidden="true" />
        <span>Course</span>
      </button>
      <button
        type="button"
        className="mobile-bottom-tab"
        data-path="ai"
        data-active={activePath === 'ai' ? 'true' : undefined}
        aria-current={activePath === 'ai' ? 'page' : undefined}
        onClick={onOpenAiHub}
      >
        <Cpu size={18} aria-hidden="true" />
        <span>AI Hub</span>
      </button>
      <button
        type="button"
        className="mobile-bottom-tab"
        data-path="arena"
        data-active={activePath === 'arena' ? 'true' : undefined}
        aria-current={activePath === 'arena' ? 'page' : undefined}
        onClick={onOpenArena}
      >
        <Zap size={18} aria-hidden="true" />
        <span>Arena</span>
      </button>
      <button
        type="button"
        className="mobile-bottom-tab"
        data-path="map"
        data-active={drawerOpen ? 'true' : undefined}
        aria-expanded={drawerOpen}
        onClick={onOpenDrawer}
      >
        <ListTree size={18} aria-hidden="true" />
        <span>{mapLabel}</span>
      </button>
    </nav>
  );
}
