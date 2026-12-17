import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BossPortal } from './components/BossPortal.jsx';
import './boss.css';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BossPortal />
  </StrictMode>
);
