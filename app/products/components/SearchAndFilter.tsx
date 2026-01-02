'use client'

import { useRouter, useSearchParams } from 'next/navigation'
import { useState, useEffect } from 'react'

interface SearchAndFilterProps {
  initialSearch?: string
  initialTypes?: string[]
  availableTypes: string[]
}

export default function SearchAndFilter({
  initialSearch = '',
  initialTypes = [],
  availableTypes
}: SearchAndFilterProps) {
  const router = useRouter()
  const searchParams = useSearchParams()
  
  const [search, setSearch] = useState(initialSearch)
  const [selectedTypes, setSelectedTypes] = useState<string[]>(initialTypes)

  // Update URL when filters change
  useEffect(() => {
    const params = new URLSearchParams(searchParams.toString())
    
    if (search) {
      params.set('q', search)
    } else {
      params.delete('q')
    }
    
    if (selectedTypes.length > 0) {
      selectedTypes.forEach(type => params.append('type', type))
    } else {
      params.delete('type')
    }
    
    // Update URL without page reload (shallow)
    router.push(`?${params.toString()}`, { scroll: false })
  }, [search, selectedTypes, router, searchParams])

  return (
    <div className="bg-[#463737] rounded-lg p-6 mb-8">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Search Input */}
        <div>
          <label className="block text-sm font-medium text-[#FDEDD6] mb-2">
            Search Products
          </label>
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Type to search..."
            className="w-full px-4 py-2 bg-[#5a4848] text-[#FDEDD6] rounded-lg border border-[#7a6868] focus:outline-none focus:ring-2 focus:ring-[#e26139]"
          />
        </div>

        {/* Product Type Filter */}
        <div>
          <label className="block text-sm font-medium text-[#FDEDD6] mb-2">
            Filter by Type
          </label>
          <div className="flex flex-wrap gap-2">
            {availableTypes.map((type) => (
              <button
                key={type}
                onClick={() => {
                  setSelectedTypes(prev =>
                    prev.includes(type)
                      ? prev.filter((t) => t !== type)
                      : [...prev, type]
                  )
                }}
                className={`px-3 py-1 rounded-full text-sm transition-colors ${
                  selectedTypes.includes(type)
                    ? 'bg-[#e26139] text-white'
                    : 'bg-[#5a4848] text-[#FDEDD6] hover:bg-[#6a5858]'
                }`}
              >
                {type}
              </button>
            ))}
          </div>
        </div>
      </div>
      
      {/* Active Filters Display */}
      {(search || selectedTypes.length > 0) && (
        <div className="mt-4 pt-4 border-t border-[#5a4848]">
          <div className="flex items-center gap-2 text-sm">
            <span className="text-[#FDEDD6]/70">Active filters:</span>
            {search && (
              <span className="bg-[#5a4848] px-2 py-1 rounded">
                Search: "{search}"
              </span>
            )}
            {selectedTypes.map((type) => (
              <span key={type} className="bg-[#5a4848] px-2 py-1 rounded">
                {type}
              </span>
            ))}
            <button
              onClick={() => {
                setSearch('')
                setSelectedTypes([])
              }}
              className="ml-auto text-[#e26139] hover:text-[#d4532e]"
            >
              Clear all
            </button>
          </div>
        </div>
      )}
    </div>
  )
}
