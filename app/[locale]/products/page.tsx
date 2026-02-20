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
  params,
  searchParams
}: {
  params: Promise<{ locale: string }>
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
  const { locale } = await params
  const sp = await searchParams
  const search = sp.q || ''
  const types = sp.type ? (Array.isArray(sp.type) ? sp.type : [sp.type]) : []
  const unit = sp.unit || 'metric'
  const page = parseInt(sp.page || '1')

  const fragranceFree = sp.fragranceFree === 'true'
  const sulfateFree = sp.sulfateFree === 'true'
  const siliconeFree = sp.siliconeFree === 'true'

  const uniqueTypes = await getProductTypes()
  const t = await getTranslations('Products')
  const tFilters = await getTranslations('Filters')

  const startTime = Date.now()

  try {
    // 🔁 Call the new RPC for paginated products and total count
    const { data, error } = await supabase
      .rpc('get_product_listings', {
        p_locale: locale,
        p_search: search || null,
        p_types: types.length ? types : null,
        p_fragrance_free: fragranceFree || null,
        p_sulfate_free: sulfateFree || null,
        p_silicone_free: siliconeFree || null,
        p_page: page,
        p_page_size: ITEMS_PER_PAGE
      })

    if (error) throw new Error(`RPC failed: ${error.message}`)

    const products = data?.products || []
    const count = data?.total_count || 0
    const totalPages = Math.ceil(count / ITEMS_PER_PAGE)

    // Query for filter counts (still using the view, can be optimized later)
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
    const { data: allMatchingProducts } = await countQueryForFilters

    const fragranceFreeCount = allMatchingProducts?.filter(p => p.fragrance_free).length || 0
    const sulfateFreeCount = allMatchingProducts?.filter(p => p.sulfate_free).length || 0
    const siliconeFreeCount = allMatchingProducts?.filter(p => p.silicone_free).length || 0

    console.log('Products Listing (Production):', {
      loadTime: `Query took ${Date.now() - startTime}ms`,
      totalProducts: count,
      currentPage: page,
      totalPages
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
                return t('titleWithFilterAndSearch', { filter: filterText, search })
              } else if (search) {
                return t('titleWithSearch', { search })
              } else if (filterText) {
                return t('titleWithFilter', { filter: filterText })
              } else {
                return t('title')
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

          {products.length > 0 ? (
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
        <div className="max-w-7xl mx-auto px-4 py-8 text-center">
          <h2 className="text-2xl text-red-400 mb-4">{t('connectionError')}</h2>
          <p className="mb-4">{t('connectionErrorMessage')}</p>
          <p className="text-sm text-[#FDEDD6]/60 mb-6">
            Error: {error instanceof Error ? error.message : 'Unknown error'}
          </p>
          <p className="text-sm text-[#FDEDD6]/40">{t('refreshHint')}</p>
        </div>
      </div>
    )
  }
}