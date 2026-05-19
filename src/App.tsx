import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './contexts/AuthContext';
import LoginPage from './pages/LoginPage';
import ControlPanel from './pages/ControlPanel';
import SimulatorScreen from './pages/SimulatorScreen';
import TabletScreen from './pages/TabletScreen';

function ProtectedRoute({ children }: { children: React.ReactNode }) {
  const { user, loading } = useAuth();
  if (loading) {
    return (
      <div
        className="min-h-screen flex items-center justify-center"
        style={{ background: '#030508', fontFamily: '"JetBrains Mono", monospace' }}
      >
        <div className="flex flex-col items-center gap-4">
          <span className="text-4xl">🏥</span>
          <div className="w-5 h-5 border-2 border-[#00ff88]/30 border-t-[#00ff88] rounded-full animate-spin" />
          <div className="text-[#00ff88]/50 text-xs tracking-[0.3em]">CARGANDO...</div>
        </div>
      </div>
    );
  }
  if (!user) return <Navigate to="/login" replace />;
  return <>{children}</>;
}

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/login" element={<LoginPage />} />
          <Route path="/" element={<ProtectedRoute><ControlPanel /></ProtectedRoute>} />
          <Route path="/simulator" element={<SimulatorScreen />} />
          <Route path="/tablet" element={<TabletScreen />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}
