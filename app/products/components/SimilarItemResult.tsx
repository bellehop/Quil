'use client'

import Link from 'next/link'

interface SimilarItemResultProps {
  item: {
    id: string
    title: string
    brand_name: string
    image_url: string | null
    primary_spec_id: string | null
    product_types?: string[]
  }
  search: string
  types: string[]
  fragranceFree: boolean
  sulfateFree: boolean
  siliconeFree: boolean
  unit: 'metric' | 'imperial'
}

export default function SimilarItemResult({
  item,
  search,
  types,
  fragranceFree,
  sulfateFree,
  siliconeFree,
  unit
}: SimilarItemResultProps) {
  const params = new URLSearchParams()
  
  if (item.primary_spec_id) params.set('specId', item.primary_spec_id)
  if (search) params.set('q', search)
  
  if (types && types.length > 0) {
    types.forEach(t => params.append('type', t))
  }
  
  if (fragranceFree) params.set('fragranceFree', 'true')
  if (sulfateFree) params.set('sulfateFree', 'true')
  if (siliconeFree) params.set('siliconeFree', 'true')
  if (unit === 'imperial') params.set('unit', 'imperial')
  
  const queryString = params.toString()
  const href = `/products/${item.id}${queryString ? `?${queryString}` : ''}`

  return (
    <div className="flex gap-4 p-4 bg-[#463737] rounded-lg hover:bg-[#5a4848] transition-colors border border-[#5a4848]">
      
      {/* === ROBUST RESPONSIVE SIZING === */}
      {/* 
         Mobile:      100px (Default)
         Tablet (md): 150px (768px and up)
         Desktop (lg): 200px (1024px and up)
         
         Uses '!' to override any global CSS styles.
      */}
      <div className="!w-[100px] !h-[100px] md:!w-[150px] md:!h-[150px] lg:!w-[200px] lg:!h-[200px] shrink-0 bg-[#463737] rounded-lg flex items-center justify-center overflow-hidden border border-[#5a4848]">
        {item.image_url ? (
          <img
            src={item.image_url}
            alt={item.title}
            className="!w-full !h-full object-contain p-2"
          />
        ) : (
          <span className="text-xs text-[#FDEDD6]/50">No Img</span>
        )}
      </div>
      {/* ================================ */}

      <div className="flex-1">
        <h4 className="font-medium text-[#FDEDD6]">{item.title}</h4>
        
        {item.brand_name && (
          <div className="mt-1">
            <span className="text-sm text-[#FDEDD6]/70">Brand: </span>
            <span className="text-sm font-medium text-[#FDEDD6]">{item.brand_name}</span>
          </div>
        )}
        
        {item.product_types && item.product_types.length > 0 && (
          <div className="flex flex-wrap gap-1 mt-2">
            {item.product_types.map((typeItem, idx) => (
              <span key={idx} className="text-xs bg-[#5a4848] text-[#FDEDD6] px-2 py-1 rounded border border-[#7a6868]">
                {typeItem}
              </span>
            ))}
          </div>
        )}
        
        <Link
          href={href}
          className="inline-block mt-3 text-[#e26139] hover:text-[#d4532e] text-sm font-medium"
        >
          View Details →
        </Link>
      </div>
    </div>
  )
}
