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
import AffiliateLinks from "../components/AffiliateLinks"
import PlatformSearchButtons from "../components/PlatformSearchButtons"
import type { Metadata } from 'next'
import { generatePageMetadata } from '@/lib/metadata'
import Image from 'next/image'
function getPrimarySpecId(specs: any[]): string | null {
  if (!specs.length) return null
  return specs.sort((a, b) => (a.size_clean || 0) - (b.size_clean || 0))[0].id
}
// ✅ FIX 1: Updated generateMetadata for better SEO
export async function generateMetadata({ params }: { params: Promise<{ locale: string; id: string }> }): Promise<Metadata> {
  const { locale, id } = await params
  
  // 1. Fetch the translated product data
  const { data: product } = await supabase
    .rpc('get_product_detail', {
      p_product_id: id,
      p_locale: locale
    })
    
  // 2. Fetch available locales for the hreflang alternate links
  const { data: baseProduct } = await supabase
    .from('products')
    .select('available_locales')
    .eq('id', id)
    .maybeSingle()
  // Return 404 metadata if product doesn't exist
  if (!product) {
    return {
      title: 'Product Not Found',
      description: 'The requested product could not be found.',
      robots: { index: false },
    }
  }
  // Provide fallback description if null
  const defaultDescription = `Discover ${product.title} on Quillabel. View ingredients, specs, and where to buy.`
  return {
    title: product.title, 
    description: product.description || defaultDescription,
    ...generatePageMetadata({
      locale,
      path: `/products/${id}`,
      ...(baseProduct?.available_locales && { availableLocales: baseProduct.available_locales }),
    })
  }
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
        {/* Layout: flex on mobile, grid on desktop (using separate containers) */}
        <div className="flex flex-col lg:grid lg:grid-cols-2 gap-8 md:gap-12">
          {/* --- DESKTOP LEFT COLUMN (hidden on mobile) --- */}
          <div className="hidden lg:flex lg:flex-col gap-8">
            {/* Image */}
            <div className="bg-surface rounded-xl overflow-hidden border border-border">
              {displayImage ? (
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-surface-active">
                  <Image
                    src={displayImage}
                    alt={product.title}
                    fill
                    priority
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className="object-contain p-2"
                  />
                </div>
              ) : (
                <div className="h-[400px] bg-surface-active flex items-center justify-center">
                  <span className="text-muted text-lg">{tDetail('noImage')}</span>
                </div>
              )}
              <div className="p-4 border-t border-border">
                <SpecialFilterBadges
                  fragrance_free={product.fragrance_free}
                  sulfate_free={product.sulfate_free}
                  silicone_free={product.silicone_free}
                />
              </div>
            </div>
            {/* Description */}
            {product.description && (
              <div className="bg-surface rounded-xl p-6 border border-border">
                <p className="text-foreground/90 leading-relaxed">{product.description}</p>
              </div>
            )}
            {/* Where to Buy */}
            <div className="bg-surface rounded-xl p-6 border border-border space-y-6">
              {activeSpec.affiliate_links && activeSpec.affiliate_links.length > 0 && (
                <div className="mb-6">
                  <AffiliateLinks links={activeSpec.affiliate_links} />
                </div>
              )}
              <PlatformSearchButtons 
                productTitle={product.title} 
                showTopBorder={activeSpec.affiliate_links && activeSpec.affiliate_links.length > 0}
              />
            </div>
          </div>
          {/* --- DESKTOP RIGHT COLUMN (hidden on mobile) --- */}
          <div className="hidden lg:flex lg:flex-col gap-8">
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
                product={{ ...product, description: null }}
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
          
          {/* --- MOBILE ONLY (ordered via flex, hidden on desktop) --- */}
          <h1 className="lg:hidden text-3xl md:text-4xl font-bold">{product.title}</h1>
          <div className="lg:hidden bg-surface rounded-xl overflow-hidden border border-border">
            {displayImage ? (
              <div className="relative aspect-square w-full overflow-hidden bg-surface-active">
                <Image
                  src={displayImage}
                  alt={product.title}
                  fill
                  priority
                  sizes="100vw"
                  className="object-contain p-2"
                />
              </div>
            ) : (
              <div className="h-[400px] bg-surface-active flex items-center justify-center">
                <span className="text-muted text-lg">{tDetail('noImage')}</span>
              </div>
            )}
            <div className="p-4 border-t border-border">
              <SpecialFilterBadges
                fragrance_free={product.fragrance_free}
                sulfate_free={product.sulfate_free}
                silicone_free={product.silicone_free}
              />
            </div>
          </div>
          
          {/* ✅ FIX 2: Updated mobile padding from p-6 to p-4 sm:p-6 */}
          {product.description && (
            <div className="lg:hidden bg-surface rounded-xl p-4 sm:p-6 border border-border">
              <p className="text-foreground/90 leading-relaxed">{product.description}</p>
            </div>
          )}
          {/* Tabs appear after description on mobile */}
          <div className="lg:hidden bg-surface rounded-xl p-4 sm:p-6 border border-border shadow-sm">
            <ProductTabs
              product={{ ...product, description: null }}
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
          {/* Size Selector appears after tabs on mobile */}
          <div className="lg:hidden bg-surface rounded-xl p-4 sm:p-6 border border-border shadow-sm">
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
          {/* Where to Buy appears last on mobile */}
          <div className="lg:hidden bg-surface rounded-xl p-4 sm:p-6 border border-border space-y-6">
            {activeSpec.affiliate_links && activeSpec.affiliate_links.length > 0 && (
              <div className="mb-6">
                <AffiliateLinks links={activeSpec.affiliate_links} />
              </div>
            )}
            <PlatformSearchButtons 
              productTitle={product.title} 
              showTopBorder={activeSpec.affiliate_links && activeSpec.affiliate_links.length > 0}
            />
          </div>
        </div>
      </div>
    </div>
  )
}