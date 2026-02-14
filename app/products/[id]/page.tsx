export const revalidate = 300 // 5 minutes cache

import { supabase } from "@/lib/supabase"
import { notFound, redirect } from "next/navigation"
import BackButton from "./components/BackButton"
import SizeSelector from "../components/SizeSelector"
import ProductTabs from "../components/ProductTabs"
import ProductUpdateBanner from "../../components/ProductUpdateBanner"
import ProductSchema from "../../components/ProductSchema"  // <-- added

// Define the shape of the data returned by the RPC
type WhiteLabelAlternative = {
  product_id: string
  title: string
  brand_name: string
  display_image_url?: string
  spec_id?: string
  size?: string
  size_clean?: number
  size_unit?: string
}

// Helper to determine primary spec (e.g., smallest size)
function getPrimarySpecId(specs: any[]): string | null {
  if (!specs.length) return null
  return specs.sort((a, b) => (a.size_clean || 0) - (b.size_clean || 0))[0].spec_id
}

export default async function ProductDetail({
  params,
  searchParams
}: {
  params: Promise<{ id: string }>
  searchParams: Promise<{
    specId?: string
    q?: string
    type?: string | string[]
    fragranceFree?: string
    sulfateFree?: string
    siliconeFree?: string
    unit?: 'metric' | 'imperial'
    page?: string
  }>
}) {
  const { id } = await params
  const {
    specId,
    q,
    type,
    fragranceFree,
    sulfateFree,
    siliconeFree,
    unit,
    page
  } = await searchParams

  const typeArray = type ? (Array.isArray(type) ? type : [type]) : undefined
  const fragranceFreeBool = fragranceFree === 'true'
  const sulfateFreeBool = sulfateFree === 'true'
  const siliconeFreeBool = siliconeFree === 'true'
  const unitSystem = unit === 'imperial' ? 'imperial' : 'metric'
  const currentPage = page || '1'

  // ---------- STEP 1: Fetch ALL specs for this product ----------
  const { data: allSpecs, error } = await supabase
    .from('product_details_view')
    .select('*')
    .eq('product_id', id)

  // Handle product completely deleted
  if (!allSpecs || allSpecs.length === 0) {
    return (
      <div className="min-h-screen bg-[#271d1d] text-[#FDEDD6]">
        <div className="max-w-7xl mx-auto px-4 py-8 text-center">
          <h2 className="text-2xl text-yellow-400 mb-4">Product Unavailable</h2>
          <p className="mb-6">This product may have been removed.</p>
          <a
            href="/products"
            className="bg-[#FB8547] text-white px-6 py-2 rounded-lg hover:bg-[#E67640] inline-block"
          >
            Browse All Products
          </a>
        </div>
      </div>
    )
  }

  // ---------- STEP 2: Determine active spec (with fallback redirect) ----------
  const requestedSpec = specId ? allSpecs.find(s => s.spec_id === specId) : null
  let activeSpec

  if (requestedSpec) {
    // Spec exists – use it
    activeSpec = requestedSpec
  } else {
    // Spec missing or not provided – find primary spec
    const primarySpecId = getPrimarySpecId(allSpecs)
    if (!primarySpecId) {
      // Should never happen because allSpecs has at least one entry
      return notFound()
    }

    // Redirect to the same page with the primary specId, preserving all filters
    const params = new URLSearchParams()
    params.set('specId', primarySpecId)
    if (q) params.set('q', q)
    if (typeArray) typeArray.forEach(t => params.append('type', t))
    if (fragranceFreeBool) params.set('fragranceFree', 'true')
    if (sulfateFreeBool) params.set('sulfateFree', 'true')
    if (siliconeFreeBool) params.set('siliconeFree', 'true')
    if (unitSystem === 'imperial') params.set('unit', 'imperial')
    if (page) params.set('page', page)

    redirect(`/products/${id}?${params.toString()}`)
  }

  // ---------- STEP 3: Parallel queries for ingredients, alternatives, etc. ----------
  try {
    const [ingredientsResult, sizeAlternativesResult, rpcResult] = await Promise.all([
      // Ingredients
      supabase
        .from('product_ingredients')
        .select('*')
        .or(`spec_id.eq.${activeSpec.spec_id},and(spec_id.is.null,product_id.eq.${id})`)
        .order('display_order'),

      // Other sizes
      supabase
        .from('product_details_view')
        .select('*')
        .eq('product_id', id)
        .neq('spec_id', activeSpec.spec_id)
        .order('size_clean'),

      // White label alternatives (non‑critical)
      (async () => {
        try {
          return await supabase.rpc('get_white_label_alternatives', {
            current_product_id: id
          })
        } catch (err) {
          // Safely convert unknown error to Error instance
          const error = err instanceof Error ? err : new Error(String(err))
          console.error("RPC call failed (non-critical):", error)
          return { data: null, error }
        }
      })()
    ])

    const ingredients = ingredientsResult.data || []
    const sizeAlternatives = sizeAlternativesResult.data || []

    // Process RPC result – now properly typed
    let whiteLabelAlternatives: any[] = []
    if (rpcResult && rpcResult.data && !rpcResult.error) {
      const mapped = (rpcResult.data as WhiteLabelAlternative[]).map(item => ({
        id: item.product_id,
        title: item.title,
        brand_name: item.brand_name,
        image_url: item.display_image_url,
        primary_spec_id: item.spec_id,
        size: item.size,
        size_clean: item.size_clean,
        size_unit: item.size_unit
      }))
      const uniqueIds = new Set()
      whiteLabelAlternatives = mapped.filter(item => {
        if (item.id === id) return false
        if (uniqueIds.has(item.id)) return false
        uniqueIds.add(item.id)
        return true
      })
    }

    console.log('Product Detail Debug (OPTIMIZED):', {
      productId: id,
      specId: activeSpec.spec_id,
      whiteLabelAlternativesFound: whiteLabelAlternatives.length,
      hasIndexes: true,
      queryMode: 'parallel',
      viewsFixed: true,
      cacheEnabled: true,
      currentPage
    })

    // ---------- STEP 4: Render with banner and schema ----------
    return (
      <div className="min-h-screen bg-[#271d1d] text-[#FDEDD6]">
        {/* Realtime update banner */}
        <ProductUpdateBanner productId={id} productTitle={activeSpec.title} />
        {/* Schema.org structured data for Google Lens */}
        <ProductSchema product={activeSpec} />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-10">
          <div className="mb-8">
            <BackButton
              q={q}
              type={typeArray}
              fragranceFree={fragranceFreeBool}
              sulfateFree={sulfateFreeBool}
              siliconeFree={siliconeFreeBool}
              unit={unitSystem}
              page={currentPage}
            />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-12">
            {/* LEFT COLUMN - Image */}
            <div className="bg-[#3a2c2c] rounded-xl p-6 border border-[#463737] shadow-sm">
              {activeSpec.display_image_url ? (
                <img
                  src={activeSpec.display_image_url}
                  alt={activeSpec.title}
                  className="w-full h-auto rounded-lg max-h-[500px] object-contain"
                />
              ) : (
                <div className="h-[400px] flex items-center justify-center rounded-lg bg-[#463737] border border-[#5a4848]">
                  <span className="text-[#FDEDD6]/50 text-lg">No Image Available</span>
                </div>
              )}
            </div>

            {/* RIGHT COLUMN */}
            <div className="space-y-6">
              <h1 className="text-3xl md:text-4xl font-bold">{activeSpec.title}</h1>

              {/* Card 1: SizeSelector */}
              <div className="bg-[#3a2c2c] rounded-xl p-6 border border-[#463737] shadow-sm">
                <SizeSelector
                  productId={id}
                  currentSpecId={activeSpec.spec_id}
                  availableSizes={activeSpec.available_sizes}
                  q={q}
                  type={typeArray}
                  fragranceFree={fragranceFreeBool}
                  sulfateFree={sulfateFreeBool}
                  siliconeFree={siliconeFreeBool}
                  unit={unitSystem}
                />
              </div>

              {/* Card 2: ProductTabs */}
              <div className="bg-[#3a2c2c] rounded-xl p-6 border border-[#463737] shadow-sm">
                <ProductTabs
                  product={activeSpec}
                  ingredients={ingredients}
                  whiteLabelAlternatives={whiteLabelAlternatives}
                  q={q}
                  type={typeArray}
                  fragranceFree={fragranceFreeBool}
                  sulfateFree={sulfateFreeBool}
                  siliconeFree={siliconeFreeBool}
                  unit={unitSystem}
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    )
  } catch (err) {
    // Safely handle unknown error
    const error = err instanceof Error ? err : new Error(String(err))
    console.error("Error fetching product data:", error)
    // Fallback error UI
    return (
      <div className="min-h-screen bg-[#271d1d] text-[#FDEDD6]">
        <div className="max-w-7xl mx-auto px-4 py-8 text-center">
          <h2 className="text-2xl text-red-400 mb-4">Something went wrong</h2>
          <p className="mb-6">We couldn't load this product. Please try again later.</p>
          <a
            href="/products"
            className="bg-[#FB8547] text-white px-6 py-2 rounded-lg hover:bg-[#E67640] inline-block"
          >
            Back to Products
          </a>
        </div>
      </div>
    )
  }
}