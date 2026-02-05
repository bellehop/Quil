import Link from "next/link"

interface HeaderBarProps {
  logoSize?: 'sm' | 'md' | 'lg'
  showLogo?: boolean
}

export default function HeaderBar({ 
  logoSize = 'md',
  showLogo = true 
}: HeaderBarProps) {
  // Define size configurations
  const sizeConfig = {
    sm: { container: 'w-32 h-8' },    // 128px × 32px
    md: { container: 'w-40 h-10' },   // 160px × 40px
    lg: { container: 'w-48 h-12' },   // 192px × 48px
  }

  const config = sizeConfig[logoSize]

  return (
    <div className="w-full bg-[#240006] border-b border-[#463737] shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3">
        {/* Centered logo */}
        <div className="flex items-center justify-center">
          {showLogo && (
            <Link href="/" className="block">
              <div className={`${config.container} flex items-center justify-center`}>
                <img
                  src="https://i.ibb.co/8gyzpf9J/Logo-3-pt-2-Copy-1.png"
                  alt="Quillable Logo"
                  className="w-full h-full object-contain"
                  style={{ maxWidth: '100%', maxHeight: '100%' }}
                />
              </div>
            </Link>
          )}
        </div>
      </div>
    </div>
  )
}
