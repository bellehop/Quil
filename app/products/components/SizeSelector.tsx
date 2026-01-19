'use client'

import { useRouter } from 'next/navigation'

interface Size {
  spec_id: string
  product_id: string
  display_size: string
  size_clean: number
  size_unit: string
}

interface SizeSelectorProps {
  productId: string
  currentSpecId: string
  availableSizes: Size[]
  brandName?: string
  q?: string
  type?: string[]
  fragranceFree?: boolean
  sulfateFree?: boolean
  siliconeFree?: boolean
}

export default function SizeSelector({
  productId,
  currentSpecId,
  availableSizes,
  brandName,
  q,
  type,
  fragranceFree,
  sulfateFree,
  siliconeFree
}: SizeSelectorProps) {
  const router = useRouter()

  if (!availableSizes || availableSizes.length === 0) {
    return null
  }

  const handleSizeChange = (specId: string) => {
    // Build URL with ALL preserved filters
    const params = new URLSearchParams()
    params.set('specId', specId)
    
    if (q) params.set('q', q)
    
    if (type && type.length > 0) {
      type.forEach(t => params.append('type', t))
    }
    
    if (fragranceFree) params.set('fragranceFree', 'true')
    if (sulfateFree) params.set('sulfateFree', 'true')
    if (siliconeFree) params.set('siliconeFree', 'true')
    
    router.push(`/products/${productId}?${params.toString()}`, { scroll: false })
  }

  return (
    <div className="bg-[#463737] rounded-xl p-6 mb-6">
      <h3 className="text-xl font-semibold mb-4">Select Variant</h3>

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
        {availableSizes.map((size) => (
          <button
            key={size.spec_id}
            onClick={() => handleSizeChange(size.spec_id)}
            className={`p-4 rounded-lg transition-all ${
              size.spec_id === currentSpecId
                ? 'bg-[#e26139] text-white ring-2 ring-[#e26139] ring-offset-2 ring-offset-[#463737]'
                : 'bg-[#5a4848] text-[#FDEDD6] hover:bg-[#6a5858]'
            }`}
          >
            <div className="text-center">
              <div className="font-medium">{size.display_size}</div>
              {size.size_clean && size.size_unit && (
                <div className="text-sm opacity-80">
                  {size.size_clean} {size.size_unit}
                </div>
              )}
            </div>
          </button>
        ))}
      </div>

      {brandName && (
        <div className="mt-4 pt-4 border-t border-[#5a4848]">
          <p className="text-[#FDEDD6]/70">
            Brand: <span className="font-medium text-[#FDEDD6]">{brandName}</span>
          </p>
        </div>
      )}
    </div>
  )
}
