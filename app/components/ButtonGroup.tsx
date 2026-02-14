"use client"
import { useRouter } from 'next/navigation'

export default function ButtonGroup() {
  const router = useRouter()

  const handleBrowseProducts = () => {
    router.push('/products')
  }

  return (
    <div className="text-center">
      <button
        onClick={handleBrowseProducts}
        className="bg-[#e26139] hover:bg-[#d4532e] text-white font-semibold py-4 px-8 rounded-lg text-xl transition-colors"
      >
        Browse Products
      </button>
    </div>
  )
}