import './styles.css';
import { GameEngine } from './core/GameEngine';

// Prevent mobile browser text-selection / copy / long-press context menu popups during gameplay
document.addEventListener('contextmenu', (e) => e.preventDefault());
document.addEventListener('selectstart', (e) => {
  const tag = (e.target as HTMLElement | null)?.tagName;
  if (tag !== 'INPUT' && tag !== 'TEXTAREA') e.preventDefault();
});

// Register PWA Service Worker for offline fullscreen app installation
if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('./sw.js').catch(() => {
      // Ignore SW registration failure on unsupported origins
    });
  });
}

const engine = new GameEngine();
engine.init().catch((err) => {
  console.error('[ShutoHorizon] Initialization failed:', err);
});
