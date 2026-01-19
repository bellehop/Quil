import { supabase } from '@/lib/supabase'

export async function getProductTypes() {
  // Get all product_types arrays from the view
  const { data: products } = await supabase
    .from('product_listings_view')
    .select('product_types')

  // Flatten and deduplicate
  const allTypes = products?.flatMap(p => p.product_types || []) || []
  const uniqueTypes = [...new Set(allTypes)].sort()

  return uniqueTypes
}
