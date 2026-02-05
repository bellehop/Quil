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
    sm: { container: 'w-24 h-5', padding: 'pl-3' },    // 96px × 20px
    md: { container: 'w-28 h-6', padding: 'pl-4' },    // 112px × 24px  
    lg: { container: 'w-32 h-7', padding: 'pl-5' },    // 128px × 28px
  }

  const config = sizeConfig[logoSize]

  return (
    <div className="w-full bg-[#240006] border-b border-[#463737] shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2">
        <div className="flex items-center">
          {/* Logo on left - with configurable size */}
          {showLogo && (
            <div className={config.padding}>
              <Link href="/" className="block">
                <div className={`${config.container} flex items-center`}>
                  <img
                    src="https://i.ibb.co/8gyzpf9J/Logo-3-pt-2-Copy-1.png"
                    alt="Quillable Logo"
                    className="w-full h-full object-contain"
                  />
                </div>
              </Link>
            </div>
          )}
          
          {/* Empty space on the right for future navigation items */}
          <div className="flex-1"></div>
        </div>
      </div>
    </div>
  )
}
