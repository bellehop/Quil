'use client'
import { useRouter } from 'next/navigation'
import UnitToggle from './UnitToggle'
import { convertSize } from '@/lib/unit-conversion'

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
  brandName?: string   // <-- added to match usage in parent
  q?: string
  type?: string[]
  fragranceFree?: boolean
  sulfateFree?: boolean
  siliconeFree?: boolean
  unit?: 'metric' | 'imperial'
}

export default function SizeSelector({
  productId,
  currentSpecId,
  availableSizes,
  brandName,           // <-- destructured (optional, can be used later)
  q,
  type,
  fragranceFree,
  sulfateFree,
  siliconeFree,
  unit = 'metric'
}: SizeSelectorProps) {
  const router = useRouter()

  if (!availableSizes || availableSizes.length === 0) {
    return null
  }

  const hasMultipleVariants = availableSizes.length > 1

  // For single variant: Just show unit toggle in a clean card
  if (!hasMultipleVariants) {
    return (
      <div className="bg-[#3a2c2c] rounded-xl p-6 border border-[#463737] shadow-sm">
        <div className="flex justify-between items-center">
          <div className="text-lg font-medium text-[#FDEDD6]">
            Unit System
          </div>
          <UnitToggle currentUnit={unit} />
        </div>
      </div>
    )
  }

  // For multiple variants: Show BOTH Unit System AND Select Variant
  const handleSizeChange = (specId: string) => {
    const params = new URLSearchParams()
    params.set('specId', specId)
    
    if (q) params.set('q', q)
    
    if (type && type.length > 0) {
      type.forEach(t => params.append('type', t))
    }
    
    if (fragranceFree) params.set('fragranceFree', 'true')
    if (sulfateFree) params.set('sulfateFree', 'true')
    if (siliconeFree) params.set('siliconeFree', 'true')
    if (unit === 'imperial') params.set('unit', 'imperial')

    router.push(`/products/${productId}?${params.toString()}`, { scroll: false })
  }

  return (
    <div className="bg-[#3a2c2c] rounded-xl p-6 border border-[#463737] shadow-sm">
      {/* ========== UNIT SYSTEM ROW (ALWAYS SHOWN) ========== */}
      <div className="flex justify-between items-center mb-8 pb-6 border-b border-[#463737]">
        <div className="text-lg font-medium text-[#FDEDD6]">
          Unit System
        </div>
        <UnitToggle currentUnit={unit} />
      </div>

      {/* ========== SELECT VARIANT SECTION ========== */}
      <div>
        <h3 className="text-xl font-semibold text-[#FDEDD6] mb-6">
          Select Variant
        </h3>

        {/* Size Buttons */}
        <div className="flex flex-wrap gap-2">
          {availableSizes.map((size) => {
            const converted = convertSize(size.size_clean, size.size_unit, unit)
            const isActive = size.spec_id === currentSpecId

            return (
              <button
                key={size.spec_id}
                onClick={() => handleSizeChange(size.spec_id)}
                className={`min-w-[100px] flex-1 p-4 rounded-lg transition-all duration-200 flex flex-col items-center justify-center ${
                  isActive
                    ? 'bg-[#e26139] text-white shadow-lg border border-[#e26139]'
                    : 'bg-[#463737] text-[#FDEDD6] border border-[#5a4848] hover:bg-[#5a4848] hover:border-[#7a6868]'
                }`}
              >
                <div className="font-medium text-base text-center break-words leading-tight">
                  {converted.displayValue} {converted.unit}
                </div>
                
                {unit !== 'metric' && (
                  <div className="text-xs opacity-60 mt-1 text-center break-words leading-tight">
                    {converted.original}
                  </div>
                )}
              </button>
            )
          })}
        </div>
      </div>
    </div>
  )
}