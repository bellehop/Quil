"use client"

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import SearchInput from "./SearchInput"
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
      {/* Search Container - ORIGINAL STRUCTURE, EXTRACTED LOGIC */}
      <div className="bg-[#3a2c2c] rounded-xl p-6 border border-[#463737] mb-8">
        <SearchInput
          searchTerm={searchTerm}
          onSearchTermChange={setSearchTerm}
          onReset={handleReset}
          placeholder="Search Product"
        />
      </div>
      
      {/* Product Type Filter - UNCHANGED */}
      <div className="mb-8">
        <ProductTypeFilter 
          productTypes={productTypes}
          onTypesChange={setSelectedTypes}
        />
      </div>
    </form>
  )
}

