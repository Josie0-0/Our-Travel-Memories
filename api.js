// Talks to Firebase over plain HTTPS, so guests don't download the Firebase SDK.
// With no Firebase details in config.js it runs in demo mode (this browser only).
(function () {
  const C = window.CONFIG || {};
  const demo = !(C.apiKey && C.projectId);
  const root = `projects/${C.projectId}/databases/(default)/documents`;
  const base = `https://firestore.googleapis.com/v1/`;

  class ApiError extends Error {
    constructor(status, message) { super(message); this.status = status; }
  }

  async function call(url, options = {}, timeout = 60000) {
    const ctl = new AbortController();
    const timer = setTimeout(() => ctl.abort(), timeout);
    try {
      const res = await fetch(url, { ...options, signal: ctl.signal });
      const body = await res.json().catch(() => null);
      if (!res.ok) {
        const e = (Array.isArray(body) ? body[0] : body)?.error;
        throw new ApiError(res.status, e?.message || `Error ${res.status}`);
      }
      return body;
    } catch (e) {
      if (e instanceof ApiError) throw e;
      throw new ApiError(0, "No connection");
    } finally { clearTimeout(timer); }
  }
  const post = (body, token) => ({
    method: "POST",
    headers: { "Content-Type": "application/json", ...(token && { Authorization: `Bearer ${token}` }) },
    body: JSON.stringify(body),
  });

  // ── Guest ──────────────────────────────────────────────
  function send({ id, photos, name, message }) { // photos: one or two base64 JPEGs
    return call(`${base}${root}:commit?key=${C.apiKey}`, post({
      writes: [{
        update: { name: `${root}/entries/${id}`, fields: { photo: { bytesValue: photos[0] }, ...(photos[1] && { photo2: { bytesValue: photos[1] } }), ...(name && { name: { stringValue: name } }), message: { stringValue: message } } },
        updateTransforms: [{ fieldPath: "createdAt", setToServerValue: "REQUEST_TIME" }],
        currentDocument: { exists: false },
      }],
    }));
  }

  // ── Admin ──────────────────────────────────────────────
  const KEY = "onephoto.admin";
  let session = null;
  try { session = JSON.parse(sessionStorage.getItem(KEY)); } catch {}
  function keep(s) {
    session = s;
    try { s ? sessionStorage.setItem(KEY, JSON.stringify(s)) : sessionStorage.removeItem(KEY); } catch {}
  }
  async function login(email, password) {
    const r = await call(`https://identitytoolkit.googleapis.com/v1/accounts:signInWithPassword?key=${C.apiKey}`,
      post({ email, password, returnSecureToken: true }));
    keep({ token: r.idToken, refresh: r.refreshToken, until: Date.now() + r.expiresIn * 1000 });
  }
  async function token() {
    if (!session) throw new ApiError(401, "Signed out");
    if (Date.now() > session.until - 120000) {
      const r = await call(`https://securetoken.googleapis.com/v1/token?key=${C.apiKey}`,
        post({ grant_type: "refresh_token", refresh_token: session.refresh }));
      keep({ token: r.id_token, refresh: r.refresh_token, until: Date.now() + r.expires_in * 1000 });
    }
    return session.token;
  }
  async function list(after, limit) {
    const rows = await call(`${base}${root}:runQuery`, post({
      structuredQuery: {
        from: [{ collectionId: "entries" }],
        orderBy: [{ field: { fieldPath: "createdAt" }, direction: "DESCENDING" },
                  { field: { fieldPath: "__name__" }, direction: "DESCENDING" }],
        ...(after && { startAt: { before: false, values: [{ timestampValue: after.at }, { referenceValue: `${root}/entries/${after.id}` }] } }),
        limit,
      },
    }, await token()));
    return rows.filter((r) => r.document).map(({ document: d }) => ({
      id: d.name.split("/").pop(),
      photos: [d.fields.photo, d.fields.photo2].filter(Boolean).map((p) => p.bytesValue),
      name: d.fields.name?.stringValue || "",
      message: d.fields.message.stringValue,
      at: d.fields.createdAt.timestampValue,
    }));
  }
  const remove = async (id) => call(`${base}${root}/entries/${id}`,
    { method: "DELETE", headers: { Authorization: `Bearer ${await token()}` } });

  // ── Demo mode ──────────────────────────────────────────
  const DEMO = "onephoto.demo2";
  const all = () => JSON.parse(localStorage.getItem(DEMO) || "[]");
  const demoApi = {
    send: async (e) => localStorage.setItem(DEMO, JSON.stringify([{ ...e, at: new Date().toISOString() }, ...all()].slice(0, 3))),
    login: async () => keep({ token: "demo" }),
    list: async (after) => (after ? [] : all()),
    remove: async (id) => localStorage.setItem(DEMO, JSON.stringify(all().filter((e) => e.id !== id))),
  };

  window.api = { demo, ...(demo ? demoApi : { send, login, list, remove }), signedIn: () => !!session, logout: () => keep(null) };
})();
