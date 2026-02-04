'use client'
import { useState, useEffect, useCallback } from 'react'
import { useRouter, useSearchParams, usePathname } from 'next/navigation'
import SearchInput from '@/app/components/SearchInput'
import SpecialFilters from './SpecialFilters'

interface SearchAndFilterProps {
  initialSearch?: string
  initialTypes?: string[]
  availableTypes: string[]
  specialFilterCounts?: {
    fragranceFree: number
    sulfateFree: number
    siliconeFree: number
  }
  unit?: 'metric' | 'imperial'
}

export default function SearchAndFilter({
  initialSearch = '',
  initialTypes = [],
  availableTypes,
  specialFilterCounts,
  unit = 'metric'
}: SearchAndFilterProps) {
  const router = useRouter()
  const searchParams = useSearchParams()
  const pathname = usePathname()

  const [query, setQuery] = useState(initialSearch)
  const [selectedTypes, setSelectedTypes] = useState<string[]>(initialTypes)

  // Sync with URL changes
  useEffect(() => {
    setQuery(initialSearch)
    setSelectedTypes(initialTypes)
  }, [initialSearch, initialTypes])

  // URL update helper
  const updateURL = useCallback((newQuery: string, newTypes: string[]) => {
    const params = new URLSearchParams(searchParams.toString())

    if (newQuery) {
      params.set('q', newQuery)
    } else {
      params.delete('q')
    }

    params.delete('type')
    newTypes.forEach(type => params.append('type', type))
    params.set('page', '1')

    // Preserve existing filters
    if (unit === 'imperial') params.set('unit', 'imperial')
    if (searchParams.get('fragranceFree') === 'true') params.set('fragranceFree', 'true')
    if (searchParams.get('sulfateFree') === 'true') params.set('sulfateFree', 'true')
    if (searchParams.get('siliconeFree') === 'true') params.set('siliconeFree', 'true')

    router.push(`${pathname}?${params.toString()}`, { scroll: false })
  }, [router, pathname, searchParams, unit])

  // Handle search submission
  const handleSearch = () => {
    updateURL(query, selectedTypes)
  }

  // Handle search reset
  const handleSearchReset = () => {
    setQuery('')
    updateURL('', selectedTypes)
  }

  // Handle form submit
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    handleSearch()
  }

  // Immediate type toggle with URL update
  const toggleType = (type: string) => {
    const newTypes = selectedTypes.includes(type)
      ? selectedTypes.filter(t => t !== type)
      : [...selectedTypes, type]

    setSelectedTypes(newTypes)
    updateURL(query, newTypes)
  }

  // Clear all filters
  const handleClearAll = () => {
    setQuery('')
    setSelectedTypes([])
    
    const params = new URLSearchParams()
    if (unit === 'imperial') params.set('unit', 'imperial')
    params.set('page', '1')
    
    router.push(`${pathname}?${params.toString()}`, { scroll: false })
  }

  // Read special filters from URL
  const fragranceFree = searchParams.get('fragranceFree') === 'true'
  const sulfateFree = searchParams.get('sulfateFree') === 'true'
  const siliconeFree = searchParams.get('siliconeFree') === 'true'
  const hasSpecialFilters = fragranceFree || sulfateFree || siliconeFree

  return (
    <div className="space-y-6">
      {/* SEARCH SECTION - IDENTICAL TO HOMEPAGE */}
      <form onSubmit={handleSubmit}>
        <div className="bg-[#3a2c2c] rounded-xl p-6 border border-[#463737] shadow-sm">
          <SearchInput
            searchTerm={query}
            onSearchTermChange={setQuery}
            onReset={handleSearchReset}
            placeholder="Search by product name or brand..."
          />
        </div>
      </form>

      {/* Product Type Filter */}
      <div className="bg-[#3a2c2c] rounded-xl p-6 border border-[#463737] shadow-sm">
        <label className="block text-sm font-medium text-[#FDEDD6] mb-2">
          Filter by Type (Auto-apply when clicked)
        </label>
        <div className="flex flex-wrap gap-2">
          {availableTypes.map((type) => (
            <button
              key={type}
              type="button"
              onClick={() => toggleType(type)}
              className={`px-4 py-2.5 rounded-lg text-sm font-medium transition-all ${
                selectedTypes.includes(type)
                  ? 'bg-[#e26139] text-white border-[#e26139] shadow-md'
                  : 'bg-[#463737] text-[#FDEDD6]/90 border border-[#5a4848] hover:bg-[#5a4848] hover:border-[#7a6868]'
              }`}
            >
              {type}
            </button>
          ))}
        </div>
      </div>

      {/* Special Filters Component */}
      <div className="bg-[#3a2c2c] rounded-xl p-6 border border-[#463737] shadow-sm">
        <SpecialFilters counts={specialFilterCounts} unit={unit} />
      </div>

      {/* Active Filters Display */}
      {(query || selectedTypes.length > 0 || hasSpecialFilters) && (
        <div className="bg-[#463737] rounded-xl p-4 border border-[#5a4848]">
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-sm font-medium text-[#FDEDD6]/90">Active Filters</h3>
            <button
              type="button"
              onClick={handleClearAll}
              className="text-sm text-[#e26139] hover:text-[#d4532e] font-medium transition-colors"
            >
              Clear all
            </button>
          </div>
          
          <div className="flex flex-wrap gap-2 text-sm">
            {query && (
              <span className="bg-[#5a4848] text-[#FDEDD6] px-3 py-1.5 rounded-md border border-[#7a6868]">
                Search: "{query}"
              </span>
            )}
            {selectedTypes.map((type) => (
              <span key={type} className="bg-[#5a4848] text-[#FDEDD6] px-3 py-1.5 rounded-md border border-[#7a6868]">
                {type}
              </span>
            ))}
            {fragranceFree && (
              <span className="bg-green-900/30 text-green-300 px-3 py-1.5 rounded-md border border-green-800">
                Fragrance-Free
              </span>
            )}
            {sulfateFree && (
              <span className="bg-blue-900/30 text-blue-300 px-3 py-1.5 rounded-md border border-blue-800">
                Sulfate-Free
              </span>
            )}
            {siliconeFree && (
              <span className="bg-purple-900/30 text-purple-300 px-3 py-1.5 rounded-md border border-purple-800">
                Silicone-Free
              </span>
            )}
          </div>
        </div>
      )}
    </div>
  )
}