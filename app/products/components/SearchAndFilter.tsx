'use client'
import { useState, useEffect, useCallback } from 'react'
import { useRouter, useSearchParams, usePathname } from 'next/navigation'
import { Search, X } from 'lucide-react'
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

  // Sync with URL changes (back button support)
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

    // CRITICAL FIX: Reset to page 1 when filters change
    params.set('page', '1')
    
    // Preserve unit if set
    if (unit === 'imperial') {
      params.set('unit', 'imperial')
    }

    router.push(`${pathname}?${params.toString()}`, { scroll: false })
  }, [router, pathname, searchParams, unit])

  // Submit form (search button or Enter key)
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    updateURL(query, selectedTypes)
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
    // Navigate to base path with page=1 and preserve unit
    const params = new URLSearchParams()
    if (unit === 'imperial') params.set('unit', 'imperial')
    params.set('page', '1')
    router.push(`${pathname}?${params.toString()}`, { scroll: false })
  }

  // Clear search only
  const handleClearSearch = () => {
    setQuery('')
    // Don't update URL until search button is clicked
  }

  // Read special filters from URL for "Active Filters" display
  const fragranceFree = searchParams.get('fragranceFree') === 'true'
  const sulfateFree = searchParams.get('sulfateFree') === 'true'
  const siliconeFree = searchParams.get('siliconeFree') === 'true'
  const hasSpecialFilters = fragranceFree || sulfateFree || siliconeFree

  return (
    <div className="bg-[#2a1e1e] rounded-lg p-6 mb-8">
      {/* Search Form */}
      <form onSubmit={handleSubmit}>
        <div className="grid grid-cols-1 md:grid-cols-[1fr_auto] gap-6 mb-6">
          <div className="relative">
            <label className="block text-sm font-medium text-[#FDEDD6] mb-2">
              Search Products
            </label>
            <div className="relative">
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Type to search... (Press Enter or Click Search)"
                className="w-full pl-10 pr-10 py-2 bg-[#5a4848] text-[#FDEDD6] rounded-lg border border-[#7a6868] focus:outline-none focus:ring-2 focus:ring-[#e26139]"
              />
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-[#FDEDD6]/50 w-4 h-4" />
              {query && (
                <button
                  type="button"
                  onClick={handleClearSearch}
                  className="absolute right-3 top-1/2 transform -translate-y-1/2 text-[#FDEDD6]/50 hover:text-[#FDEDD6]"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>
          </div>
          <div className="flex items-end">
            <button
              type="submit"
              className="bg-[#e26139] hover:bg-[#d4532e] shadow-md hover:shadow-lg transition-all shadow-md hover:shadow-lg shadow-md hover:shadow-lg text-white font-medium py-2 px-6 rounded transition-colors h-[42px]"
            >
              Search
            </button>
          </div>
        </div>
      </form>

      {/* Product Type Filter */}
      <div>
        <label className="block text-sm font-medium text-[#FDEDD6] mb-2">
          Filter by Type (Auto-apply when clicked)
        </label>
        <div className="flex flex-wrap gap-2">
          {availableTypes.map((type) => (
            <button
              key={type}
              type="button"
              onClick={() => toggleType(type)}
              className={`px-3 py-1.5 rounded-full text-sm font-medium transition-all border ${
                selectedTypes.includes(type)
                  ? 'bg-[#e26139] text-white border-[#e26139] shadow-md'
                  : 'bg-transparent text-[#FDEDD6]/80 border-[#5a4848] hover:border-[#FDEDD6]/50 hover:text-[#FDEDD6]'
              }`}
            >
              {type}
            </button>
          ))}
        </div>
      </div>

      {/* Special Filters Component */}
      <SpecialFilters counts={specialFilterCounts} unit={unit} />

      {/* Active Filters Display */}
      {(query || selectedTypes.length > 0 || hasSpecialFilters) && (
        <div className="mt-6 pt-4 border-t border-[#5a4848] flex items-center justify-between">
          <div className="flex flex-wrap gap-2 text-sm">
            <span className="text-[#FDEDD6]/70">Active:</span>
            {query && (
              <span className="bg-[#5a4848] px-2 py-1 rounded">
                Search: "{query}"
              </span>
            )}
            {selectedTypes.map((type) => (
              <span key={type} className="bg-[#5a4848] px-2 py-1 rounded">
                {type}
              </span>
            ))}
            {fragranceFree && (
              <span className="bg-green-900/30 text-green-300 px-2 py-1 rounded border border-green-800">
                Fragrance-Free
              </span>
            )}
            {sulfateFree && (
              <span className="bg-blue-900/30 text-blue-300 px-2 py-1 rounded border border-blue-800">
                Sulfate-Free
              </span>
            )}
            {siliconeFree && (
              <span className="bg-purple-900/30 text-purple-300 px-2 py-1 rounded border border-purple-800">
                Silicone-Free
              </span>
            )}
          </div>
          <button
            type="button"
            onClick={handleClearAll}
            className="text-[#e26139] hover:text-[#d4532e] text-sm font-medium"
          >
            Clear all
          </button>
        </div>
      )}
    </div>
  )
}




