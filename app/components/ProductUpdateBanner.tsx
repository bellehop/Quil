"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { supabase } from "@/lib/supabase"

export default function ProductUpdateBanner({ 
  productId, 
  productTitle 
}: { 
  productId: string 
  productTitle: string 
}) {
  const [show, setShow] = useState(false)
  const router = useRouter()

  useEffect(() => {
    const channel = supabase
      .channel(`product-${productId}`) // fixed: template literal
      .on(
        'postgres_changes',
        {
          event: 'UPDATE',
          schema: 'public',
          table: 'products',
          filter: `id=eq.${productId}` // fixed: template literal with productId
        },
        () => {
          setShow(true)
        }
      )
      .subscribe()

    return () => {
      supabase.removeChannel(channel)
    }
  }, [productId])

  if (!show) return null

  return (
    <div className="fixed top-0 left-0 right-0 bg-blue-600 text-white px-4 py-3 text-center z-50 shadow-md flex items-center justify-center gap-4">
      <span>
        A new update is available for <strong>{productTitle}</strong>.
        Refresh to see the latest changes.
      </span>
      <button
        onClick={() => {
          router.refresh()
          setShow(false)
        }}
        className="bg-white text-blue-600 px-4 py-1 rounded hover:bg-blue-50 transition"
      >
        Apply
      </button>
    </div>
  )
}