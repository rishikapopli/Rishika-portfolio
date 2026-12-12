import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { Analytics } from '@vercel/analytics/react';
import App from './App';
import './styles/global.css';
import './styles/editorial.css';
import './styles/mag/index.css';
import { completeSignIn } from './pages/oddments/spotify/auth';
import './styles/mobile.css';

// if Spotify has just sent the visitor back, deal with that before the router reads the address
completeSignIn();

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
    <Analytics />
  </StrictMode>,
);
