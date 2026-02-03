"use client"

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import ProductTypeFilter from "./ProductTypeFilter"

interface HomeFormProps {
  productTypes: string[]
}

export default function HomeForm({ productTypes }: HomeFormProps) {
  const router = useRouter()
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedTypes, setSelectedTypes] = useState<string[]>([])

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault()
    
    const params = new URLSearchParams()
    
    if (searchTerm.trim()) {
      params.set('q', searchTerm.trim())
    }
    
    selectedTypes.forEach(type => {
      params.append('type', type)
    })
    
    const queryString = params.toString()
    const url = queryString ? `/products?${queryString}` : '/products'
    router.push(url)
  }

  const handleReset = () => {
    setSearchTerm("")
    setSelectedTypes([])
  }

  return (
    <form onSubmit={handleSearch} className="w-full max-w-2xl mx-auto">
      {/* Search Container */}
      <div className="bg-[#240006] rounded-3xl p-4 border-2 border-[#cc6322] mb-8">
        <div className="flex gap-2">
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search Product"
            className="flex-1 bg-transparent text-white placeholder-gray-400 border-none outline-none px-4 py-2 focus:ring-0 focus:outline-none"
          />
          <button
            type="button"
            onClick={handleReset}
            className="bg-gray-700 text-white px-4 py-2 rounded-lg hover:bg-gray-600 transition-colors"
          >
            Reset
          </button>
          <button
            type="submit"
            className="bg-[#ff6b35] text-white px-6 py-2 rounded-lg hover:bg-orange-600 transition-colors"
          >
            Search
          </button>
        </div>
      </div>
      
      {/* Product Type Filter - Pass fetched types */}
      <div className="mb-8">
        <ProductTypeFilter 
          productTypes={productTypes}
          onTypesChange={setSelectedTypes}
        />
      </div>
    </form>
  )
}

