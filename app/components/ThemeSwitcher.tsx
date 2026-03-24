'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { Moon, Sparkles, Sun } from 'lucide-react';

type Theme = 'brown' | 'slate' | 'cream';

export default function ThemeSwitcher() {
  const [theme, setTheme] = useState<Theme>('slate');
  const [mounted, setMounted] = useState(false);
  const router = useRouter();

  const applyTheme = (newTheme: Theme) => {
    const root = document.documentElement;
    root.classList.remove('theme-slate-dark', 'theme-cream', 'theme-brown');
    if (newTheme === 'slate') root.classList.add('theme-slate-dark');
    if (newTheme === 'cream') root.classList.add('theme-cream');
    if (newTheme === 'brown') root.classList.add('theme-brown');
  };

  useEffect(() => {
    const getCookie = (name: string) => {
      const value = `; ${document.cookie}`;
      const parts = value.split(`; ${name}=`);
      if (parts.length === 2) return parts.pop()?.split(';').shift();
    };
    const savedTheme = getCookie('theme') as Theme | undefined;
    if (savedTheme && ['brown', 'slate', 'cream'].includes(savedTheme)) {
      setTheme(savedTheme);
      applyTheme(savedTheme);
    } else {
      setTheme('slate');
      applyTheme('slate');
    }
    setMounted(true);
  }, []);

  const cycleTheme = () => {
    const themes: Theme[] = ['brown', 'slate', 'cream'];
    const currentIndex = themes.indexOf(theme);
    const nextIndex = (currentIndex + 1) % themes.length;
    const newTheme = themes[nextIndex];

    document.cookie = `theme=${newTheme};path=/;max-age=31536000`;
    applyTheme(newTheme);
    setTheme(newTheme);
    router.refresh();
  };

  const getIcon = () => {
    switch (theme) {
      case 'brown': return <Moon className="w-5 h-5" />;
      case 'slate': return <Sparkles className="w-5 h-5" />;
      case 'cream': return <Sun className="w-5 h-5" />;
    }
  };

  // Return a placeholder of the same size to prevent layout shift
  if (!mounted) {
    return <div className="w-10 h-10" />;
  }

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