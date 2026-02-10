import Link from "next/link"
import SpecialFilterBadges from './SpecialFilterBadges'

interface ProductResultProps {
  product: {
    id: string
    title: string
    image_url: string | null
    product_types: string[]
    fragrance_free: boolean
    sulfate_free: boolean
    silicone_free: boolean
    primary_spec_id: string | null
  }
  search: string
  types: string[]
  fragranceFree: boolean
  sulfateFree: boolean
  siliconeFree: boolean
  unit: 'metric' | 'imperial'
  page: number  // <-- ADD THIS
}

export default function ProductResult({
  product,
  search,
  types,
  fragranceFree,
  sulfateFree,
  siliconeFree,
  unit,
  page  // <-- ADD THIS
}: ProductResultProps) {
  // Build query string to preserve filters
  const queryParts: string[] = []

  // Add Spec ID
  if (product.primary_spec_id) {
    queryParts.push(`specId=${product.primary_spec_id}`)
  }

  // Add Search Query
  if (search) {
    queryParts.push(`q=${encodeURIComponent(search)}`)
  }

  // Add Types
  types.forEach(type => {
    queryParts.push(`type=${encodeURIComponent(type)}`)
  })

  // Add the three special filters
  if (fragranceFree) queryParts.push('fragranceFree=true')
  if (sulfateFree) queryParts.push('sulfateFree=true')
  if (siliconeFree) queryParts.push('siliconeFree=true')

  // Add unit parameter
  if (unit === 'imperial') queryParts.push('unit=imperial')

  // ADD THIS: Preserve the page parameter (only if not page 1)
  if (page && page > 1) {
    queryParts.push(`page=${page}`)
  }

  const queryString = queryParts.join('&')
  const href = `/products/${product.id}${queryString ? `?${queryString}` : ''}`

  return (
    <div className="bg-[#463737] rounded-xl p-4 md:p-6 hover:bg-[#5a4848] transition-colors flex flex-row h-full gap-4">
      {/* Image Container - Left Side */}
      <div className="flex-shrink-0 w-[140px] md:w-[176px]">
        {product.image_url ? (
          <div className="w-full h-[140px] md:h-[176px] rounded-md bg-[#5a4848] overflow-hidden flex items-center justify-center">
            <img
              src={product.image_url}
              alt={product.title}
              className="max-h-full max-w-full object-contain p-2"
              style={{ maxHeight: '140px', maxWidth: '100%' }}
            />
          </div>
        ) : (
          <div className="w-full h-[140px] md:h-[176px] rounded-md bg-[#5a4848] flex items-center justify-center">
            <span className="text-[#FDEDD6]/50 text-sm">No Image</span>
          </div>
        )}
      </div>

      {/* Text Content - Right Side */}
      <div className="flex flex-col flex-grow min-w-0">
        <h2 className="text-xl font-semibold mb-3 flex-grow line-clamp-2">
          {product.title}
        </h2>

        {/* Display badges for special filters - USING THE NEW COMPONENT */}
        <SpecialFilterBadges
          fragrance_free={product.fragrance_free}
          sulfate_free={product.sulfate_free}
          silicone_free={product.silicone_free}
          className="mb-3"
        />

        {product.product_types && product.product_types.length > 0 && (
          <div className="flex flex-wrap gap-2 mb-4">
            {product.product_types.map((type: string, idx: number) => (
              <span key={idx} className="text-xs bg-[#5a4848] px-2 py-1 rounded">
                {type}
              </span>
            ))}
          </div>
        )}

        <div className="mt-auto">
          <Link
            href={href}
            className="inline-block bg-[#FB8547] hover:bg-[#E67640] text-white font-medium py-2 px-4 rounded transition-colors text-center w-full"
          >
            View Details
          </Link>
        </div>
      </div>
    </div>
  )
}