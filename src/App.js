// src/App.tsx
import React from 'react';
import config from './config';

const App = () => {
  return (
    <div className={`app theme-${config.theme}`} style={{ padding: '2rem', fontFamily: 'Arial' }}>
      <header>
        <img src={config.features.customLogo} alt={`${config.companyName} Logo`} style={{ height: '50px' }} />
        <h1>Welcome to {config.companyName}</h1>
      </header>

      {config.features.enableNewDashboard ? (
        <div className="dashboard-new">
          <h2>✨ New Dashboard (Enabled for {config.companyName})</h2>
          <p>This is the new amazing dashboard.</p>
        </div>
      ) : (
        <div className="dashboard-old">
          <h2>📊 Classic Dashboard</h2>
          <p>Stable and reliable.</p>
        </div>
      )}

      {config.features.showBetaButton && (
        <button style={{ padding: '10px 20px', background: '#ffcc00', border: 'none', borderRadius: '4px' }}>
          Try Beta Feature!
        </button>
      )}

      <footer style={{ marginTop: '2rem', fontSize: '0.8rem', color: '#666' }}>
        Built with ❤️ using feature flags and client configs.
      </footer>
    </div>
  );
};

export default App;