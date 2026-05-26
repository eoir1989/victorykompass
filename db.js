import React, { useState } from 'react';
import { useAuth } from './AuthContext.jsx';
import Sidebar from './Sidebar.jsx';
import { findModule, DEFAULT_MODULE_ID } from '../modules.config.js';

// ════════════════════════════════════════════════════════════
// APP SHELL
// ════════════════════════════════════════════════════════════
// Layout nach dem Login: Sidebar links + aktives Modul rechts.
// Welches Modul aktiv ist, wird durch `activeId` bestimmt;
// AppShell weiß nicht, was das Modul tut — es rendert nur seine
// `Component`.
// ════════════════════════════════════════════════════════════

export default function AppShell() {
  const { user } = useAuth();
  const [activeId, setActiveId] = useState(DEFAULT_MODULE_ID);

  const mod = findModule(activeId);
  const Component = mod?.Component;

  return (
    <div className="flex h-screen bg-slate-100 font-sans overflow-hidden">
      <Sidebar activeId={activeId} onChange={setActiveId} />
      <main className="flex-1 overflow-y-auto p-6">
        {Component
          ? <Component user={user} setActiveModule={setActiveId} />
          : <div className="text-slate-400 italic">Modul nicht gefunden.</div>}
      </main>
    </div>
  );
}
