import { supabase } from "@/lib/supabase"
import Link from "next/link"
import SearchAndFilter from "./components/SearchAndFilter"
import Pagination from "./components/Pagination"
import ProductResult from "./components/ProductResult"
import HeaderLogo from "../components/HeaderLogo"
import { getProductTypes } from '@/lib/product-types'

const ITEMS_PER_PAGE = 12

// Helper function to split search into keywords
const splitSearchKeywords = (searchTerm: string): string[] => {
  if (!searchTerm) return []
  return searchTerm.trim().split(/\s+/).filter(k => k.length > 0)
}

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

  // First, get total count for pagination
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

  // Add the three boolean filters
  if (fragranceFree) {
    countQuery = countQuery.eq('fragrance_free', true)
  }

  if (sulfateFree) {
    countQuery = countQuery.eq('sulfate_free', true)
  }

  if (siliconeFree) {
    countQuery = countQuery.eq('silicone_free', true)
  }

  const { count } = await countQuery

  // Now get paginated results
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

  // Add the three boolean filters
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
  // We need to get ALL products matching current filters (without pagination) for accurate counts
  let fragranceFreeCount = 0
  let sulfateFreeCount = 0
  let siliconeFreeCount = 0

  // Create a query that gets ALL products matching current search and types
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

  // DO NOT apply special filters here - we want to count all products with these properties
  const { data: allMatchingProducts } = await countQueryForFilters

  if (allMatchingProducts) {
    // Count ALL products that have each special property
    fragranceFreeCount = allMatchingProducts.filter(p => p.fragrance_free).length
    sulfateFreeCount = allMatchingProducts.filter(p => p.sulfate_free).length
    siliconeFreeCount = allMatchingProducts.filter(p => p.silicone_free).length
  }

  // Calculate total pages
  const totalPages = Math.ceil((count || 0) / ITEMS_PER_PAGE)

  return (
    <div className="min-h-screen bg-[#271d1d] text-[#FDEDD6]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header Bar - Clickable logo in center */}
        <div className="flex items-center justify-center py-3 px-4 bg-[#240006] rounded-lg border border-[#463737] mb-8 shadow-sm">
          <HeaderLogo />
        </div>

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
                />
              ))}
            </div>

            {/* Pagination */}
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
}
