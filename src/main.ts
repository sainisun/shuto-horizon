import './styles.css';
import { GameEngine } from './core/GameEngine';

// Prevent mobile browser text-selection / copy / long-press context menu popups during gameplay
document.addEventListener('contextmenu', (e) => e.preventDefault());
document.addEventListener('selectstart', (e) => {
  const tag = (e.target as HTMLElement | null)?.tagName;
  if (tag !== 'INPUT' && tag !== 'TEXTAREA') e.preventDefault();
});

// Capture PWA install prompt early before async engine initialization
window.addEventListener('beforeinstallprompt', (e) => {
  e.preventDefault();
  (window as unknown as { __SHUTO_DEFERRED_PROMPT?: Event }).__SHUTO_DEFERRED_PROMPT = e;
});

// Register PWA Service Worker with instant update detection so Android APK / PWA auto-refreshes live updates
if ('serviceWorker' in navigator) {
  let reloading = false;
  const hadController = Boolean(navigator.serviceWorker.controller);

  navigator.serviceWorker.addEventListener('controllerchange', () => {
    if (!hadController || reloading) return;
    reloading = true;
    window.location.reload();
  });

  window.addEventListener('load', () => {
    navigator.serviceWorker
      .register('./sw.js', { updateViaCache: 'none' })
      .then((reg) => {
        void reg.update();
        document.addEventListener('visibilitychange', () => {
          if (document.visibilityState === 'visible') {
            void reg.update();
          }
        });
      })
      .catch(() => {
        // Ignore SW registration failure on unsupported origins
      });
  });
}

const engine = new GameEngine();
engine.init().catch((err) => {
  console.error('[ShutoHorizon] Initialization failed:', err);
});
