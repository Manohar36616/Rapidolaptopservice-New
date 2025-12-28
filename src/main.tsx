
import React from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.tsx'
import './index.css'
import { GeolocationPrompt } from './components/GeolocationPrompt.tsx'
import { HelmetProvider } from 'react-helmet-async'

// Use createRoot from react-dom/client for React 18
createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <HelmetProvider>
      <App />
      <GeolocationPrompt />
    </HelmetProvider>
  </React.StrictMode>
);
