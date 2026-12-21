import axios from 'axios';

// Pembungkus Axios untuk semua panggilan ke backend (metode GitBook + Tugas 4).
const BASE = (import.meta.env?.VITE_API_URL || '/api').replace(/\/+$/, '');
const TOKEN_KEY = 'token';

export const tokenStore = {
  get: () => {
    try {
      return localStorage.getItem(TOKEN_KEY);
    } catch {
      return null;
    }
  },
  set: (t) => {
    try {
      localStorage.setItem(TOKEN_KEY, t);
    } catch {
      /* abaikan */
    }
  },
  clear: () => {
    try {
      localStorage.removeItem(TOKEN_KEY);
    } catch {
      /* abaikan */
    }
  },
};

// Dipanggil saat token ditolak server (kedaluwarsa / tidak valid)
let onUnauthorized = () => {};
export function setOnUnauthorized(fn) {
  onUnauthorized = fn;
}

export class ApiError extends Error {
  constructor(status, message, detail) {
    super(message);
    this.status = status;
    this.detail = detail;
  }
}

export const http = axios.create({
  baseURL: BASE,
});

// Request interceptor: menyisipkan header Authorization: Bearer <token>
http.interceptors.request.use((config) => {
  const token = tokenStore.get();
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  config._hadToken = Boolean(token);
  return config;
});

// Response interceptor: menangani 401 (auto-logout) dan menyeragamkan ApiError
http.interceptors.response.use(
  (res) => res,
  (err) => {
    if (!err.response) {
      return Promise.reject(
        new ApiError(
          0,
          'Tidak dapat terhubung ke server. Pastikan backend berjalan.'
        )
      );
    }

    const { status, data } = err.response;
    if (status === 401 && err.config?._hadToken) {
      onUnauthorized();
    }

    const fallbackMessage =
      status === 502 || status === 504
        ? `Tidak dapat terhubung ke server backend (HTTP ${status}). Pastikan backend berjalan di port 3000.`
        : `Terjadi kesalahan (HTTP ${status})`;

    return Promise.reject(
      new ApiError(status, data?.message || fallbackMessage, data?.detail)
    );
  }
);

export async function api(path, { method = 'GET', body } = {}) {
  const res = await http.request({
    url: path,
    method,
    data: body,
    headers: body !== undefined ? { 'Content-Type': 'application/json' } : {},
  });

  if (res.status === 204) return null;
  return res.data;
}

// Menyusun query string dan membuang nilai kosong
export function qs(params) {
  const s = new URLSearchParams();
  for (const [k, v] of Object.entries(params)) {
    if (v !== undefined && v !== null && v !== '') s.set(k, v);
  }
  const str = s.toString();
  return str ? `?${str}` : '';
}
