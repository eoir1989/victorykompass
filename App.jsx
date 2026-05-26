import React from 'react';

export default function LogbuchView() {
  return (
    <div className="max-w-3xl mx-auto bg-white rounded-2xl shadow-sm border border-slate-100 p-12 text-center">
      <div className="text-6xl mb-4">📒</div>
      <h2 className="text-xl font-bold text-slate-800 mb-2">Logbuch-Modul</h2>
      <p className="text-sm text-slate-500">Platzhalter — wird in Phase 2 integriert.</p>
      <p className="text-xs text-slate-400 mt-4 italic">
        Manifest: <code className="bg-slate-100 px-1 rounded">src/modules/logbuch/index.jsx</code>
      </p>
    </div>
  );
}
