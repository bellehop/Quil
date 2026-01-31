import { supabase } from "@/lib/supabase"
import { notFound } from "next/navigation"
import BackButton from "./components/BackButton"
import SizeSelector from "../components/SizeSelector"
import ProductTabs from "../components/ProductTabs"
import UnitToggle from "../components/UnitToggle"
import PlatformSearchButtons from "../components/PlatformSearchButtons"

export default async function ProductDetail({
  params,
  searchParams
}: {
  params: Promise<{ id: string }>
  searchParams: Promise<{
    specId?: string;
    q?: string;
    type?: string | string[];
    fragranceFree?: string;
    sulfateFree?: string;
    siliconeFree?: string;
    unit?: 'metric' | 'imperial';
  }>
}) {
  const { id } = await params
  const { specId, q, type, fragranceFree, sulfateFree, siliconeFree, unit } = await searchParams

  // Convert type to array if it's a string
  const typeArray = type ? (Array.isArray(type) ? type : [type]) : undefined

  // Convert special filters to boolean
  const fragranceFreeBool = fragranceFree === 'true'
  const sulfateFreeBool = sulfateFree === 'true'
  const siliconeFreeBool = siliconeFree === 'true'

  // Default to metric if not specified
  const unitSystem = unit === 'imperial' ? 'imperial' : 'metric'

  let finalSpecId = specId
  if (!finalSpecId) {
    const { data: productListing } = await supabase
      .from('product_listings_view')
      .select('primary_spec_id')
      .eq('id', id)
      .single()

    if (!productListing?.primary_spec_id) {
      notFound()
    }
    finalSpecId = productListing.primary_spec_id
  }

  const { data: product } = await supabase
    .from('product_details_view')
    .select('*')
    .eq('product_id', id)
    .eq('spec_id', finalSpecId)
    .single()

  if (!product) {
    notFound()
  }

  const { data: ingredients } = await supabase
    .from('product_ingredients')
    .select('*')
    .or(`spec_id.eq.${finalSpecId},and(spec_id.is.null,product_id.eq.${id})`)
    .order('display_order')

  const { data: sizeAlternatives } = await supabase
    .from('product_details_view')
    .select('*')
    .eq('product_id', id)
    .neq('spec_id', finalSpecId)
    .order('size_clean')

  let whiteLabelAlternatives: any[] = []

  try {
    const { data: rpcAlternatives, error: rpcError } = await supabase
      .rpc('get_white_label_alternatives', {
        current_product_id: id
      })

    if (rpcError) {
      console.error("RPC Full Error:", rpcError)
    }

    if (rpcAlternatives && !rpcError) {
      const mapped = rpcAlternatives.map(item => ({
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
  } catch (error) {
    console.error("Failed to call RPC function:", error)
  }

  console.log('Product Detail Debug:', {
    productId: id,
    specId: finalSpecId,
    whiteLabelAlternativesFound: whiteLabelAlternatives.length
  })

  return (
    <div className="min-h-screen bg-[#271d1d] text-[#FDEDD6]">
      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="mb-8">
          <BackButton
            q={q}
            type={typeArray}
            fragranceFree={fragranceFreeBool}
            sulfateFree={sulfateFreeBool}
            siliconeFree={siliconeFreeBool}
            unit={unitSystem}
          />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* LEFT COLUMN - Image Card */}
          <div className="bg-[#463737] rounded-xl p-6">
            {product.display_image_url ? (
              <img
                src={product.display_image_url}
                alt={product.title}
                className="w-full h-auto rounded-lg max-h-[500px] object-contain"
              />
            ) : (
              <div className="h-[400px] flex items-center justify-center rounded-lg bg-[#5a4848]">
                <span className="text-[#FDEDD6]/50 text-lg">No Image Available</span>
              </div>
            )}

            <div className="mt-6">
              <UnitToggle currentUnit={unitSystem} />
            </div>
          </div>

          {/* RIGHT COLUMN - Stacked Cards */}
          <div className="space-y-6">
            {/* Title */}
            <h1 className="text-3xl md:text-4xl font-bold">{product.title}</h1>
            
            {/* Card 1: SizeSelector */}
            <div className="bg-[#463737] rounded-xl p-6">
              <SizeSelector
                productId={id}
                currentSpecId={finalSpecId}
                availableSizes={product.available_sizes}
                brandName={product.brand_name}
                q={q}
                type={typeArray}
                fragranceFree={fragranceFreeBool}
                sulfateFree={sulfateFreeBool}
                siliconeFree={siliconeFreeBool}
                unit={unitSystem}
              />
            </div>
            
            {/* Card 2: ProductTabs */}
            <div className="bg-[#463737] rounded-xl p-6">
              <ProductTabs
                product={product}
                ingredients={ingredients || []}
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