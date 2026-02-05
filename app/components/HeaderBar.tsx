import Link from "next/link"
import HeaderLogo from "./HeaderLogo"

interface HeaderBarProps {
  logoSize?: 'sm' | 'md' | 'lg'
  showLogo?: boolean
}

export default function HeaderBar({ 
  logoSize = 'lg',  // Changed from 'md' to 'lg' for bigger default
  showLogo = true 
}: HeaderBarProps) {
  // Define size configurations - INCREASED SIZES
  const sizeConfig = {
    sm: { container: 'w-48 h-12' },    // 192px × 48px (increased)
    md: { container: 'w-56 h-14' },    // 224px × 56px (increased)
    lg: { container: 'w-64 h-16' },    // 256px × 64px (increased)
  }

  const config = sizeConfig[logoSize]

  return (
    <div className="w-full bg-[#240006] border-b border-[#463737] shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3">
        {/* LEFT ALIGNED logo - changed from justify-center to justify-start */}
        <div className="flex items-center justify-start">
          {showLogo && (
            <Link href="/" className="block">
              <div className={`${config.container} flex items-center justify-center overflow-hidden relative`}>
                <HeaderLogo />
              </div>
            </Link>
          )}
        </div>
      </div>
    </div>
  )
}