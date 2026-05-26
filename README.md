import React from 'react';
import { modulesForRole } from '../modules.config.js';
import { useAuth } from './AuthContext.jsx';

// ════════════════════════════════════════════════════════════
// SIDEBAR
// ════════════════════════════════════════════════════════════
// Liest die Module aus modules.config.js und filtert sie nach
// der Rolle des angemeldeten Benutzers. Gruppiert sie in
// "Module" und "System".
// ════════════════════════════════════════════════════════════

export default function Sidebar({ activeId, onChange }) {
  const { user, logout } = useAuth();
  const visibleMods = modulesForRole(user.role);

  const moduleGroup = visibleMods.filter(m => m.section === 'modules' || !m.section);
  const systemGroup = visibleMods.filter(m => m.section === 'system');

  return (
    <aside className="w-60 bg-slate-900 flex flex-col shadow-2xl shrink-0">
      {/* Header */}
      <div className="px-5 py-6 border-b border-slate-800">
        <div className="text-xs font-bold text-indigo-400 uppercase tracking-widest mb-1">Victory</div>
        <div className="text-white font-bold text-base uppercase tracking-wide">Kompass</div>
      </div>

      {/* Nav */}
      <nav className="flex-1 px-3 py-4 flex flex-col gap-1 overflow-y-auto">
        <GroupLabel>Module</GroupLabel>
        {moduleGroup.map(m => (
          <NavBtn key={m.id} mod={m} active={activeId === m.id} onClick={() => onChange(m.id)} />
        ))}
        {systemGroup.length > 0 && (
          <>
            <GroupLabel>System</GroupLabel>
            {systemGroup.map(m => (
              <NavBtn key={m.id} mod={m} active={activeId === m.id} onClick={() => onChange(m.id)} />
            ))}
          </>
        )}
      </nav>

      {/* User-Footer */}
      <div className="px-5 py-4 border-t border-slate-800">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-indigo-600 flex items-center justify-center text-white font-bold text-xs">
            {user.code}
          </div>
          <div className="flex-1 min-w-0">
            <div className="text-xs font-bold text-white truncate">{user.fullName || user.code}</div>
            <div className="text-[10px] text-slate-500">{user.code} · {user.role}</div>
          </div>
          <button onClick={logout} title="Abmelden" className="text-slate-500 hover:text-slate-300 text-sm">⏻</button>
        </div>
      </div>
    </aside>
  );
}

function GroupLabel({ children }) {
  return (
    <div className="px-3 pt-5 pb-1 text-[10px] font-bold text-slate-500 uppercase tracking-widest">
      {children}
    </div>
  );
}

function NavBtn({ mod, active, onClick }) {
  return (
    <button onClick={onClick}
      className={'w-full flex items-center gap-3 px-4 py-2.5 rounded-xl text-sm font-semibold transition-all ' +
        (active ? 'bg-indigo-600 text-white' : 'text-slate-400 hover:text-white hover:bg-slate-800')}>
      <span>{mod.icon}</span>{mod.label}
    </button>
  );
}
