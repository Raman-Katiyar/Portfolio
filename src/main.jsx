import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import ErrorBoundary from './components/ErrorBoundary';
import './index.css';

const rootElement = document.getElementById('root');

function renderFatalError(title, message) {
  if (!rootElement) {
    return;
  }

  rootElement.innerHTML = `
    <div style="min-height:100vh;display:flex;align-items:center;justify-content:center;background:#020617;padding:24px;color:#e2e8f0;font-family:Plus Jakarta Sans,sans-serif;">
      <div style="width:100%;max-width:760px;border:1px solid rgba(251,113,133,0.25);background:rgba(251,113,133,0.08);backdrop-filter:blur(18px);border-radius:32px;padding:32px;box-shadow:0 20px 60px rgba(2,6,23,0.45);">
        <p style="margin:0;color:#fecdd3;font-size:12px;font-weight:700;letter-spacing:0.28em;text-transform:uppercase;">${title}</p>
        <h1 style="margin:16px 0 0;font-size:32px;line-height:1.2;color:white;font-family:Space Grotesk,sans-serif;">Page render failed</h1>
        <p style="margin:16px 0 0;font-size:16px;line-height:1.8;color:#ffe4e6;white-space:pre-wrap;">${message}</p>
        <p style="margin:20px 0 0;font-size:14px;line-height:1.8;color:#cbd5e1;">Open browser console and share the shown error text if this keeps happening.</p>
      </div>
    </div>
  `;
}

window.addEventListener('error', (event) => {
  console.error('Window error:', event.error || event.message);
  renderFatalError('Window error', event.error?.message || event.message || 'Unknown error');
});

window.addEventListener('unhandledrejection', (event) => {
  const message = event.reason?.message || String(event.reason || 'Unhandled promise rejection');
  console.error('Unhandled rejection:', event.reason);
  renderFatalError('Unhandled promise rejection', message);
});

ReactDOM.createRoot(rootElement).render(
  <React.StrictMode>
    <ErrorBoundary>
      <App />
    </ErrorBoundary>
  </React.StrictMode>,
);
