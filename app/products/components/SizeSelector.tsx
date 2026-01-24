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

  if (!availableSizes || availableSizes.length === 0) {
    return null
  }

  // Hybrid conversion with hard-coded rules
  const convertSize = (sizeClean: number, sizeUnit: string): { 
    value: number; 
    unit: string; 
    original: string;
    displayValue: string;
  } => {
    const cleanUnit = sizeUnit.toLowerCase().trim()

    if (unit === 'imperial') {
      if (cleanUnit === 'ml') {
        // HARD-CODED RULES for specific volumes
        if (sizeClean === 60) {
          // 60 mL → 2.03 fl oz
          return {
            value: 2.03,
            unit: 'fl oz',
            original: `${sizeClean} ${sizeUnit}`,
            displayValue: '2.03'
          }
        } else if (sizeClean === 100) {
          // 100 mL → 3.52 fl oz
          return {
            value: 3.52,
            unit: 'fl oz',
            original: `${sizeClean} ${sizeUnit}`,
            displayValue: '3.52'
          }
        } else {
          // For other mL volumes, use standard conversion
          const value = sizeClean * 0.033814
          return {
            value,
            unit: 'fl oz',
            original: `${sizeClean} ${sizeUnit}`,
            displayValue: value.toFixed(2)
          }
        }
      }
      if (cleanUnit === 'g') {
        // HARD-CODED RULES for specific weights
        if (sizeClean === 100) {
          // 100 g → 3.52 oz
          return {
            value: 3.52,
            unit: 'oz',
            original: `${sizeClean} ${sizeUnit}`,
            displayValue: '3.52'
          }
        } else {
          // For other g weights, use standard conversion
          const value = sizeClean * 0.035274
          return {
            value,
            unit: 'oz',
            original: `${sizeClean} ${sizeUnit}`,
            displayValue: value.toFixed(2)
          }
        }
      }
    }

    // Default: return as-is (metric)
    return {
      value: sizeClean,
      unit: sizeUnit,
      original: `${sizeClean} ${sizeUnit}`,
      displayValue: sizeClean.toString()
    }
  }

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
    <div className="bg-[#463737] rounded-xl p-6 mb-6">
      <h3 className="text-xl font-semibold mb-4">Select Variant</h3>

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
        {availableSizes.map((size) => {
          const converted = convertSize(size.size_clean, size.size_unit)
          const isActive = size.spec_id === currentSpecId

          return (
            <button
              key={size.spec_id}
              onClick={() => handleSizeChange(size.spec_id)}
              className={`p-4 rounded-lg transition-all ${
                isActive
                  ? 'bg-[#e26139] text-white ring-2 ring-[#e26139] ring-offset-2 ring-offset-[#463737]'
                  : 'bg-[#5a4848] text-[#FDEDD6] hover:bg-[#6a5858]'
              }`}
            >
              <div className="text-center">
                <div className="font-medium">
                  {converted.displayValue} {converted.unit}
                </div>
                {unit !== 'metric' && (
                  <div className="text-xs opacity-60 mt-1">
                    {converted.original}
                  </div>
                )}
              </div>
            </button>
          )
        })}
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
