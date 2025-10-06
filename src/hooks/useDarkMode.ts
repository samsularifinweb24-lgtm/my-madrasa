import { useEffect, useState } from 'react';

export function useDarkMode() {
  const [isDark, setIsDark] = useState<boolean>(() => {
    try {
      const v = localStorage.getItem('madrasa-dark');
      if (v) return v === '1';
      return window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
    } catch (error) {
      console.error('Error reading dark mode from localStorage', error);
      return false;
    }
  });

  useEffect(() => {
    const root = document.documentElement;
    if (isDark) root.classList.add('dark');
    else root.classList.remove('dark');

    try {
      localStorage.setItem('madrasa-dark', isDark ? '1' : '0');
    } catch (error) {
      console.error('Error saving dark mode to localStorage', error);
    }
  }, [isDark]);

  return { isDark, setIsDark };
}

