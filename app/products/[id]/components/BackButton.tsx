"use client"
import { useRouter } from 'next/navigation'

interface BackButtonProps {
  q?: string
  type?: string[]
  fragranceFree?: boolean
  sulfateFree?: boolean
  siliconeFree?: boolean
  unit?: 'metric' | 'imperial'
  page?: string | number  // <-- ADD THIS
}

export default function BackButton({
  q,
  type,
  fragranceFree,
  sulfateFree,
  siliconeFree,
  unit,
  page  // <-- ADD THIS
}: BackButtonProps) {
  const router = useRouter()

  const handleBack = () => {
    // Build URL to products page with preserved filters
    const params = new URLSearchParams()

    if (q) params.set('q', q)

    if (type && type.length > 0) {
      type.forEach(t => params.append('type', t))
    }

    // Add the three special filters
    if (fragranceFree) params.set('fragranceFree', 'true')
    if (sulfateFree) params.set('sulfateFree', 'true')
    if (siliconeFree) params.set('siliconeFree', 'true')
    
    // Add unit parameter
    if (unit && unit === 'imperial') params.set('unit', 'imperial')
    
    // ADD THIS: Preserve the page parameter
    if (page && page !== 1 && page !== '1') {
      params.set('page', page.toString())
    }

    const queryString = params.toString()
    const destination = queryString ? `/products?${queryString}` : '/products'

    router.push(destination)
  }

  return (
    <button
      onClick={handleBack}
      className="text-[#e26139] hover:text-[#d4532e] transition-colors inline-flex items-center gap-2 font-medium"
    >
      ← Back to Products
    </button>
  )
}