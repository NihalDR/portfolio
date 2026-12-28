import React, { useEffect, useState } from 'react';
import { Moon, Sun } from 'lucide-react';

type Theme = 'dark' | 'light';

const readInitialTheme = (): Theme => {
  if (typeof document !== 'undefined') {
    const attr = document.documentElement.getAttribute('data-theme');
    if (attr === 'light' || attr === 'dark') return attr;
  }
  return 'dark';
};

const ThemeToggle: React.FC = () => {
  const [theme, setTheme] = useState<Theme>(readInitialTheme);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    document.documentElement.style.colorScheme = theme;
    try {
      localStorage.setItem('portfolio-theme-v2', theme);
    } catch {
      // Ignore storage access errors
    }
    const meta = document.getElementById('meta-theme-color');
    if (meta) {
      meta.setAttribute('content', theme === 'light' ? '#F0F3F8' : '#050608');
    }
  }, [theme]);

  const toggle = () => setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} appearance`}
      title={`Switch to ${theme === 'dark' ? 'light' : 'dark'} appearance`}
      className="lg-chrome lg-rim inline-flex h-10 w-10 items-center justify-center rounded-full text-ink transition-[transform,opacity] duration-200 hover:scale-105 active:scale-95"
    >
      {theme === 'dark' ? (
        <Sun size={16} strokeWidth={1.85} aria-hidden="true" />
      ) : (
        <Moon size={16} strokeWidth={1.85} aria-hidden="true" />
      )}
    </button>
  );
};

export default ThemeToggle;
