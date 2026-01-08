import { supabase } from '@/lib/supabase'

export async function getProductTypes() {
  const { data: allSpecs } = await supabase
    .from('specs')
    .select('category_path')
    .not('category_path', 'is', null)
    .limit(100)

  const uniqueTypes = [...new Set(
    allSpecs
      ?.map(spec => {
        const path = spec.category_path as string
        return path?.split('>')?.pop()?.trim()
      })
      .filter(Boolean)
  )].sort()

  return uniqueTypes
}
