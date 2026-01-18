"use client"
import { useRouter } from 'next/navigation'

interface BackButtonProps {
  q?: string
  type?: string[]
}

export default function BackButton({ q, type }: BackButtonProps) {
  const router = useRouter()
  
  const handleBack = () => {
    // Build URL to products page with preserved filters
    const params = new URLSearchParams()
    
    if (q) params.set('q', q)
    
    if (type && type.length > 0) {
      type.forEach(t => params.append('type', t))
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
