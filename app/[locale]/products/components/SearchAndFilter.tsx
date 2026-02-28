'use client'
import { useState, useEffect, useCallback } from 'react'
import { useSearchParams } from 'next/navigation'
import { usePathname, useRouter } from '@/i18n/navigation'
import SearchInput from '@/app/components/SearchInput'
import SpecialFilters from './SpecialFilters'
import { useTranslations } from 'next-intl'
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
  hideSearch?: boolean
  activeFiltersPosition?: 'top' | 'bottom' // New prop
}
export default function SearchAndFilter({
  initialSearch = '',
  initialTypes = [],
  availableTypes,
  specialFilterCounts,
  unit = 'metric',
  hideSearch = false,
  activeFiltersPosition = 'bottom' // Default for desktop
}: SearchAndFilterProps) {
  const router = useRouter()
  const searchParams = useSearchParams()
  const pathname = usePathname()
  const tCommon = useTranslations('Common')
  const tFilters = useTranslations('Filters')
  const tSearch = useTranslations('SearchAndFilter')
  const tProductTypes = useTranslations('ProductTypes')
  const [query, setQuery] = useState(initialSearch)
  const [selectedTypes, setSelectedTypes] = useState<string[]>(initialTypes)
  useEffect(() => {
    setQuery(initialSearch)
    setSelectedTypes(initialTypes)
  }, [initialSearch, initialTypes])
  const updateURL = useCallback((newQuery: string, newTypes: string[]) => {
    const params = new URLSearchParams(searchParams.toString())
    if (newQuery) params.set('q', newQuery)
    else params.delete('q')
    params.delete('type')
    newTypes.forEach(type => params.append('type', type))
    params.set('page', '1')
    if (unit === 'imperial') params.set('unit', 'imperial')
    
    // Preserve special filters
    if (searchParams.get('fragranceFree') === 'true') params.set('fragranceFree', 'true')
    if (searchParams.get('sulfateFree') === 'true') params.set('sulfateFree', 'true')
    if (searchParams.get('siliconeFree') === 'true') params.set('siliconeFree', 'true')
    router.push(`${pathname}?${params.toString()}`, { scroll: false })
  }, [router, pathname, searchParams, unit])
  const handleSearch = () => updateURL(query, selectedTypes)
  const handleSearchReset = () => {
    setQuery('')
    updateURL('', selectedTypes)
  }
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    handleSearch()
  }
  const toggleType = (type: string) => {
    const newTypes = selectedTypes.includes(type)
      ? selectedTypes.filter(t => t !== type)
      : [...selectedTypes, type]
    setSelectedTypes(newTypes)
    updateURL(query, newTypes)
  }
  const handleClearAll = () => {
    setQuery('')
    setSelectedTypes([])
    const params = new URLSearchParams()
    if (unit === 'imperial') params.set('unit', 'imperial')
    params.set('page', '1')
    router.push(`${pathname}?${params.toString()}`, { scroll: false })
  }
  const fragranceFree = searchParams.get('fragranceFree') === 'true'
  const sulfateFree = searchParams.get('sulfateFree') === 'true'
  const siliconeFree = searchParams.get('siliconeFree') === 'true'
  const hasSpecialFilters = fragranceFree || sulfateFree || siliconeFree
  const hasFilterButtons = selectedTypes.length > 0 || hasSpecialFilters
  // Reusable Active Filters UI
  const activeFiltersUI = hasFilterButtons && (
    <div className="bg-surface-hover rounded-xl p-4 border border-border-light">
      <div className="flex items-center justify-between mb-3">
        <h3 className="text-sm font-medium text-foreground/90">
          {tCommon('activeFilters')}
        </h3>
        <button
          type="button"
          onClick={handleClearAll}
          className="text-sm text-selected hover:text-selected-hover font-medium transition-colors"
        >
          {tCommon('clearAll')}
        </button>
      </div>
      <div className="flex flex-wrap gap-2 text-sm">
        {selectedTypes.map((type) => (
          <span key={type} className="bg-surface-active text-foreground px-3 py-1.5 rounded-md border border-border-light text-xs">
            {tProductTypes(type, { default: type })}
          </span>
        ))}
        {fragranceFree && (
          <span
            className="px-3 py-1.5 rounded-md border text-xs font-medium"
            style={{
              backgroundColor: `rgba(var(--color-filter-fragrance-rgb), var(--color-filter-opacity))`,
              borderColor: `rgba(var(--color-filter-fragrance-rgb), var(--color-filter-opacity))`,
              color: 'var(--color-filter-fragrance-text)'
            }}
          >
            {tFilters('fragranceFree')}
          </span>
        )}
        {sulfateFree && (
          <span
            className="px-3 py-1.5 rounded-md border text-xs font-medium"
            style={{
              backgroundColor: `rgba(var(--color-filter-sulfate-rgb), var(--color-filter-opacity))`,
              borderColor: `rgba(var(--color-filter-sulfate-rgb), var(--color-filter-opacity))`,
              color: 'var(--color-filter-sulfate-text)'
            }}
          >
            {tFilters('sulfateFree')}
          </span>
        )}
        {siliconeFree && (
          <span
            className="px-3 py-1.5 rounded-md border text-xs font-medium"
            style={{
              backgroundColor: `rgba(var(--color-filter-silicone-rgb), var(--color-filter-opacity))`,
              borderColor: `rgba(var(--color-filter-silicone-rgb), var(--color-filter-opacity))`,
              color: 'var(--color-filter-silicone-text)'
            }}
          >
            {tFilters('siliconeFree')}
          </span>
        )}
      </div>
    </div>
  )
  return (
    <div className="space-y-6">
      {/* Active filters – conditionally placed at top */}
      {activeFiltersPosition === 'top' && activeFiltersUI}
      {/* Search Input */}
      {!hideSearch && (
        <form onSubmit={handleSubmit}>
          <div className="bg-surface rounded-xl p-6 border border-border shadow-sm">
            <SearchInput
              searchTerm={query}
              onSearchTermChange={setQuery}
              onReset={handleSearchReset}
              placeholder={tCommon('productSearchPlaceholder')}
            />
          </div>
        </form>
      )}
      {/* Type Filters */}
      <div className="bg-surface rounded-xl p-6 border border-border shadow-sm">
        <label className="block text-sm font-medium text-foreground mb-2">
          {tSearch('filterByTypeLabel')}
        </label>
        <div className="flex flex-wrap gap-2">
          {availableTypes.map((type) => (
            <button
              key={type}
              type="button"
              onClick={() => toggleType(type)}
              aria-pressed={selectedTypes.includes(type)}
              className={`px-4 py-2.5 rounded-lg text-sm font-medium transition-all ${
                selectedTypes.includes(type)
                  ? 'bg-selected text-white border-selected shadow-md'
                  : 'bg-surface-hover text-foreground/90 border border-border-light hover:bg-surface-active hover:border-surface-active'
              }`}
            >
              {tProductTypes(type, { default: type })}
            </button>
          ))}
        </div>
      </div>
      {/* Special Filters */}
      <div className="bg-surface rounded-xl p-6 border border-border shadow-sm">
        <SpecialFilters counts={specialFilterCounts} />
      </div>
      {/* Active filters – default position (bottom) */}
      {activeFiltersPosition === 'bottom' && activeFiltersUI}
    </div>
  )
}