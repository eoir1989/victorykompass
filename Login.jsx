import React from 'react';

export default function DashboardView({ user }) {
  const now = new Date();
  const wd = now.toLocaleDateString('de-DE', { weekday: 'long' });
  const dt = now.toLocaleDateString('de-DE', { day: 'numeric', month: 'long', year: 'numeric' });
  const hr = now.getHours();
  const greet = hr < 11 ? 'Guten Morgen' : hr < 18 ? 'Guten Tag' : 'Guten Abend';

  return (
    <div className="max-w-6xl mx-auto">
      <div className="bg-gradient-to-r from-slate-800 via-slate-900 to-indigo-900 rounded-2xl px-7 py-6 mb-6 shadow-lg flex flex-col md:flex-row md:items-center md:justify-between gap-3">
        <div>
          <div className="text-xs font-bold text-indigo-300 uppercase tracking-widest mb-1">Victory Kompass</div>
          <h1 className="text-2xl md:text-3xl font-bold text-white">{greet}, {user.fullName || user.code}</h1>
        </div>
        <div className="text-right">
          <div className="text-sm text-indigo-200 capitalize">{wd}</div>
          <div className="text-lg font-semibold text-white">{dt}</div>
        </div>
      </div>

      <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-7">
        <h2 className="text-sm font-bold uppercase tracking-widest text-slate-500 mb-3">Phase 1 — Esqueleto</h2>
        <p className="text-sm text-slate-600 leading-relaxed">
          Das zentrale Gerüst (Login, Sidebar, Module-Registry, Backend mit Auth/Users)
          läuft. Die Module <strong>Daily</strong> und <strong>Logbuch</strong> sind
          als Platzhalter eingebunden — sie zeigen, dass das Routing funktioniert.
        </p>
        <p className="text-xs text-slate-400 mt-3">
          Nächste Schritte: Logbuch migrieren, dann Daily-Modul aufbauen.
        </p>
      </div>
    </div>
  );
}
