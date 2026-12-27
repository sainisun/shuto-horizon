import './styles.css';
import { GameEngine } from './core/GameEngine';

const engine = new GameEngine();
engine.init().catch((err) => {
  console.error('[ShutoHorizon] Initialization failed:', err);
});
