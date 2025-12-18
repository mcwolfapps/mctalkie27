
import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App.tsx'; // Importante: Incluir extensión .tsx para GitHub Pages

// Registro del Service Worker para soporte PWA
if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    // Usamos ruta relativa para que funcione en subdirectorios
    navigator.serviceWorker.register('./sw.js', { scope: './' })
      .then(reg => console.log('TALKIE-CM: Service Worker Activo'))
      .catch(err => console.error('TALKIE-CM: Error SW', err));
  });
}

const rootElement = document.getElementById('root');
if (rootElement) {
  const root = ReactDOM.createRoot(rootElement);
  root.render(
    <React.StrictMode>
      <App />
    </React.StrictMode>
  );
}
