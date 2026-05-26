import React, { useState } from 'react';
import { useAuth } from './AuthContext.jsx';

export default function Login() {
  const { login } = useAuth();
  const [code, setCode] = useState('');
  const [pin, setPin]   = useState('');
  const [err, setErr]   = useState('');
  const [busy, setBusy] = useState(false);

  async function go() {
    if (code.length !== 3 || pin.length !== 4) {
      setErr('Bitte 3 Buchstaben und 4 Ziffern eingeben.');
      return;
    }
    setBusy(true); setErr('');
    try {
      await login(code.toUpperCase(), pin);
    } catch (e) {
      setErr(e.data?.error || 'Anmeldung fehlgeschlagen');
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="min-h-screen bg-slate-900 flex items-center justify-center p-4 font-sans">
      <div className="bg-white rounded-2xl p-8 w-full max-w-sm shadow-2xl">
        <div className="text-center mb-6">
          <div className="text-5xl mb-2">🧭</div>
          <h1 className="text-xl font-bold text-slate-800">Victory Kompass</h1>
          <p className="text-xs text-slate-400 mt-1">Hotels Therme Erding</p>
        </div>

        <div className="mb-4">
          <label className="block text-[10px] font-bold uppercase tracking-widest text-slate-500 mb-1.5">Benutzerkürzel</label>
          <input value={code} maxLength={3} placeholder="ABC"
            onChange={e => { setCode(e.target.value.toUpperCase().slice(0,3)); setErr(''); }}
            onKeyDown={e => e.key === 'Enter' && go()}
            className="w-full border-2 border-slate-200 rounded-lg px-3 py-3 text-center text-2xl font-bold tracking-[0.4em] focus:outline-none focus:border-indigo-500"
          />
        </div>

        <div className="mb-4">
          <label className="block text-[10px] font-bold uppercase tracking-widest text-slate-500 mb-1.5">PIN</label>
          <input type="password" value={pin} maxLength={4} inputMode="numeric" placeholder="••••"
            onChange={e => { setPin(e.target.value.replace(/\D/g,'').slice(0,4)); setErr(''); }}
            onKeyDown={e => e.key === 'Enter' && go()}
            className="w-full border-2 border-slate-200 rounded-lg px-3 py-3 text-center text-2xl font-bold tracking-[0.8em] focus:outline-none focus:border-indigo-500"
          />
        </div>

        {err && <p className="text-red-500 text-xs text-center mb-3">{err}</p>}

        <button onClick={go} disabled={busy}
          className="w-full bg-indigo-600 hover:bg-indigo-700 disabled:bg-slate-300 text-white font-bold py-3 rounded-lg transition-colors">
          {busy ? '…' : 'Anmelden →'}
        </button>

        <p className="text-[11px] text-slate-400 text-center mt-4">
          Standard-Admin: <span className="font-mono">ADM / 1234</span>
        </p>
      </div>
    </div>
  );
}
