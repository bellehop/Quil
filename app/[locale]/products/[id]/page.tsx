export const revalidate = 300 // 5 minutes cache

import { supabase } from "@/lib/supabase"
import { notFound } from "next/navigation"
import { redirect } from "next/navigation"

import { getTranslations } from 'next-intl/server'
import BackButton from "@/app/components/BackButton"
import SizeSelector from "../components/SizeSelector"
import ProductTabs from "../components/ProductTabs"
import ProductUpdateBanner from "@/app/components/ProductUpdateBanner"
import ProductSchema from "@/app/components/ProductSchema"
import SpecialFilterBadges from "../components/SpecialFilterBadges"
// New imports for left column sections
import AffiliateLinks from "../components/AffiliateLinks"
import PlatformSearchButtons from "../components/PlatformSearchButtons"
import type { Metadata } from 'next'
import { generatePageMetadata } from '@/lib/metadata'

function getPrimarySpecId(specs: any[]): string | null {
  if (!specs.length) return null
  return specs.sort((a, b) => (a.size_clean || 0) - (b.size_clean || 0))[0].id
}

export async function generateMetadata({ params }: { params: Promise<{ locale: string; id: string }> }): Promise<Metadata> {
  const { locale, id } = await params
  const { data: product, error } = await supabase
    .from('products')
    .select('available_locales')
    .eq('id', id)
    .maybeSingle()
  if (error || !product) return {}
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

    redirect(`/${locale}/products/${id}?${params.toString()}`)
  }

  let whiteLabelAlternatives: any[] = []
  const { data: rpcData, error: rpcError } = await supabase
    .rpc('get_white_label_alternatives', {
      current_product_id: id,
      p_locale: locale
    })
    .throwOnError()

  if (rpcError) {
    console.error("!!! RPC Error in get_white_label_alternatives:", rpcError)
  } else if (rpcData) {
    const uniqueIds = new Set()
    whiteLabelAlternatives = rpcData
      .map((item: any) => ({
        id: item.product_id,
        title: item.title,
        brand_name: item.brand_name,
        image_url: item.display_image_url,
        primary_spec_id: item.spec_id,
        product_types: item.product_types || [],
      }))
      .filter((item: any) => item.id !== id)
      .filter((item: any) => {
        if (uniqueIds.has(item.id)) return false
        uniqueIds.add(item.id)
        return true
      })
  }

  const displayImage = activeSpec.image_url || product.image_url

  return (
    <div className="min-h-screen bg-background text-foreground">
      <ProductUpdateBanner productId={id} productTitle={product.title} />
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
        {/* Left column: image, badges, description, combined buy section */}
        <div className="space-y-4">
          {/* Image Card with badges inside */}
          <div className="bg-surface rounded-xl overflow-hidden border border-border">
            {displayImage ? (
              <img
                src={displayImage}
                alt={product.title}
                className="w-full h-auto object-contain max-h-[500px]"
              />
            ) : (
              <div className="h-[400px] bg-surface-active flex items-center justify-center">
                <span className="text-muted text-lg">{tDetail('noImage')}</span>
              </div>
            )}
            {/* Badges at bottom of image card */}
            <div className="p-4 border-t border-border">
              <SpecialFilterBadges
                fragrance_free={product.fragrance_free}
                sulfate_free={product.sulfate_free}
                silicone_free={product.silicone_free}
              />
            </div>
          </div>

          {/* Description (always visible) */}
          {product.description && (
            <div className="bg-surface rounded-xl p-6 border border-border">
              <p className="text-foreground/90 leading-relaxed">{product.description}</p>
            </div>
          )}

          {/* Combined Where to Buy & Platform Search card */}
          <div className="bg-surface rounded-xl p-6 border border-border">
            {activeSpec.affiliate_links && activeSpec.affiliate_links.length > 0 && (
              <div className={activeSpec.affiliate_links.length > 0 ? "mb-6" : ""}>
                <AffiliateLinks links={activeSpec.affiliate_links} />
              </div>
            )}
            <PlatformSearchButtons productTitle={product.title} />
          </div>
        </div>

          {/* Right column: title, size selector, tabs (description hidden) */}
          <div className="space-y-6">
            <h1 className="text-3xl md:text-4xl font-bold">{product.title}</h1>

            <div className="bg-surface rounded-xl p-6 border border-border shadow-sm">
              <SizeSelector
                productId={id}
                currentSpecId={activeSpec.id}
                availableSizes={allSpecs}
                q={q}
                type={typeArray}
                fragranceFree={fragranceFreeBool}
                sulfateFree={sulfateFreeBool}
                siliconeFree={siliconeFreeBool}
                unit={unitSystem}
              />
            </div>

            <div className="bg-surface rounded-xl p-6 border border-border shadow-sm">
              <ProductTabs
                product={{
                  ...product,
                  description: null // Hide description in tabs since it's shown above
                }}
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