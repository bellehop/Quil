import { Link } from '@/i18n/navigation';
import HeaderLogo from './HeaderLogo';
import ThemeSwitcher from './ThemeSwitcher';
import ShareButton from './ShareButton';
import MobileSearchOverlay from './MobileSearchOverlay';
import LanguageSwitcher from './LanguageSwitcher';
import { Suspense } from 'react';
interface HeaderBarProps {
  logoSize?: 'sm' | 'md' | 'lg';
  showLogo?: boolean;
}
export default function HeaderBar({ logoSize = 'lg', showLogo = true }: HeaderBarProps) {
  const sizeConfig = {
    // FIX: Made logo widths responsive. Smaller on mobile, larger on sm screens and up.
    sm: { container: 'w-32 sm:w-48 h-10 sm:h-12' },
    md: { container: 'w-40 sm:w-56 h-10 sm:h-14' },
    lg: { container: 'w-44 sm:w-64 h-12 sm:h-16' },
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
      {/* FIX: Slightly reduced mobile horizontal padding (px-3) and made height responsive (h-14 sm:h-16) */}
      <div className="max-w-7xl mx-auto px-3 sm:px-4 h-14 sm:h-16 flex items-center justify-between relative z-10">
        
        {/* FIX: Added min-w-0 to allow the logo container to shrink if needed */}
        <div className="flex items-center gap-2 sm:gap-4 min-w-0">
          {showLogo && (
            <Link href="/" className="block">
              <div className={`${config.container} flex items-center justify-center overflow-hidden relative bg-header`}>
                <HeaderLogo />
              </div>
            </Link>
          )}
        </div>
        
        {/* FIX: Tightened mobile gap (gap-1.5 sm:gap-4) and added flex-shrink-0 so buttons don't crush */}
        <div className="flex items-center gap-1.5 sm:gap-4 flex-shrink-0">
          {/*
            Wrap MobileSearchOverlay in Suspense because it uses useSearchParams.
            The fallback prevents layout shift while the client-side component loads.
          */}
          <Suspense fallback={<div className="w-8 h-8 sm:w-10 sm:h-10" />}>
            <MobileSearchOverlay />
          </Suspense>
          <ShareButton />
          <LanguageSwitcher />
          <ThemeSwitcher />
        </div>
      </div>
    </nav>
  );
}