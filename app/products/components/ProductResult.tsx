import Link from "next/link"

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
}

export default function ProductResult({
  product,
  search,
  types,
  fragranceFree,
  sulfateFree,
  siliconeFree,
  unit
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

  const queryString = queryParts.join('&')
  const href = `/products/${product.id}${queryString ? `?${queryString}` : ''}`

  return (
    <div className="bg-[#463737] rounded-xl p-4 md:p-6 hover:bg-[#5a4848] transition-colors flex flex-col h-full">
      {product.image_url ? (
        <div className="w-full h-[140px] md:h-[176px] rounded-md mb-4 bg-[#5a4848] overflow-hidden flex items-center justify-center">
          <img
            src={product.image_url}
            alt={product.title}
            className="max-h-full max-w-full object-contain p-2"
            style={{ maxHeight: '140px', maxWidth: '100%' }}
          />
        </div>
      ) : (
        <div className="w-full h-[140px] md:h-[176px] rounded-md mb-4 bg-[#5a4848] flex items-center justify-center">
          <span className="text-[#FDEDD6]/50">No Image</span>
        </div>
      )}

      <h2 className="text-xl font-semibold mb-3 flex-grow">{product.title}</h2>

      {/* Display badges for special filters */}
      <div className="flex flex-wrap gap-1 mb-3">
        {product.fragrance_free && (
          <span className="text-xs bg-green-900/30 text-green-300 px-2 py-1 rounded border border-green-800">
            Fragrance-Free
          </span>
        )}
        {product.sulfate_free && (
          <span className="text-xs bg-blue-900/30 text-blue-300 px-2 py-1 rounded border border-blue-800">
            Sulfate-Free
          </span>
        )}
        {product.silicone_free && (
          <span className="text-xs bg-purple-900/30 text-purple-300 px-2 py-1 rounded border border-purple-800">
            Silicone-Free
          </span>
        )}
      </div>

      {product.product_types && product.product_types.length > 0 && (
        <div className="flex flex-wrap gap-2 mb-4">
          {product.product_types.map((type: string, idx: number) => (
            <span key={idx} className="text-xs bg-[#5a4848] px-2 py-1 rounded">
              {type}
            </span>
          ))}
        </div>
      )}

      <Link
        href={href}
        className="mt-auto inline-block bg-[#e26139] hover:bg-[#d4532e] text-white font-medium py-2 px-4 rounded transition-colors text-center"
      >
        View Details
      </Link>
    </div>
  )
}