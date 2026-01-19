import { supabase } from "@/lib/supabase"
import Link from "next/link"
import SearchAndFilter from "./components/SearchAndFilter"
import { getProductTypes } from '@/lib/product-types'

export default async function ProductsPage({
  searchParams
}: {
  searchParams: Promise<{ 
    q?: string; 
    type?: string | string[]; 
    fragranceFree?: string;
    sulfateFree?: string;
    siliconeFree?: string;
  }>
}) {
  const params = await searchParams
  const search = params.q || ''
  const types = params.type ? (Array.isArray(params.type) ? params.type : [params.type]) : []
  
  // NEW: Read the three filter parameters
  const fragranceFree = params.fragranceFree === 'true'
  const sulfateFree = params.sulfateFree === 'true'
  const siliconeFree = params.siliconeFree === 'true'

  // Use the shared utility for product types
  const uniqueTypes = await getProductTypes()

  let query = supabase.from('product_listings_view').select('*')

  if (search) {
    query = query.ilike('title', `%${search}%`)
  }

  if (types.length > 0) {
    query = query.overlaps('product_types', types)
  }

  // NEW: Add the three boolean filters
  if (fragranceFree) {
    query = query.eq('fragrance_free', true)
  }
  
  if (sulfateFree) {
    query = query.eq('sulfate_free', true)
  }
  
  if (siliconeFree) {
    query = query.eq('silicone_free', true)
  }

  const { data: products } = await query

  // Get counts for each special filter (for display in buttons)
  let fragranceFreeCount = 0
  let sulfateFreeCount = 0
  let siliconeFreeCount = 0
  
  if (products) {
    fragranceFreeCount = products.filter(p => p.fragrance_free).length
    sulfateFreeCount = products.filter(p => p.sulfate_free).length
    siliconeFreeCount = products.filter(p => p.silicone_free).length
  }

  return (
    <div className="min-h-screen bg-[#271d1d] text-[#FDEDD6]">
      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="mb-8">
          <Link
            href="/"
            className="text-[#e26139] hover:text-[#d4532e] transition-colors inline-flex items-center gap-2"
          >
            Back to Home
          </Link>
        </div>

        <h1 className="text-3xl font-bold mb-8">
          {fragranceFree ? 'Fragrance-Free ' : ''}
          {sulfateFree ? 'Sulfate-Free ' : ''}
          {siliconeFree ? 'Silicone-Free ' : ''}
          Products
          {search && ` matching "${search}"`}
        </h1>

        <SearchAndFilter
          initialSearch={search}
          initialTypes={types}
          availableTypes={uniqueTypes}
          specialFilterCounts={{
            fragranceFree: fragranceFreeCount,
            sulfateFree: sulfateFreeCount,
            siliconeFree: siliconeFreeCount
          }}
        />

        {products && products.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-8">
            {products.map((product: any) => {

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

              // NEW: Add the three special filters
              if (fragranceFree) queryParts.push('fragranceFree=true')
              if (sulfateFree) queryParts.push('sulfateFree=true')
              if (siliconeFree) queryParts.push('siliconeFree=true')

              const queryString = queryParts.join('&')
              const href = `/products/${product.id}${queryString ? `?${queryString}` : ''}`

              return (
                <div key={product.id} className="bg-[#463737] rounded-lg p-6 hover:bg-[#5a4848] transition-colors">
                  {product.image_url ? (
                    <img
                      src={product.image_url}
                      alt={product.title}
                      className="w-full h-48 object-cover rounded-md mb-4"
                    />
                  ) : (
                    <div className="w-full h-48 rounded-md mb-4 bg-[#5a4848] flex items-center justify-center">
                      <span className="text-[#FDEDD6]/50">No Image</span>
                    </div>
                  )}

                  <h2 className="text-xl font-semibold mb-3">{product.title}</h2>

                  {/* NEW: Display badges for special filters */}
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
                    className="inline-block bg-[#e26139] hover:bg-[#d4532e] text-white font-medium py-2 px-4 rounded transition-colors"
                  >
                    View Details
                  </Link>
                </div>
              )
            })}
          </div>
        ) : (
          <div className="text-center py-12">
            <p className="text-lg text-[#FDEDD6]/70">
              {search || types.length > 0 || fragranceFree || sulfateFree || siliconeFree 
                ? "No products match your filters" 
                : "No products found"}
            </p>
          </div>
        )}
      </div>
    </div>
  )
}
