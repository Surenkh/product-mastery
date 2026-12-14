import { createPortal } from 'react-dom';
import { AlertTriangle, RotateCcw } from 'lucide-react';

interface SyncErrorBannerProps {
  message: string | null;
  onRetry: () => void;
}

export function SyncErrorBanner({ message, onRetry }: SyncErrorBannerProps) {
  if (!message) return null;
  return createPortal(
    <div className="sync-error-banner" role="alert" aria-live="assertive">
      <AlertTriangle size={17} aria-hidden="true" />
      <div className="sync-error-copy">
        <strong>Cloud sync paused</strong>
        <span>{message} Your work is still saved on this device.</span>
      </div>
      <button type="button" className="sync-error-retry" onClick={onRetry}>
        <RotateCcw size={14} aria-hidden="true" />
        <span>Retry</span>
      </button>
    </div>,
    document.body
  );
}
