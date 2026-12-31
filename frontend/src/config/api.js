/**
 * Backend origin for API calls.
 * Empty REACT_APP_BACKEND_URL means same-origin `/api` (CRA proxy locally).
 */
const rawBackendUrl = process.env.REACT_APP_BACKEND_URL;
export const BACKEND_URL =
  typeof rawBackendUrl === 'string' ? rawBackendUrl.replace(/\/$/, '') : '';
export const API = `${BACKEND_URL}/api`;
