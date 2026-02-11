import { supabase } from "@/lib/supabase"
import SearchAndFilter from "./components/SearchAndFilter"
import Pagination from "./components/Pagination"
import ProductResult from "./components/ProductResult"
import HeaderBar from "../components/HeaderBar"
import { getProductTypes } from '@/lib/product-types'

const ITEMS_PER_PAGE = 12

// Helper function to split search into keywords
const splitSearchKeywords = (searchTerm: string): string[] => {
  if (!searchTerm) return []
  return searchTerm.trim().split(/\s+/).filter(k => k.length > 0)
}

// TEMPORARY: Disable cache to prevent poisoning
// Change back to: export const revalidate = 3600 after testing
export const dynamic = 'force-dynamic'

export default async function ProductsPage({
  searchParams
}: {
  searchParams: Promise<{
    q?: string;
    type?: string | string[];
    fragranceFree?: string;
    sulfateFree?: string;
    siliconeFree?: string;
    unit?: 'metric' | 'imperial';
    page?: string;
  }>
}) {
  const params = await searchParams
  const search = params.q || ''
  const types = params.type ? (Array.isArray(params.type) ? params.type : [params.type]) : []
  const unit = params.unit || 'metric'
  const page = parseInt(params.page || '1')
  
  // Calculate pagination
  const from = (page - 1) * ITEMS_PER_PAGE
  const to = from + ITEMS_PER_PAGE - 1

  // Read the three filter parameters
  const fragranceFree = params.fragranceFree === 'true'
  const sulfateFree = params.sulfateFree === 'true'
  const siliconeFree = params.siliconeFree === 'true'

  // Use the shared utility for product types
  const uniqueTypes = await getProductTypes()

  // Start performance measurement - SAFE VERSION
  const startTime = Date.now()

  try {
    // =========== OPTIMIZATION: PARALLEL QUERIES ===========
    // Query 1: Total count for pagination
    let countQuery = supabase.from('product_listings_view').select('*', { count: 'exact', head: false })
    if (search) {
      const keywords = splitSearchKeywords(search)
      keywords.forEach(keyword => {
        countQuery = countQuery.ilike('title', `%${keyword}%`)
      })
    }
    if (types.length > 0) {
      countQuery = countQuery.overlaps('product_types', types)
    }
    if (fragranceFree) {
      countQuery = countQuery.eq('fragrance_free', true)
    }
    if (sulfateFree) {
      countQuery = countQuery.eq('sulfate_free', true)
    }
    if (siliconeFree) {
      countQuery = countQuery.eq('silicone_free', true)
    }

    // Query 2: Paginated results
    let query = supabase.from('product_listings_view').select('*').range(from, to)
    if (search) {
      const keywords = splitSearchKeywords(search)
      keywords.forEach(keyword => {
        query = query.ilike('title', `%${keyword}%`)
      })
    }
    if (types.length > 0) {
      query = query.overlaps('product_types', types)
    }
    if (fragranceFree) {
      query = query.eq('fragrance_free', true)
    }
    if (sulfateFree) {
      query = query.eq('sulfate_free', true)
    }
    if (siliconeFree) {
      query = query.eq('silicone_free', true)
    }

    // Query 3: Filter counts (non-critical - for UI counts only)
    let countQueryForFilters = supabase.from("product_listings_view").select("*")
    if (search) {
      const keywords = splitSearchKeywords(search)
      keywords.forEach(keyword => {
        countQueryForFilters = countQueryForFilters.ilike('title', `%${keyword}%`)
      })
    }
    if (types.length > 0) {
      countQueryForFilters = countQueryForFilters.overlaps("product_types", types)
    }

    // Run all THREE queries in parallel
    const [countResult, productsResult, filterCountResult] = await Promise.all([
      countQuery,
      query,
      countQueryForFilters
    ])

    // =========== CRITICAL: CHECK FOR ERRORS ===========
    // Throw on critical errors to prevent caching empty results
    if (countResult.error) {
      throw new Error(`Failed to fetch product count: ${countResult.error.message}`)
    }
    if (productsResult.error) {
      throw new Error(`Failed to fetch products: ${productsResult.error.message}`)
    }
    
    // Filter count is optional - log but don't throw (non-critical)
    if (filterCountResult.error) {
      console.warn('Filter count query failed (non-critical):', filterCountResult.error)
    }

    // NOW extract data safely
    const count = countResult.count || 0
    const products = productsResult.data || []
    const allMatchingProducts = filterCountResult.data || []

    // Calculate filter counts
    let fragranceFreeCount = 0
    let sulfateFreeCount = 0
    let siliconeFreeCount = 0
    
    if (allMatchingProducts) {
      fragranceFreeCount = allMatchingProducts.filter(p => p.fragrance_free).length
      sulfateFreeCount = allMatchingProducts.filter(p => p.sulfate_free).length
      siliconeFreeCount = allMatchingProducts.filter(p => p.silicone_free).length
    }

    // Calculate total pages
    const totalPages = Math.ceil((count || 0) / ITEMS_PER_PAGE)

    // Calculate and log performance - SAFE VERSION
    const endTime = Date.now()
    const queryTime = endTime - startTime
    
    console.log('Products Listing (Fixed):', {
      loadTime: `Query took ${queryTime}ms (safe logging)`,
      totalProducts: count,
      currentPage: page,
      totalPages: totalPages
    })

    // =========== RENDER ===========
    return (
      <div className="min-h-screen bg-[#271d1d] text-[#FDEDD6]">
        {/* Header Bar - Full width, no rounded corners, left-aligned */}
        <HeaderBar logoSize="sm" />
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <h1 className="text-3xl font-bold mb-8">
            {fragranceFree ? 'Fragrance-Free ' : ''}
            {sulfateFree ? 'Sulfate-Free ' : ''}
            {siliconeFree ? 'Silicone-Free ' : ''}
            Products
            {search && ` matching "${search}"`}
            {count !== undefined && (
              <span className="text-lg font-normal text-[#FDEDD6]/60 ml-3">
                ({count} products found)
              </span>
            )}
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
            unit={unit}
          />

          {products && products.length > 0 ? (
            <>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 md:gap-6 mt-8">
                {products.map((product: any) => (
                  <ProductResult
                    key={product.id}
                    product={product}
                    search={search}
                    types={types}
                    fragranceFree={fragranceFree}
                    sulfateFree={sulfateFree}
                    siliconeFree={siliconeFree}
                    unit={unit}
                    page={page}
                  />
                ))}
              </div>

              {/* PAGINATION IS HERE - RESTORED */}
              {totalPages > 1 && (
                <div className="mt-12">
                  <Pagination
                    currentPage={page}
                    totalPages={totalPages}
                    search={search}
                    types={types}
                    fragranceFree={fragranceFree}
                    sulfateFree={sulfateFree}
                    siliconeFree={siliconeFree}
                    unit={unit}
                  />
                </div>
              )}
            </>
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

  } catch (error) {
    // Log the error for debugging
    console.error('Product listing failed:', error)
    
    // Return error UI instead of showing "0 products"
    return (
      <div className="min-h-screen bg-[#271d1d] text-[#FDEDD6]">
        <HeaderBar logoSize="sm" />
        <div className="max-w-7xl mx-auto px-4 py-8">
          <div className="text-center py-12">
            <h2 className="text-2xl text-red-400 mb-4">Connection Error</h2>
            <p className="mb-4">Could not load products. Please check your internet connection.</p>
            <p className="text-sm text-[#FDEDD6]/60 mb-6">
              Error: {error instanceof Error ? error.message : 'Unknown error'}
            </p>
            <button 
              onClick={() => window.location.reload()}
              className="bg-[#FB8547] text-white px-6 py-2 rounded-lg hover:bg-[#E67640]"
            >
              Retry
            </button>
          </div>
        </div>
      </div>
    )
  }
}