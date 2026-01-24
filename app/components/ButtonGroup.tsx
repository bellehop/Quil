"use client"
import { useRouter } from 'next/navigation'

export default function ButtonGroup() {
  const router = useRouter()

  const handleBrowseProducts = () => {
    router.push('/products')
  }

  return (
    <div className="text-center mt-8">
      <button
        onClick={handleBrowseProducts}
        className="bg-[#e26139] hover:bg-[#d4532e] text-white font-semibold py-3 px-6 rounded-lg transition-colors"
      >
        Browse Products
      </button>
    </div>
  )
}
