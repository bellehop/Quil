'use client'
import { useRouter } from '@/i18n/navigation'
import { useTranslations } from 'next-intl'
import { useMemo } from 'react'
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

  const sortedSizes = useMemo(() => {
    if (!availableSizes) return []
    return [...availableSizes].sort((a, b) => a.size_clean - b.size_clean)
  }, [availableSizes])

  if (!sortedSizes || sortedSizes.length === 0) {
    return null
  }

  const hasMultipleVariants = sortedSizes.length > 1

  if (!hasMultipleVariants) {
    return (
      <div className="bg-surface rounded-xl p-6 border border-border shadow-sm">
        <div className="flex justify-between items-center">
          <div className="text-lg font-medium text-foreground">
            {t('unitSystem')}
          </div>
          <UnitToggle currentUnit={unit} />
        </div>
      </div>
    )
  }

  const handleSizeChange = (sizeId: string) => {
    const params = new URLSearchParams()
    params.set('specId', sizeId)

    if (q) params.set('q', q)
    if (type && type.length > 0) type.forEach(t => params.append('type', t))
    if (fragranceFree) params.set('fragranceFree', 'true')
    if (sulfateFree) params.set('sulfateFree', 'true')
    if (siliconeFree) params.set('siliconeFree', 'true')
    if (unit === 'imperial') params.set('unit', 'imperial')

    // Use replace instead of push to avoid polluting history with each variant change
    router.replace(`/products/${productId}?${params.toString()}`, { scroll: false })
  }

  return (
    <div className="bg-surface rounded-xl p-6 border border-border shadow-sm">
      <div className="flex justify-between items-center mb-8 pb-6 border-b border-border">
        <div className="text-lg font-medium text-foreground">
          {t('unitSystem')}
        </div>
        <UnitToggle currentUnit={unit} />
      </div>

      <div>
        <h3 className="text-xl font-semibold text-foreground mb-6">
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
                    ? 'bg-primary text-white shadow-lg border border-primary'
                    : 'bg-surface-hover text-foreground border border-border-light hover:bg-surface-active hover:border-border-light'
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