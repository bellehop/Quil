'use client'

import { useState } from 'react'
import { useRouter } from '@/i18n/navigation'
import { useTranslations } from 'next-intl'
import SearchInput from "./SearchInput"
import ProductTypeFilter from "./ProductTypeFilter"

interface HomeFormProps {
  productTypes: string[]
}

export default function HomeForm({ productTypes }: HomeFormProps) {
  const router = useRouter()
  const t = useTranslations('Common')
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
      <div className="bg-[#3a2c2c] rounded-xl p-6 border border-[#463737] mb-8">
        <SearchInput
          searchTerm={searchTerm}
          onSearchTermChange={setSearchTerm}
          onReset={handleReset}
          placeholder={t('productSearchPlaceholder')}
        />
      </div>
      
      {/* Product Type Filter */}
      <div className="mb-8">
        <ProductTypeFilter 
          productTypes={productTypes}
          onTypesChange={setSelectedTypes}
        />
      </div>
    </form>
  )
}