// In production the API is on the same origin, so the base URL is empty.
// Set VITE_API_URL only if the API is hosted somewhere else.
const BASE = import.meta.env.VITE_API_URL || '';

async function request(path, options = {}) {
  let res;
  try {
    res = await fetch(`${BASE}/api${path}`, {
      headers: { 'Content-Type': 'application/json' },
      ...options,
    });
  } catch {
    throw new Error('Could not reach the server. Check your connection and try again.');
  }
  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    const err = new Error(data.message || 'Request failed.');
    err.fieldErrors = data.errors || {};
    throw err;
  }
  return data;
}

export const getOptions = () => request('/options');
export const previewEstimate = (payload) =>
  request('/estimate', { method: 'POST', body: JSON.stringify(payload) });
export const submitInquiry = (payload) =>
  request('/inquiries', { method: 'POST', body: JSON.stringify(payload) });
