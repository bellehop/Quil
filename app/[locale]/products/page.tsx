import { supabase } from "@/lib/supabase"
import SearchAndFilter from "./components/SearchAndFilter"
import Pagination from "./components/Pagination"
import ProductResult from "./components/ProductResult"
import HeaderBar from "@/app/components/HeaderBar"
import { getProductTypes } from '@/lib/product-types'
import { getTranslations } from 'next-intl/server'

const ITEMS_PER_PAGE = 12

// Helper function to split search into keywords
const splitSearchKeywords = (searchTerm: string): string[] => {
  if (!searchTerm) return []
  return searchTerm.trim().split(/\s+/).filter(k => k.length > 0)
}

// Cache for 5 minutes (300 seconds)
export const revalidate = 300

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

  // Initialize translations
  const t = await getTranslations('Products')
  const tFilters = await getTranslations('Filters')

  // Start performance measurement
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

    // Query 3: Filter counts (non-critical)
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

    if (countResult.error) {
      throw new Error(`Failed to fetch product count: ${countResult.error.message}`)
    }
    if (productsResult.error) {
      throw new Error(`Failed to fetch products: ${productsResult.error.message}`)
    }
    if (filterCountResult.error) {
      console.warn('Filter count query failed (non-critical):', filterCountResult.error)
    }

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

    const totalPages = Math.ceil((count || 0) / ITEMS_PER_PAGE)

    const endTime = Date.now()
    const queryTime = endTime - startTime
    
    console.log('Products Listing (Production):', {
      loadTime: `Query took ${queryTime}ms (5min cache)`,
      totalProducts: count,
      currentPage: page,
      totalPages: totalPages
    })

    // Build filter text for the title
    let filterText = ''
    if (fragranceFree) filterText += tFilters('fragranceFree') + ' '
    if (sulfateFree) filterText += tFilters('sulfateFree') + ' '
    if (siliconeFree) filterText += tFilters('siliconeFree') + ' '
    filterText = filterText.trim()

    return (
      <div className="min-h-screen bg-[#271d1d] text-[#FDEDD6]">
        <HeaderBar logoSize="sm" />
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <h1 className="text-3xl font-bold mb-8">
            {(() => {
              if (search && filterText) {
                return t('titleWithFilterAndSearch', { filter: filterText, search });
              } else if (search) {
                return t('titleWithSearch', { search });
              } else if (filterText) {
                return t('titleWithFilter', { filter: filterText });
              } else {
                return t('title');
              }
            })()}
            {count !== undefined && (
              <span className="text-lg font-normal text-[#FDEDD6]/60 ml-3">
                {t('productsFound', { count })}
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
                  ? t('noProducts')
                  : t('noProductsDefault')}
              </p>
            </div>
          )}
        </div>
      </div>
    )
  } catch (error) {
    console.error('Product listing failed:', error)
    return (
      <div className="min-h-screen bg-[#271d1d] text-[#FDEDD6]">
        <HeaderBar logoSize="sm" />
        <div className="max-w-7xl mx-auto px-4 py-8">
          <div className="text-center py-12">
            <h2 className="text-2xl text-red-400 mb-4">{t('connectionError')}</h2>
            <p className="mb-4">{t('connectionErrorMessage')}</p>
            <p className="text-sm text-[#FDEDD6]/60 mb-6">
              Error: {error instanceof Error ? error.message : 'Unknown error'}
            </p>
            <p className="text-sm text-[#FDEDD6]/40">
              {t('refreshHint')}
            </p>
          </div>
        </div>
      </div>
    )
  }
}