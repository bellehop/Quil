import type { Metadata } from 'next';
import { supabase } from "@/lib/supabase"
import SearchAndFilter from "./components/SearchAndFilter"
import Pagination from "./components/Pagination"
import ProductResult from "./components/ProductResult"
import ViewToggle from "./components/ViewToggle"
import MobileFilterDrawer from "./components/MobileFilterDrawer"
import { getProductTypes } from '@/lib/product-types'
import { getTranslations } from 'next-intl/server'
const ITEMS_PER_PAGE = 12
export const revalidate = 300
export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'Products' });
  return {
    title: t('title'), // This will automatically become "Products | Quillabel"
  };
}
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
    view?: 'grid' | 'list';
  }>
}) {
  const { locale } = await params
  const sp = await searchParams
  const search = sp.q || ''
  const types = sp.type ? (Array.isArray(sp.type) ? sp.type : [sp.type]) : []
  const unit = sp.unit || 'metric'
  const page = parseInt(sp.page || '1')
  const view = (sp.view === 'list' ? 'list' : 'grid') as 'grid' | 'list'
  const fragranceFree = sp.fragranceFree === 'true'
  const sulfateFree = sp.sulfateFree === 'true'
  const siliconeFree = sp.siliconeFree === 'true'
  const uniqueTypes = await getProductTypes()
  const t = await getTranslations('Products')
  const tFilters = await getTranslations('Filters')
  try {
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
    const fragranceFreeCount = data?.fragrance_free_count || 0
    const sulfateFreeCount = data?.sulfate_free_count || 0
    const siliconeFreeCount = data?.silicone_free_count || 0
    // Build filter text for the title
    const activeFilters = []
    if (fragranceFree) activeFilters.push(tFilters('fragranceFree'))
    if (sulfateFree) activeFilters.push(tFilters('sulfateFree'))
    if (siliconeFree) activeFilters.push(tFilters('siliconeFree'))
    const filterText = activeFilters.join(', ')
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">        
        {/* Header: stacked on mobile, row on desktop */}
        <div className="flex flex-col gap-8 lg:gap-4 lg:flex-row lg:items-center lg:justify-between mb-8">
          <h1 
            className="text-2xl sm:text-3xl font-bold text-left"
            suppressHydrationWarning
          >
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
              <span className="text-base sm:text-lg font-normal text-muted block sm:inline ml-0 sm:ml-2 mt-1 sm:mt-0 text-left">
                {t('productsFound', { count })}
              </span>
            )}
          </h1>
          
          {/* Controls spread on mobile, grouped right on desktop */}
          <div className="flex justify-between lg:justify-end items-center w-full lg:w-auto gap-2">
            <MobileFilterDrawer
              searchProps={{ 
                initialSearch: search, 
                initialTypes: types, 
                availableTypes: uniqueTypes, 
                unit 
              }}
              specialFilterCounts={{ 
                fragranceFree: fragranceFreeCount, 
                sulfateFree: sulfateFreeCount, 
                siliconeFree: siliconeFreeCount 
              }}
              availableTypes={uniqueTypes}
            />
            
            <ViewToggle currentView={view} />
          </div>
        </div>
        {/* Desktop filters - hidden on mobile */}
        <div className="hidden lg:block">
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
        </div>
        {products.length > 0 ? (
          <>
            {/* Dynamic container based on view */}
            <div className={
              view === 'grid'
                ? "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 md:gap-6 mt-8"
                : "flex flex-col gap-4 mt-8"
            }>
              {products.map((product: any, index: number) => (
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
                  priority={index < 4}
                  view={view}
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
                  view={view}
                />
              </div>
            )}
          </>
        ) : (
          <div className="text-center py-12">
            <p className="text-lg text-muted">
              {search || types.length > 0 || fragranceFree || sulfateFree || siliconeFree
                ? t('noProducts')
                : t('noProductsDefault')}
            </p>
          </div>
        )}
      </div>
    )
  } catch (error) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-8 text-center">
        <h2 className="text-2xl text-red-400 mb-4">{t('connectionError')}</h2>
        <p className="mb-4">{t('connectionErrorMessage')}</p>
        <p className="text-sm text-muted mb-6">
          Error: {error instanceof Error ? error.message : 'Unknown error'}
        </p>
        <p className="text-sm text-muted/60">{t('refreshHint')}</p>
      </div>
    )
  }
}