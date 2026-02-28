'use client';

import { useEffect, useState } from 'react';
import { Moon, Sparkles, Sun } from 'lucide-react';
import { usePathname } from '@/i18n/navigation';

type Theme = 'chocolate' | 'slate' | 'cream';

export default function ThemeSwitcher() {
  const [theme, setTheme] = useState<Theme>('chocolate');
  const pathname = usePathname();

  // Apply theme to html element
  const applyTheme = (newTheme: Theme) => {
    document.documentElement.classList.remove('theme-slate-dark', 'theme-cream');
    if (newTheme === 'slate') document.documentElement.classList.add('theme-slate-dark');
    if (newTheme === 'cream') document.documentElement.classList.add('theme-cream');
  };

  // Load saved theme on mount
  useEffect(() => {
    const saved = localStorage.getItem('theme') as Theme | null;
    if (saved) {
      setTheme(saved);
      applyTheme(saved);
    } else {
      applyTheme('chocolate');
    }
  }, []);

  // Reapply theme on every route change (safety net)
  useEffect(() => {
    applyTheme(theme);
  }, [pathname, theme]);

  const cycleTheme = () => {
    const themes: Theme[] = ['chocolate', 'slate', 'cream'];
    const currentIndex = themes.indexOf(theme);
    const nextIndex = (currentIndex + 1) % themes.length;
    const newTheme = themes[nextIndex];

    setTheme(newTheme);
    localStorage.setItem('theme', newTheme);
    applyTheme(newTheme);
  };

  const getIcon = () => {
    switch (theme) {
      case 'chocolate': return <Moon className="w-5 h-5" />;
      case 'slate': return <Sparkles className="w-5 h-5" />;
      case 'cream': return <Sun className="w-5 h-5" />;
    }
  };

  return (
    <button
      onClick={cycleTheme}
      className="p-2 rounded-lg bg-surface hover:bg-surface-hover border border-border transition-colors"
      aria-label="Switch theme"
    >
      {getIcon()}
    </button>
  );
}