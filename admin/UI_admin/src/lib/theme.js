const KEY = 'theme'; // 'light' | 'dark'

export function applyTheme(theme){
  const html = document.documentElement;
  if (theme === 'dark') html.classList.add('dark');
  else html.classList.remove('dark');
  localStorage.setItem(KEY, theme);
}

export function initTheme(){
  const saved = localStorage.getItem(KEY);
  const theme = saved || (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
  applyTheme(theme);
  return theme;
}

export function toggleTheme(){
  const cur = localStorage.getItem(KEY) || 'light';
  applyTheme(cur === 'dark' ? 'light' : 'dark');
}
