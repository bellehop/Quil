"use client"

import { useRouter } from 'next/navigation'

export default function ButtonGroup() {
  const router = useRouter()

  const handleBrowseProducts = () => {
    localStorage.setItem('browseMode', 'browse')
    localStorage.setItem('globalSearchInput', '')
    localStorage.setItem('selectedProductTypes', JSON.stringify([]))
    router.push('/products')
  }

  const handleRecentProducts = () => {
    localStorage.setItem('browseMode', 'recent')
    localStorage.setItem('globalSearchInput', '')
    localStorage.setItem('selectedProductTypes', JSON.stringify([]))
    router.push('/products')
  }

  return (
    <div className="flex flex-col sm:flex-row gap-4 justify-center mt-8">
      <button
        onClick={handleBrowseProducts}
        className="bg-[#e26139] hover:bg-[#d4532e] text-white font-semibold py-3 px-6 rounded-lg transition-colors"
      >
        Browse Products
      </button>
      <button
        onClick={handleRecentProducts}
        className="bg-[#463737] hover:bg-[#5a4848] text-white font-semibold py-3 px-6 rounded-lg transition-colors border border-[#e26139]"
      >
        Recent Products
      </button>
    </div>
  )
}
