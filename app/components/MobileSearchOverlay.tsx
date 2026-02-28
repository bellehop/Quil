'use client'
import { useState, useEffect, useRef } from 'react'
import { useRouter } from '@/i18n/navigation'
import { useSearchParams } from 'next/navigation'
import { useTranslations } from 'next-intl'
import { ChevronLeft, Search, X, Loader2 } from 'lucide-react'
export default function MobileSearchOverlay() {
  const [isOpen, setIsOpen] = useState(false)
  const [query, setQuery] = useState('')
  const [shouldClearFilters, setShouldClearFilters] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  
  // Ref to store the exact query string we expect to see once navigation finishes
  const pendingNavigationRef = useRef<string | null>(null)
  const inputRef = useRef<HTMLInputElement>(null)
  const router = useRouter()
  const searchParams = useSearchParams()
  const t = useTranslations('Common')
  const tProductTypes = useTranslations('ProductTypes')
  const tFilters = useTranslations('Filters')
  const currentTypes = searchParams.getAll('type')
  const currentFragranceFree = searchParams.get('fragranceFree') === 'true'
  const currentSulfateFree = searchParams.get('sulfateFree') === 'true'
  const currentSiliconeFree = searchParams.get('siliconeFree') === 'true'
  const displayTypes = shouldClearFilters ? [] : currentTypes
  const displayFragranceFree = shouldClearFilters ? false : currentFragranceFree
  const displaySulfateFree = shouldClearFilters ? false : currentSulfateFree
  const displaySiliconeFree = shouldClearFilters ? false : currentSiliconeFree
  const hasActiveFilters = displayTypes.length > 0 || displayFragranceFree || displaySulfateFree || displaySiliconeFree
  // ROBUST CLOSE LOGIC:
  // Watch searchParams. If they match what we searched for, navigation is complete.
  useEffect(() => {
    if (isLoading && pendingNavigationRef.current) {
      const currentQueryString = searchParams.toString()
      if (currentQueryString === pendingNavigationRef.current) {
        // Navigation confirmed
        setIsLoading(false)
        setIsOpen(false)
        pendingNavigationRef.current = null
      }
    }
  }, [searchParams, isLoading])
  useEffect(() => {
    if (isOpen) {
      setQuery(searchParams.get('q') || '')
      setShouldClearFilters(false)
      pendingNavigationRef.current = null
      setIsLoading(false)
    }
  }, [isOpen, searchParams])
  useEffect(() => {
    if (isOpen && inputRef.current) {
      inputRef.current.focus()
    }
  }, [isOpen])
  const handleSearch = () => {
    if (!query.trim() || isLoading) return
    const params = new URLSearchParams()
    params.set('q', query.trim())
    params.set('page', '1')
    if (!shouldClearFilters) {
      currentTypes.forEach(type => params.append('type', type))
      if (currentFragranceFree) params.set('fragranceFree', 'true')
      if (currentSulfateFree) params.set('sulfateFree', 'true')
      if (currentSiliconeFree) params.set('siliconeFree', 'true')
    }
    const targetQueryString = params.toString()
    
    // Optimization: If we are already on this exact URL, just close
    if (searchParams.toString() === targetQueryString) {
      setIsOpen(false)
      return
    }
    // 1. Store expected URL
    pendingNavigationRef.current = targetQueryString
    // 2. Start Loading
    setIsLoading(true)
    // 3. Navigate
    router.push(`/products?${targetQueryString}`)
  }
  const handleClearAll = () => {
    setShouldClearFilters(true)
  }
  const handleClearInput = () => {
    setQuery('')
    if (inputRef.current) inputRef.current.focus()
  }
  return (
    <>
      {/* Trigger button */}
      <button
        onClick={() => setIsOpen(true)}
        className="lg:hidden p-2 rounded-md text-foreground hover:bg-surface-hover transition-colors"
        aria-label="Open search"
      >
        <Search className="w-5 h-5" />
      </button>
      {/* Fullscreen overlay */}
      {isOpen && (
        <div className="fixed inset-0 z-50 bg-background flex flex-col lg:hidden">
          {/* Top bar */}
          <div className="flex items-center gap-2 p-4 border-b border-border">
            <button
              onClick={() => setIsOpen(false)}
              className="p-1 text-foreground hover:bg-surface-hover rounded-md transition-colors"
              aria-label="Go back"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>
            <div className="relative flex-1">
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
                placeholder={t('productSearchPlaceholder')}
                className="w-full bg-surface-hover border border-border rounded-lg px-4 py-2 pr-10 text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                disabled={isLoading}
              />
              {query && !isLoading && (
                <button
                  onClick={handleClearInput}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-muted hover:text-foreground"
                  aria-label="Clear input"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>
            <button
              onClick={handleSearch}
              disabled={isLoading || !query.trim()}
              className="px-4 py-2 bg-primary text-white rounded-lg font-medium disabled:opacity-50 flex items-center gap-2"
            >
              {isLoading ? (
                <Loader2 className="w-4 h-4 animate-spin" />
              ) : (
                t('search')
              )}
            </button>
          </div>
          {/* Active filters */}
          {hasActiveFilters && (
            <div className="p-4 border-b border-border">
              <div className="flex items-center justify-between mb-2">
                <h3 className="text-sm font-medium text-foreground/90">{t('activeFilters')}</h3>
                <button
                  onClick={handleClearAll}
                  disabled={isLoading}
                  className="text-sm text-selected hover:text-selected-hover font-medium"
                >
                  {t('clearAll')}
                </button>
              </div>
              <div className="flex flex-wrap gap-2">
                {displayTypes.map(type => (
                  <span key={type} className="bg-surface-active text-foreground px-3 py-1.5 rounded-md border border-border-light text-xs">
                    {tProductTypes(type, { default: type })}
                  </span>
                ))}
                {displayFragranceFree && (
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
                {displaySulfateFree && (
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
                {displaySiliconeFree && (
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
          )}
          {/* Empty state */}
          {!hasActiveFilters && (
            <div className="flex-1 flex items-center justify-center opacity-50 px-4 text-center">
              <p className="text-muted">{t('searchHint')}</p>
            </div>
          )}
        </div>
      )}
    </>
  )
}