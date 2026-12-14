import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './styles/tokens.css';
import './styles/base.css';
import './styles/animations.css';
import './styles/layout.css';
import './styles/components.css';
import './styles/platform.css';
import './styles/ai-hub.css';
import App from './App';
import { initializeAuth, markPasswordRecoveryPending } from './state/authStore';

async function start() {
  try {
    if (window.sessionStorage.getItem('pm_password_recovery') === '1') {
      markPasswordRecoveryPending();
    }
  } catch {
    // Ignore storage access errors.
  }
  await initializeAuth();
  createRoot(document.getElementById('root')!).render(
    <StrictMode>
      <App />
    </StrictMode>
  );
}

void start();
