import React from 'react';
import ReactDOM from 'react-dom/client';
import { AppContent } from './App';
import { CartProvider } from './context/CartContext';
import { BusinessProvider } from './context/BusinessContext';
import './index.css';

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <BusinessProvider>
      <CartProvider>
        <AppContent />
      </CartProvider>
    </BusinessProvider>
  </React.StrictMode>
);
