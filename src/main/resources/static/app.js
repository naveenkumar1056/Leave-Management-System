/**
 * app.js — Shared utilities for the LeaveFlow static frontend
 * All pages include this script before their own inline scripts.
 */

/* ─────────────────────────────────────────
   Session helpers
───────────────────────────────────────── */

/** Get the logged-in user from sessionStorage (or null). */
function getUser() {
  return JSON.parse(sessionStorage.getItem('lms_user') || 'null');
}

/** Redirect to the appropriate dashboard, or login if not authenticated.
 *  @param {string|null} expectedRole - 'EMPLOYEE', 'ADMIN', or null (any authenticated)
 */
function requireAuth(expectedRole) {
  const user = getUser();
  if (!user) {
    window.location.href = 'login.html';
    return;
  }
  if (expectedRole && user.role !== expectedRole) {
    // Wrong role — redirect to their correct page
    window.location.href = user.role === 'ADMIN' ? 'admin-dashboard.html' : 'employee-dashboard.html';
  }
}

/** Log the user out and redirect to login. */
function logout() {
  sessionStorage.removeItem('lms_user');
  window.location.href = 'login.html';
}

/* ─────────────────────────────────────────
   Fetch API wrapper
───────────────────────────────────────── */

/**
 * Wrapper around fetch that:
 *  - Always sends JSON content-type
 *  - Throws on non-2xx responses with the server message
 *  @param {string} url
 *  @param {RequestInit} [options]
 *  @returns {Promise<any>}
 */
async function apiFetch(url, options = {}) {
  const defaults = {
    credentials: 'same-origin',
    headers: { 'Content-Type': 'application/json', ...(options.headers || {}) }
  };
  const config = { ...defaults, ...options, headers: { ...defaults.headers, ...(options.headers || {}) } };

  const res  = await fetch(url, config);
  let data;
  try { data = await res.json(); } catch { data = {}; }

  if (!res.ok) {
    if (res.status === 401) {
      // Session expired or missing cookie - clear local state and force re-login
      sessionStorage.removeItem('lms_user');
      window.location.href = 'login.html';
      return;
    }
    throw new Error(data.message || `Request failed (${res.status})`);
  }
  return data;
}

/* ─────────────────────────────────────────
   Alert helpers
───────────────────────────────────────── */

/**
 * Render an alert inside a container element.
 * @param {string} containerId
 * @param {'success'|'error'|'info'} type
 * @param {string} message
 */
function showAlert(containerId, type, message) {
  const el = document.getElementById(containerId);
  if (!el) return;
  el.innerHTML = `<div class="alert alert-${type}" role="alert">${message}</div>`;
}

/** Clear the alert container. */
function clearAlert(containerId) {
  const el = document.getElementById(containerId);
  if (el) el.innerHTML = '';
}

/* ─────────────────────────────────────────
   Date formatting
───────────────────────────────────────── */

/**
 * Format a date string or array [yyyy,mm,dd] to a readable string.
 * @param {string|number[]} date
 * @returns {string}
 */
function formatDate(date) {
  if (!date) return '—';
  let d;
  if (Array.isArray(date)) {
    // Spring returns LocalDate as [year, month, day]
    d = new Date(date[0], date[1] - 1, date[2]);
  } else {
    d = new Date(date);
  }
  return d.toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' });
}
