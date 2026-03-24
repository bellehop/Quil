'use client';
import { usePathname, useRouter } from '@/i18n/navigation';
import { useLocale } from 'next-intl';
import { ChevronDown, Globe } from 'lucide-react';
import { useState, useRef, useEffect } from 'react';
import { routing } from '@/i18n/routing'; // Imports your locales automatically
// Simple map for display names
const languageNames: Record<string, string> = {
  en: 'English',
  zh: '中文',
  // Add other names here when you re-enable them (e.g., es: 'Español')
};
export default function LanguageSwitcher() {
  const [isOpen, setIsOpen] = useState(false);
  const router = useRouter();
  const pathname = usePathname();
  const currentLocale = useLocale();
  const dropdownRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  // If you only have 1 locale in routing.ts, we can hide the dropdown entirely
  // or just let it show the single option. Hiding is cleaner.
  const availableLocales = routing.locales;
  
  const switchLanguage = (locale: string) => {
    if (locale === currentLocale) {
      setIsOpen(false);
      return;
    }
    router.push(pathname, { locale });
    setIsOpen(false);
  };
  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        isOpen &&
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node) &&
        buttonRef.current &&
        !buttonRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [isOpen]);
  // Optional: Don't render the switcher at all if there is only 1 language configured
  if (availableLocales.length <= 1) {
    return null; 
  }
  return (
    <div className="relative">
      <button
        ref={buttonRef}
        onClick={() => setIsOpen(!isOpen)}
        className="p-2 rounded-lg bg-surface hover:bg-surface-hover border border-border transition-colors flex items-center gap-1"
        aria-label="Change language"
      >
        <Globe className="w-5 h-5" />
        <ChevronDown className="w-4 h-4" />
      </button>
      {isOpen && (
        <div
          ref={dropdownRef}
          className="absolute right-0 mt-2 w-40 bg-surface rounded-xl border border-border shadow-lg p-2 z-50"
        >
          {availableLocales.map((locale) => (
            <button
              key={locale}
              onClick={() => switchLanguage(locale)}
              className={`w-full text-left px-4 py-2 rounded-lg transition-colors ${
                currentLocale === locale
                  ? 'bg-primary/10 text-primary font-medium'
                  : 'hover:bg-surface-hover text-foreground'
              }`}
            >
              {languageNames[locale] || locale}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}