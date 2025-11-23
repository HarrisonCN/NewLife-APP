import React from 'react';
import { HashRouter, Routes, Route, Navigate } from 'react-router-dom';
import { SystemProvider } from './context/SystemContext';
import { Layout } from './components/Layout';
import { Dashboard } from './pages/Dashboard';
import { SmartHome } from './pages/SmartHome';
import { Vehicle } from './pages/Vehicle';
import { Assistant } from './pages/Assistant';

const App: React.FC = () => {
  return (
    <SystemProvider>
      <HashRouter>
        <Routes>
          <Route path="/" element={<Layout />}>
            <Route index element={<Dashboard />} />
            <Route path="home" element={<SmartHome />} />
            <Route path="vehicle" element={<Vehicle />} />
            <Route path="assistant" element={<Assistant />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Route>
        </Routes>
      </HashRouter>
    </SystemProvider>
  );
};

export default App;