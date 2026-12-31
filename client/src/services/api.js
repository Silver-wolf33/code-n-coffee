// All calls to our Express API go through here.
// Leave VITE_API_URL empty when the API and website share one address.
const BASE = (import.meta.env.VITE_API_URL || '').replace(/\/$/, '');

export async function apiRequest(path, { body, signal, timeout = 20000 } = {}) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeout);
  signal?.addEventListener('abort', () => controller.abort());

  try {
    const response = await fetch(`${BASE}${path}`, {
      method: body ? 'POST' : 'GET',
      headers: body ? { 'Content-Type': 'application/json' } : undefined,
      body: body ? JSON.stringify(body) : undefined,
      signal: controller.signal,
    });
    const json = await response.json().catch(() => null);

    if (!response.ok || !json?.ok) {
      const error = new Error(json?.message || 'The server is unavailable. Please try again later.');
      error.fields = json?.errors;
      throw error;
    }
    return json;
  } catch (error) {
    if (error.name === 'AbortError' && !signal?.aborted) {
      throw new Error('The server took too long to respond. Please try again.');
    }
    if (error instanceof TypeError) {
      throw new Error('Could not reach the server. Check your connection and try again.');
    }
    throw error;
  } finally {
    clearTimeout(timer);
  }
}

export const sendContactMessage = (message) => apiRequest('/api/contact', { body: message });
