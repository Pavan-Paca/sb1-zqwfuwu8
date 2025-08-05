import React from 'react';
import { Dashboard } from './components/Dashboard';
import { ThemeProvider } from './contexts/ThemeContext';
import toast, { Toaster } from 'react-hot-toast';

function App() {
  return (
    <ThemeProvider>
      <div className="App">
        <Dashboard />
        <Toaster 
          position="top-right"
          toastOptions={{
            duration: 4000,
            style: {
              background: 'var(--color-neutral-50)',
              color: 'var(--color-neutral-900)',
              border: '1px solid var(--color-neutral-200)',
            },
          }}
        />
      </div>
    </ThemeProvider>
  );
}

export default App;