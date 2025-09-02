import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import { AnalyticsProvider } from './contexts/AnalyticsContext';
import { ProjectProvider } from './contexts/ProjectContext';
import './styles/global.css';

const root = ReactDOM.createRoot(document.getElementById('root'));

root.render(
  <React.StrictMode>
    <AnalyticsProvider>
      <ProjectProvider>
        <App />
      </ProjectProvider>
    </AnalyticsProvider>
  </React.StrictMode>
);
