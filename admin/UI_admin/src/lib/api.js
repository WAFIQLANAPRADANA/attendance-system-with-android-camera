import axios from 'axios';

const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || '/api',
});

api.interceptors.request.use((cfg) => {
  const t = localStorage.getItem('auth_token');
  if (t) cfg.headers.Authorization = `Bearer ${t}`;
  return cfg;
});

// aktifkan mock kalau diminta
if (import.meta.env.VITE_USE_MOCK === 'true') {
  import('../mock/server').then(({ initMockServer }) => initMockServer(api));
}

export default api;
