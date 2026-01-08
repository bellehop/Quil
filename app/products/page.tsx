import { supabase } from "@/lib/supabase"
import Link from "next/link"
import SearchAndFilter from "./components/SearchAndFilter"
import { getProductTypes } from '@/lib/product-types'

export default async function ProductsPage({
  searchParams
}: {
  searchParams: Promise<{ q?: string; type?: string | string[] }>
}) {
  const params = await searchParams
  const search = params.q || ''
  const types = params.type ? (Array.isArray(params.type) ? params.type : [params.type]) : []

  // Use the shared utility for product types
  const uniqueTypes = await getProductTypes()

  let query = supabase.from('product_listings_view').select('*')

  if (search) {
    query = query.ilike('title', `%${search}%`)
  }

  if (types.length > 0) {
    query = query.overlaps('product_types', types)
  }

  const { data: products } = await query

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

        <h1 className="text-3xl font-bold mb-8">All Products</h1>

        <SearchAndFilter
          initialSearch={search}
          initialTypes={types}
          availableTypes={uniqueTypes}
        />

        {products && products.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-8">
            {products.map((product: any) => {

              // --- FIX START: Manually build query string to preserve filters ---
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

              const queryString = queryParts.join('&')
              const href = `/products/${product.id}${queryString ? `?${queryString}` : ''}`
              // --- FIX END ---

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
              {search || types.length > 0 ? "No products match your filters" : "No products found"}
            </p>
          </div>
        )}
      </div>
    </div>
  )
}
