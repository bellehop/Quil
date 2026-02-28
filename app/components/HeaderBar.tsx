import { Link } from '@/i18n/navigation';
import HeaderLogo from './HeaderLogo';
import ThemeSwitcher from './ThemeSwitcher';
import ShareButton from './ShareButton';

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

  // Removed overflow-hidden so dropdown can overlap content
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
      
      {/* Content sits above */}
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
        <div className="flex items-center gap-4">
          <ShareButton />
          <ThemeSwitcher />
        </div>
      </div>
    </nav>
  );
}