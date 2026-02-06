import Link from "next/link"
import HeaderLogo from "./HeaderLogo"

interface HeaderBarProps {
  logoSize?: 'sm' | 'md' | 'lg'
  showLogo?: boolean
}

export default function HeaderBar({ 
  logoSize = 'lg',
  showLogo = true 
}: HeaderBarProps) {
  const sizeConfig = {
    sm: { container: 'w-48 h-12' },
    md: { container: 'w-56 h-14' },
    lg: { container: 'w-64 h-16' },
  }

  const config = sizeConfig[logoSize]

  return (
    <nav className="w-full bg-[#240006] border-b border-[#463737] shadow-sm">
      {/* FULL BLEED - No max-w, no horizontal padding */}
      <div className="h-16 flex items-center justify-center">
        {showLogo && (
          <Link href="/" className="block">
            <div className={`${config.container} flex items-center justify-center overflow-hidden relative`}>
              <HeaderLogo />
            </div>
          </Link>
        )}
      </div>
    </nav>
  )
}