import React from 'react';
import { BusinessProvider } from './context/BusinessContext';
import { BusinessManager } from './components/BusinessManager';

export const App: React.FC = () => {
  return (
    <BusinessProvider>
      <BusinessManager />
    </BusinessProvider>
  );
};

export default App;

