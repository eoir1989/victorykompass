import React from 'react';
import { AuthProvider, useAuth } from './core/AuthContext.jsx';
import Login from './core/Login.jsx';
import AppShell from './core/AppShell.jsx';

// Root-Komponente. AuthProvider stellt den Auth-Zustand global bereit;
// Inner entscheidet, ob Login oder AppShell gezeigt wird.
function Inner() {
  const { user, loading } = useAuth();
  if (loading) return <FullScreenLoader />;
  if (!user)   return <Login />;
  return <AppShell />;
}

function FullScreenLoader() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-100">
      <div className="text-slate-500 text-sm">Lade…</div>
    </div>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <Inner />
    </AuthProvider>
  );
}
