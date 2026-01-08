'use client'
import { useRouter, usePathname } from 'next/navigation'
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
  const pathname = usePathname()
  
  // Local State (This is the "Source of Truth" for the UI)
  const [search, setSearch] = useState(initialSearch)
  const [selectedTypes, setSelectedTypes] = useState<string[]>(initialTypes)
  
  // SYNC: Update local state if URL changes (Back button support)
  useEffect(() => {
    setSearch(initialSearch)
    setSelectedTypes(initialTypes)
  }, [initialSearch, initialTypes])
  
  // ACTION: Commit the search to the URL
  const handleSubmit = (e?: React.FormEvent) => {
    if (e) e.preventDefault()
    
    const params = new URLSearchParams()
    
    if (search.trim()) {
      params.set('q', search.trim())
    }
    
    selectedTypes.forEach(type => {
      params.append('type', type)
    })
    
    const queryString = params.toString()
    const url = queryString ? `${pathname}?${queryString}` : pathname
    
    // Only push if URL is actually different
    if (window.location.search !== `?${queryString}` && queryString !== '') {
       router.push(url, { scroll: false })
    } else if (!queryString && window.location.search !== '') {
       router.push(pathname, { scroll: false })
    }
  }
  
  // Toggle Type (Local update only)
  const handleTypeToggle = (type: string) => {
    const newTypes = selectedTypes.includes(type)
      ? selectedTypes.filter(t => t !== type)
      : [...selectedTypes, type]
    
    setSelectedTypes(newTypes)
  }
  
  // Clear All
  const handleClearAll = () => {
    setSearch('')
    setSelectedTypes([])
    router.push(pathname, { scroll: false })
  }
  
  return (
    <div className="bg-[#463737] rounded-lg p-6 mb-8">
      {/* We use a form to handle "Enter" key natively */}
      <form onSubmit={handleSubmit}>
        <div className="grid grid-cols-1 md:grid-cols-[1fr_auto] gap-6 mb-6">
          {/* Search Input */}
          <div>
            <label className="block text-sm font-medium text-[#FDEDD6] mb-2">
              Search Products
            </label>
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Type to search... (Press Enter or Click Search)"
              className="w-full px-4 py-2 bg-[#5a4848] text-[#FDEDD6] rounded-lg border border-[#7a6868] focus:outline-none focus:ring-2 focus:ring-[#e26139]"
            />
          </div>
          {/* Search Button */}
          <div className="flex items-end">
            <button
              type="submit"
              className="bg-[#e26139] hover:bg-[#d4532e] text-white font-medium py-2 px-6 rounded transition-colors h-[42px]"
            >
              Search
            </button>
          </div>
        </div>
      </form>
      
      {/* Product Type Filter (Local Only) */}
      <div>
        <label className="block text-sm font-medium text-[#FDEDD6] mb-2">
          Filter by Type
        </label>
        <div className="flex flex-wrap gap-2">
          {availableTypes.map((type) => (
            <button
              key={type}
              type="button" // Prevent form submission
              onClick={() => handleTypeToggle(type)}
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
      
      {/* Active Filters Display */}
      {(search || selectedTypes.length > 0) && (
        <div className="mt-6 pt-4 border-t border-[#5a4848] flex items-center justify-between">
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
          </div>
          <button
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
