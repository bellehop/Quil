'use client'
import { useRouter } from '@/i18n/navigation'
import { useTranslations } from 'next-intl'
import { useMemo } from 'react' // <-- import useMemo
import UnitToggle from './UnitToggle'
import { convertSize } from '@/lib/unit-conversion'

interface Size {
  id: string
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
  unit?: 'metric' | 'imperial'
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
  siliconeFree,
  unit = 'metric'
}: SizeSelectorProps) {
  const router = useRouter()
  const t = useTranslations('SizeSelector')

  // Sort sizes by size_clean (smallest to largest)
  const sortedSizes = useMemo(() => {
    if (!availableSizes) return []
    return [...availableSizes].sort((a, b) => a.size_clean - b.size_clean)
  }, [availableSizes])

  if (!sortedSizes || sortedSizes.length === 0) {
    return null
  }

  const hasMultipleVariants = sortedSizes.length > 1

  // Single variant: only unit toggle
  if (!hasMultipleVariants) {
    return (
      <div className="bg-[#3a2c2c] rounded-xl p-6 border border-[#463737] shadow-sm">
        <div className="flex justify-between items-center">
          <div className="text-lg font-medium text-[#FDEDD6]">
            {t('unitSystem')}
          </div>
          <UnitToggle currentUnit={unit} />
        </div>
      </div>
    )
  }

  // Multiple variants: unit + variant selector
  const handleSizeChange = (sizeId: string) => {
    const params = new URLSearchParams()
    params.set('specId', sizeId)
    
    if (q) params.set('q', q)
    if (type && type.length > 0) type.forEach(t => params.append('type', t))
    if (fragranceFree) params.set('fragranceFree', 'true')
    if (sulfateFree) params.set('sulfateFree', 'true')
    if (siliconeFree) params.set('siliconeFree', 'true')
    if (unit === 'imperial') params.set('unit', 'imperial')

    router.push(`/products/${productId}?${params.toString()}`, { scroll: false })
  }

  return (
    <div className="bg-[#3a2c2c] rounded-xl p-6 border border-[#463737] shadow-sm">
      {/* Unit System row */}
      <div className="flex justify-between items-center mb-8 pb-6 border-b border-[#463737]">
        <div className="text-lg font-medium text-[#FDEDD6]">
          {t('unitSystem')}
        </div>
        <UnitToggle currentUnit={unit} />
      </div>

      {/* Select Variant section */}
      <div>
        <h3 className="text-xl font-semibold text-[#FDEDD6] mb-6">
          {t('selectVariant')}
        </h3>

        <div className="flex flex-wrap gap-2">
          {sortedSizes.map((size) => {
            const converted = convertSize(size.size_clean, size.size_unit, unit)
            const isActive = size.id === currentSpecId

            return (
              <button
                key={size.id}
                onClick={() => handleSizeChange(size.id)}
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