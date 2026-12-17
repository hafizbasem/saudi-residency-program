import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { AdminMonitor } from './components/AdminMonitor.jsx';
import './boss.css';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <AdminMonitor />
  </StrictMode>
);
