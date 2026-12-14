import { Component, type ErrorInfo, type ReactNode } from 'react';
import { AlertTriangle, RotateCcw } from 'lucide-react';

interface RouteErrorBoundaryProps {
  children: ReactNode;
}

interface RouteErrorBoundaryState {
  hasError: boolean;
}

export class RouteErrorBoundary extends Component<
  RouteErrorBoundaryProps,
  RouteErrorBoundaryState
> {
  state: RouteErrorBoundaryState = { hasError: false };

  static getDerivedStateFromError(): RouteErrorBoundaryState {
    return { hasError: true };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error('Route chunk failed to load or render:', error, info);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="route-error-card" role="alert">
          <AlertTriangle size={22} aria-hidden="true" />
          <div>
            <strong>This lesson could not load.</strong>
            <p>
              Check your connection and try again. Your progress and account are safe.
            </p>
          </div>
          <button
            type="button"
            className="btn-primary"
            onClick={() => window.location.reload()}
          >
            <RotateCcw size={14} aria-hidden="true" />
            <span>Retry</span>
          </button>
        </div>
      );
    }
    return this.props.children;
  }
}
