export const revalidate = 300 // 5 minutes // Cache for 1 hour

import { supabase } from "@/lib/supabase"
import { notFound } from "next/navigation"
import BackButton from "./components/BackButton"
import SizeSelector from "../components/SizeSelector"
import ProductTabs from "../components/ProductTabs"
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
    page?: string; // <-- ADD THIS
  }>
}) {
  const { id } = await params
  const { specId, q, type, fragranceFree, sulfateFree, siliconeFree, unit, page } = await searchParams // <-- ADD page HERE
  const typeArray = type ? (Array.isArray(type) ? type : [type]) : undefined
  const fragranceFreeBool = fragranceFree === 'true'
  const sulfateFreeBool = sulfateFree === 'true'
  const siliconeFreeBool = siliconeFree === 'true'
  const unitSystem = unit === 'imperial' ? 'imperial' : 'metric'
  const currentPage = page || '1' // <-- ADD THIS
  
  let finalSpecId = specId
  
  // QUERY 1: Only if needed (get primary_spec_id) - This remains sequential because it's conditional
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
  
  // ===== PARALLEL QUERIES 2-5 =====
  try {
    const [
      productResult,
      ingredientsResult,
      sizeAlternativesResult,
      rpcResult
    ] = await Promise.all([
      // Query 2: Main product details (uses product_details_view with security_invoker)
      supabase
        .from('product_details_view')
        .select('*')
        .eq('product_id', id)
        .eq('spec_id', finalSpecId)
        .single(),
      
      // Query 3: Ingredients (has indexes)
      supabase
        .from('product_ingredients')
        .select('*')
        .or(`spec_id.eq.${finalSpecId},and(spec_id.is.null,product_id.eq.${id})`)
        .order('display_order'),
      
      // Query 4: Size alternatives
      supabase
        .from('product_details_view')
        .select('*')
        .eq('product_id', id)
        .neq('spec_id', finalSpecId)
        .order('size_clean'),
      
      // Query 5: RPC call - wrap in error handling (non-critical)
      (async () => {
        try {
          return await supabase.rpc('get_white_label_alternatives', {
            current_product_id: id
          })
        } catch (error) {
          console.error("RPC call failed (non-critical):", error.message)
          return { data: null, error }
        }
      })()
    ])
    
    // Handle results
    if (!productResult.data) {
      notFound()
    }
    
    const product = productResult.data
    const ingredients = ingredientsResult.data || []
    const sizeAlternatives = sizeAlternativesResult.data || []
    
    // Process RPC result (non-critical - can be empty)
    let whiteLabelAlternatives: any[] = []
    if (rpcResult && rpcResult.data && !rpcResult.error) {
      const mapped = rpcResult.data.map(item => ({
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
      specId: finalSpecId,
      whiteLabelAlternativesFound: whiteLabelAlternatives.length,
      hasIndexes: true,
      queryMode: 'parallel',
      viewsFixed: true,
      cacheEnabled: true,
      currentPage: currentPage // <-- ADD THIS TO DEBUG LOG
    })
    
    return (
      <div className="min-h-screen bg-[#271d1d] text-[#FDEDD6]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-10">
          <div className="mb-8">
            <BackButton
              q={q}
              type={typeArray}
              fragranceFree={fragranceFreeBool}
              sulfateFree={sulfateFreeBool}
              siliconeFree={siliconeFreeBool}
              unit={unitSystem}
              page={currentPage} // <-- ADD THIS
            />
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-12">
            {/* LEFT COLUMN - Image Card (No UnitToggle here) */}
            <div className="bg-[#3a2c2c] rounded-xl p-6 border border-[#463737] shadow-sm">
              {product.display_image_url ? (
                <img
                  src={product.display_image_url}
                  alt={product.title}
                  className="w-full h-auto rounded-lg max-h-[500px] object-contain"
                />
              ) : (
                <div className="h-[400px] flex items-center justify-center rounded-lg bg-[#463737] border border-[#5a4848]">
                  <span className="text-[#FDEDD6]/50 text-lg">No Image Available</span>
                </div>
              )}
            </div>
            {/* RIGHT COLUMN - Stacked Cards */}
            <div className="space-y-6">
              <h1 className="text-3xl md:text-4xl font-bold">{product.title}</h1>
              
              {/* Card 1: SizeSelector (Now has the Unit Toggle built-in) */}
              <div className="bg-[#3a2c2c] rounded-xl p-6 border border-[#463737] shadow-sm">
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
              
              {/* Card 2: ProductTabs (Already contains PlatformSearchButtons inside tabs) */}
              <div className="bg-[#3a2c2c] rounded-xl p-6 border border-[#463737] shadow-sm">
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
    
  } catch (error) {
    console.error("Error fetching product data:", error)
    notFound()
  }
}

