import { Link } from '@/i18n/navigation';
import HeaderLogo from './HeaderLogo';
import ThemeSwitcher from './ThemeSwitcher';
import ShareButton from './ShareButton';
import MobileSearchOverlay from './MobileSearchOverlay';
import LanguageSwitcher from './LanguageSwitcher'; // new import
import { Suspense } from 'react';

interface HeaderBarProps {
  logoSize?: 'sm' | 'md' | 'lg';
  showLogo?: boolean;
}

export default function HeaderBar({ logoSize = 'lg', showLogo = true }: HeaderBarProps) {
  const sizeConfig = {
    sm: { container: 'w-48 h-12' },
    md: { container: 'w-56 h-14' },
    lg: { container: 'w-64 h-16' },
  };
  const config = sizeConfig[logoSize];

  return (
    <nav className="w-full bg-header border-b border-border shadow-sm relative">
      {/* Multi‑color hedgehog pattern */}
      <div 
        className="absolute inset-0 mix-blend-overlay overflow-hidden"
        style={{
          backgroundImage: `url('/header-pattern-multi.svg')`,
          backgroundSize: '200px 200px',
          backgroundRepeat: 'repeat',
          opacity: 0.08
        }}
      />
      
      <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between relative z-10">
        <div className="flex items-center gap-4">
          {showLogo && (
            <Link href="/" className="block">
              <div className={`${config.container} flex items-center justify-center overflow-hidden relative bg-header`}>
                <HeaderLogo />
              </div>
            </Link>
          )}
        </div>
        <div className="flex items-center gap-2 sm:gap-4">
          {/* 
            Wrap MobileSearchOverlay in Suspense because it uses useSearchParams.
            The fallback prevents layout shift while the client-side component loads.
          */}
          <Suspense fallback={<div className="w-10 h-10" />}>
            <MobileSearchOverlay />
          </Suspense>
          <ShareButton />
          <LanguageSwitcher />   {/* new – language switcher */}
          <ThemeSwitcher />
        </div>
      </div>
    </nav>
  );
}