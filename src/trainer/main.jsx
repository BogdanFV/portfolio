import React from 'react';
import ReactDOM from 'react-dom/client';
import TrainerApp from './TrainerApp';

if (import.meta.env.PROD && 'serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register(`${import.meta.env.BASE_URL}trainer-sw.js`).catch(() => {});
  });
}

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <TrainerApp />
  </React.StrictMode>,
);
