import { Link } from '@/i18n/navigation';
import HeaderLogo from './HeaderLogo';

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
    <nav className="w-full bg-header border-b border-border shadow-sm relative overflow-hidden">
      {/* Multi‑color hedgehog pattern */}
      <div 
        className="absolute inset-0 mix-blend-overlay"
        style={{
          backgroundImage: `url('/header-pattern-multi.svg')`,
          backgroundSize: '200px 200px',
          backgroundRepeat: 'repeat',
          opacity: 0.08
        }}
      />
      
      {/* Content sits above */}
      <div className="max-w-7xl mx-auto px-4 h-16 flex items-center relative z-10">
        {showLogo && (
          <Link href="/" className="block">
            <div className={`${config.container} flex items-center justify-center overflow-hidden relative bg-header`}>
              <HeaderLogo />
            </div>
          </Link>
        )}
      </div>
    </nav>
  );
}