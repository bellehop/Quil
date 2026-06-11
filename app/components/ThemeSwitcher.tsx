'use client';
import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { Moon, Sparkles, Sun } from 'lucide-react';
type Theme = 'brown' | 'slate' | 'cream';
export default function ThemeSwitcher({ initialTheme = 'slate' }: { initialTheme?: Theme }) {
  const [theme, setTheme] = useState<Theme>(initialTheme);
  const router = useRouter();
  const applyTheme = (newTheme: Theme) => {
    const root = document.documentElement;
    root.classList.remove('theme-slate-dark', 'theme-cream', 'theme-brown');
    if (newTheme === 'slate') root.classList.add('theme-slate-dark');
    if (newTheme === 'cream') root.classList.add('theme-cream');
    if (newTheme === 'brown') root.classList.add('theme-brown');
  };
  useEffect(() => {
    applyTheme(theme);
  }, [theme]);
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