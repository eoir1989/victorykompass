import React, { useEffect, useState } from 'react';
import { api } from '../../core/api.js';

export default function UsersView() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [showAdd, setShowAdd] = useState(false);

  async function reload() {
    setLoading(true); setError('');
    try {
      setUsers(await api.users.list());
    } catch (e) {
      setError(e.data?.error || 'Laden fehlgeschlagen');
    } finally {
      setLoading(false);
    }
  }
  useEffect(() => { reload(); }, []);

  async function toggleActive(u) {
    try {
      await api.users.setActive(u.code, !u.active);
      reload();
    } catch (e) {
      alert(e.data?.error || 'Fehler');
    }
  }

  async function changeRole(u, role) {
    try {
      await api.users.updateRole(u.code, role);
      reload();
    } catch (e) {
      alert(e.data?.error || 'Fehler');
    }
  }

  async function resetPin(u) {
    const pin = prompt(`Neue PIN für ${u.code} (4 Ziffern):`);
    if (!pin) return;
    try {
      await api.users.updatePin(u.code, pin);
      alert('PIN geändert');
    } catch (e) {
      alert(e.data?.error || 'Fehler');
    }
  }

  return (
    <div className="max-w-4xl mx-auto">
      <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
        <div className="px-7 py-5 border-b border-slate-100 flex items-center justify-between">
          <div>
            <h2 className="text-xl font-bold text-slate-800 flex items-center gap-2"><span>👥</span>Benutzerverwaltung</h2>
            <p className="text-xs text-slate-500 mt-0.5">{users.length} Benutzer</p>
          </div>
          <button onClick={() => setShowAdd(true)}
            className="bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-bold px-4 py-2 rounded-lg">
            + Benutzer anlegen
          </button>
        </div>

        {loading && <div className="p-8 text-center text-slate-400 text-sm">Lade…</div>}
        {error   && <div className="p-4 bg-red-50 border-b border-red-200 text-red-700 text-sm">{error}</div>}

        {!loading && (
          <table className="w-full text-sm">
            <thead className="bg-slate-50 text-[10px] font-bold text-slate-500 uppercase tracking-widest">
              <tr>
                <th className="text-left px-5 py-3">Kürzel</th>
                <th className="text-left px-5 py-3">Name</th>
                <th className="text-left px-5 py-3">Rolle</th>
                <th className="text-left px-5 py-3">Aktiv</th>
                <th className="text-right px-5 py-3">Aktionen</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {users.map(u => (
                <tr key={u.code} className="hover:bg-slate-50">
                  <td className="px-5 py-3 font-mono font-bold text-slate-800">{u.code}</td>
                  <td className="px-5 py-3 text-slate-700">{u.fullName || '—'}</td>
                  <td className="px-5 py-3">
                    <select value={u.role} onChange={e => changeRole(u, e.target.value)}
                      className="border border-slate-200 rounded px-2 py-1 text-xs">
                      <option value="normal">normal</option>
                      <option value="editor">editor</option>
                      <option value="admin">admin</option>
                    </select>
                  </td>
                  <td className="px-5 py-3">
                    <button onClick={() => toggleActive(u)}
                      className={'text-xs font-bold px-2 py-1 rounded ' +
                        (u.active ? 'bg-emerald-100 text-emerald-700' : 'bg-slate-200 text-slate-500')}>
                      {u.active ? 'aktiv' : 'inaktiv'}
                    </button>
                  </td>
                  <td className="px-5 py-3 text-right">
                    <button onClick={() => resetPin(u)} className="text-xs font-semibold text-slate-500 hover:text-slate-800">PIN zurücksetzen</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>

      {showAdd && <AddUserModal onClose={() => setShowAdd(false)} onCreated={() => { setShowAdd(false); reload(); }} />}
    </div>
  );
}

function AddUserModal({ onClose, onCreated }) {
  const [code, setCode]   = useState('');
  const [pin, setPin]     = useState('');
  const [name, setName]   = useState('');
  const [role, setRole]   = useState('normal');
  const [err, setErr]     = useState('');

  async function save() {
    setErr('');
    try {
      await api.users.create({ code: code.toUpperCase(), pin, fullName: name, role });
      onCreated();
    } catch (e) {
      setErr(e.data?.error || 'Fehler');
    }
  }

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50" onClick={onClose}>
      <div className="bg-white rounded-2xl w-full max-w-sm" onClick={e => e.stopPropagation()}>
        <div className="px-6 py-4 border-b border-slate-100">
          <h3 className="text-lg font-bold text-slate-800">Neuer Benutzer</h3>
        </div>
        <div className="p-6 space-y-3">
          <div>
            <label className="block text-[10px] font-bold uppercase tracking-widest text-slate-500 mb-1">Kürzel (3)</label>
            <input value={code} maxLength={3} onChange={e => setCode(e.target.value.toUpperCase().slice(0,3))}
              className="w-full border border-slate-200 rounded-lg px-3 py-2 font-mono uppercase" />
          </div>
          <div>
            <label className="block text-[10px] font-bold uppercase tracking-widest text-slate-500 mb-1">PIN (4)</label>
            <input value={pin} maxLength={4} inputMode="numeric"
              onChange={e => setPin(e.target.value.replace(/\D/g,'').slice(0,4))}
              className="w-full border border-slate-200 rounded-lg px-3 py-2 font-mono" />
          </div>
          <div>
            <label className="block text-[10px] font-bold uppercase tracking-widest text-slate-500 mb-1">Voller Name</label>
            <input value={name} onChange={e => setName(e.target.value)}
              className="w-full border border-slate-200 rounded-lg px-3 py-2" />
          </div>
          <div>
            <label className="block text-[10px] font-bold uppercase tracking-widest text-slate-500 mb-1">Rolle</label>
            <select value={role} onChange={e => setRole(e.target.value)}
              className="w-full border border-slate-200 rounded-lg px-3 py-2">
              <option value="normal">normal</option>
              <option value="editor">editor</option>
              <option value="admin">admin</option>
            </select>
          </div>
          {err && <p className="text-red-500 text-xs">{err}</p>}
        </div>
        <div className="px-6 py-4 border-t border-slate-100 flex justify-end gap-2">
          <button onClick={onClose} className="text-sm font-semibold text-slate-500 hover:bg-slate-100 px-4 py-2 rounded-lg">Abbrechen</button>
          <button onClick={save} className="bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-bold px-4 py-2 rounded-lg">Anlegen</button>
        </div>
      </div>
    </div>
  );
}
