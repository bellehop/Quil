export const revalidate = 300 // 5 minutes cache

import { supabase } from "@/lib/supabase"
import { notFound } from "next/navigation"
import { redirect } from "@/i18n/navigation"
import { getTranslations } from 'next-intl/server'
import BackButton from "./components/BackButton"
import SizeSelector from "../components/SizeSelector"
import ProductTabs from "../components/ProductTabs"
import ProductUpdateBanner from "@/app/components/ProductUpdateBanner"
import ProductSchema from "@/app/components/ProductSchema"
import type { Metadata } from 'next'
import { generatePageMetadata } from '@/lib/metadata'

// Define the shape of the data returned by the RPC
type WhiteLabelAlternative = {
  product_id: string
  title: string
  brand_name: string
  display_image_url?: string
  spec_id?: string // This stays because it comes from the white label RPC
  size?: string
  size_clean?: number
  size_unit?: string
}

// Helper to determine primary spec (e.g., smallest size)
function getPrimarySpecId(specs: any[]): string | null {
  if (!specs.length) return null
  // Sort by size_clean ascending
  return specs.sort((a, b) => (a.size_clean || 0) - (b.size_clean || 0))[0].id // FIX: use .id, not .spec_id
}

export async function generateMetadata({ params }: { params: Promise<{ locale: string; id: string }> }): Promise<Metadata> {
  const { locale, id } = await params

  const { data: product, error } = await supabase
    .from('products')
    .select('available_locales')
    .eq('id', id)
    .maybeSingle()

  if (error || !product) {
    return {}
  }

  return generatePageMetadata({
    locale,
    path: `/products/${id}`,
    ...(product.available_locales && { availableLocales: product.available_locales }),
  })
}

export default async function ProductDetail({
  params,
  searchParams
}: {
  params: Promise<{ locale: string; id: string }>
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
  const { locale, id } = await params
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

  const tDetail = await getTranslations('ProductDetail')

  // ---------- STEP 1: Fetch product data using new RPC ----------
  const { data: product, error } = await supabase
    .rpc('get_product_detail', {
      p_product_id: id,
      p_locale: locale
    })

  if (error || !product) {
    console.error('Error fetching product:', error)
    notFound()
  }

  const allSpecs = product.specs || []

  // ---------- STEP 2: Determine active spec (with fallback redirect) ----------
  // FIX: compare specId from URL with s.id (from specs table)
  const requestedSpec = specId ? allSpecs.find((s: any) => s.id === specId) : null
  let activeSpec

  if (requestedSpec) {
    activeSpec = requestedSpec
  } else {
    const primarySpecId = getPrimarySpecId(allSpecs)
    if (!primarySpecId) {
      console.error(`No specs found for product ${id}`)
      notFound()
    }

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

// ---------- STEP 3: Fetch alternatives (parallel, non‑critical) ----------
let whiteLabelAlternatives: any[] = []
try {
  const rpcResult = await supabase.rpc('get_white_label_alternatives', {
    current_product_id: id
  })

  if (rpcResult.data && !rpcResult.error) {
    const uniqueIds = new Set()
    
    // Map the raw RPC result to match the WhiteLabelItem interface
    whiteLabelAlternatives = rpcResult.data
      .map((item: any) => ({
        id: item.product_id,                // product_id → id
        title: item.title,
        brand_name: item.brand_name,
        image_url: item.display_image_url,  // display_image_url → image_url
        primary_spec_id: item.spec_id,      // spec_id → primary_spec_id
        // product_types may not be present in RPC; if missing, it will be undefined (handled gracefully)
      }))
      .filter((item: any) => item.id !== id)                  // Exclude current product
      .filter((item: any) => {
        if (uniqueIds.has(item.id)) return false
        uniqueIds.add(item.id)
        return true
      })
  }
} catch (err) {
  console.error("Failed to fetch alternatives (non-critical):", err)
}

  // ---------- STEP 4: Render ----------
  // FIX: spec image field is 'image_url' (from specs table), not 'display_image_url'
  const displayImage = activeSpec.image_url || product.image_url

  return (
    <div className="min-h-screen bg-[#271d1d] text-[#FDEDD6]">
      <ProductUpdateBanner productId={id} productTitle={product.title} />

      {/* Pass merged product + activeSpec to schema so it has all fields */}
      <ProductSchema product={{ ...product, ...activeSpec }} />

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
          <div className="bg-[#3a2c2c] rounded-xl p-6 border border-[#463737] shadow-sm">
            {displayImage ? (
              <img
                src={displayImage}
                alt={product.title}
                className="w-full h-auto rounded-lg max-h-[500px] object-contain"
              />
            ) : (
              <div className="h-[400px] flex items-center justify-center rounded-lg bg-[#463737] border border-[#5a4848]">
                <span className="text-[#FDEDD6]/50 text-lg">{tDetail('noImage')}</span>
              </div>
            )}
          </div>

          <div className="space-y-6">
            <h1 className="text-3xl md:text-4xl font-bold">{product.title}</h1>

            <div className="bg-[#3a2c2c] rounded-xl p-6 border border-[#463737] shadow-sm">
              <SizeSelector
                productId={id}
                currentSpecId={activeSpec.id} // FIX: use .id
                availableSizes={allSpecs}
                q={q}
                type={typeArray}
                fragranceFree={fragranceFreeBool}
                sulfateFree={sulfateFreeBool}
                siliconeFree={siliconeFreeBool}
                unit={unitSystem}
              />
            </div>

            <div className="bg-[#3a2c2c] rounded-xl p-6 border border-[#463737] shadow-sm">
              <ProductTabs
                product={product}
                activeSpec={activeSpec}
                ingredients={product.ingredients_list || []}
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
}