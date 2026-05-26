// ════════════════════════════════════════════════════════════
// API CLIENT
// ════════════════════════════════════════════════════════════
// Dünner Wrapper über fetch(). Alle Module nutzen `api` —
// niemand spricht direkt mit fetch(). Das macht es einfach,
// Auth-Header, Error-Handling und Logging zentral zu ändern.
// ════════════════════════════════════════════════════════════

async function request(method, path, body) {
  const opts = {
    method,
    credentials: 'include',     // Session-Cookies mitsenden
    headers: { 'Content-Type': 'application/json' },
  };
  if (body !== undefined) opts.body = JSON.stringify(body);

  const res = await fetch(path, opts);
  const isJson = res.headers.get('content-type')?.includes('application/json');
  const data = isJson ? await res.json() : await res.text();

  if (!res.ok) {
    const err = new Error(data?.error || res.statusText || 'Request failed');
    err.status = res.status;
    err.data = data;
    throw err;
  }
  return data;
}

export const api = {
  get:  (path)        => request('GET',    path),
  post: (path, body)  => request('POST',   path, body),
  put:  (path, body)  => request('PUT',    path, body),
  del:  (path)        => request('DELETE', path),

  // ── Auth ──
  auth: {
    login:  (code, pin) => request('POST', '/api/auth/login', { code, pin }),
    logout: ()          => request('POST', '/api/auth/logout'),
    me:     ()          => request('GET',  '/api/auth/me'),
  },

  // ── Users ──
  users: {
    list:        ()                  => request('GET',    '/api/users'),
    create:      (data)              => request('POST',   '/api/users', data),
    updatePin:   (code, pin)         => request('PUT',    `/api/users/${code}/pin`,    { pin }),
    updateRole:  (code, role)        => request('PUT',    `/api/users/${code}/role`,   { role }),
    setActive:   (code, active)      => request('PUT',    `/api/users/${code}/active`, { active }),
  },
};
