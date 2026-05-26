import React, { createContext, useContext, useEffect, useState } from 'react';
import { api } from './api.js';

// ════════════════════════════════════════════════════════════
// AUTH CONTEXT
// ════════════════════════════════════════════════════════════
// Stellt `user` und Auth-Funktionen global bereit.
// Jedes Modul kann via `useAuth()` zugreifen.
// ════════════════════════════════════════════════════════════

const AuthCtx = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser]       = useState(null);
  const [loading, setLoading] = useState(true);

  // Beim ersten Render prüfen: bin ich noch eingeloggt?
  useEffect(() => {
    api.auth.me()
      .then(setUser)
      .catch(() => setUser(null))
      .finally(() => setLoading(false));
  }, []);

  async function login(code, pin) {
    const u = await api.auth.login(code, pin);
    setUser(u);
    return u;
  }

  async function logout() {
    try { await api.auth.logout(); } catch {}
    setUser(null);
  }

  return (
    <AuthCtx.Provider value={{ user, loading, login, logout }}>
      {children}
    </AuthCtx.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthCtx);
  if (!ctx) throw new Error('useAuth must be inside AuthProvider');
  return ctx;
}
