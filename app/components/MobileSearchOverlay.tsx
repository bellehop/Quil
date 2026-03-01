'use client'
import { useState, useEffect, useRef } from 'react'
import { useRouter } from '@/i18n/navigation'
import { useSearchParams } from 'next/navigation'
import { useTranslations } from 'next-intl'
import { ChevronLeft, Search, X, Loader2 } from 'lucide-react'
export default function MobileSearchOverlay() {
  const [isOpen, setIsOpen] = useState(false)
  const [query, setQuery] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  // ✅ CHANGED: Replaced boolean 'shouldClearFilters' with specific draft states
  // to support removing individual filters.
  const [draftTypes, setDraftTypes] = useState<string[]>([])
  const [draftFragranceFree, setDraftFragranceFree] = useState(false)
  const [draftSulfateFree, setDraftSulfateFree] = useState(false)
  const [draftSiliconeFree, setDraftSiliconeFree] = useState(false)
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
  // ✅ CHANGED: Calculate active filters from draft state, not just URL + boolean
  const hasActiveFilters = draftTypes.length > 0 || draftFragranceFree || draftSulfateFree || draftSiliconeFree
  useEffect(() => {
    if (isLoading && pendingNavigationRef.current) {
      const currentQueryString = searchParams.toString()
      if (currentQueryString === pendingNavigationRef.current) {
        setIsLoading(false)
        setIsOpen(false)
        pendingNavigationRef.current = null
      }
    }
  }, [searchParams, isLoading])
  // ✅ CHANGED: Initialize draft states from URL when opening
  useEffect(() => {
    if (isOpen) {
      setQuery(searchParams.get('q') || '')
      setDraftTypes(currentTypes)
      setDraftFragranceFree(currentFragranceFree)
      setDraftSulfateFree(currentSulfateFree)
      setDraftSiliconeFree(currentSiliconeFree)
      pendingNavigationRef.current = null
      setIsLoading(false)
    }
  }, [isOpen, searchParams])
  useEffect(() => {
    if (isOpen && inputRef.current) {
      inputRef.current.focus()
    }
  }, [isOpen])
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);
  const handleSearch = () => {
    if (!query.trim() || isLoading) return
    const params = new URLSearchParams()
    params.set('q', query.trim())
    params.set('page', '1')
    // ✅ CHANGED: Use draft states to build URL
    draftTypes.forEach(type => params.append('type', type))
    if (draftFragranceFree) params.set('fragranceFree', 'true')
    if (draftSulfateFree) params.set('sulfateFree', 'true')
    if (draftSiliconeFree) params.set('siliconeFree', 'true')
    const targetQueryString = params.toString()
    if (searchParams.toString() === targetQueryString) {
      setIsOpen(false)
      return
    }
    pendingNavigationRef.current = targetQueryString
    setIsLoading(true)
    router.push(`/products?${targetQueryString}`)
  }
  // ✅ CHANGED: Update draft states for Clear All
  const handleClearAll = () => {
    setDraftTypes([])
    setDraftFragranceFree(false)
    setDraftSulfateFree(false)
    setDraftSiliconeFree(false)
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
                {/* ✅ ADDED: X button for Type filters */}
                {draftTypes.map(type => (
                  <span 
                    key={type} 
                    className="flex items-center gap-1.5 bg-surface-active text-foreground pl-3 pr-2 py-1.5 rounded-md border border-border-light text-xs"
                  >
                    {tProductTypes(type, { default: type })}
                    <button 
                      onClick={() => setDraftTypes(prev => prev.filter(t => t !== type))}
                      className="hover:bg-border-light rounded-full p-0.5"
                    >
                      <X className="w-3 h-3" />
                    </button>
                  </span>
                ))}
                {/* ✅ ADDED: X button for Fragrance Free */}
                {draftFragranceFree && (
                  <span
                    className="flex items-center gap-1.5 pl-3 pr-2 py-1.5 rounded-md border text-xs font-medium"
                    style={{
                      backgroundColor: `rgba(var(--color-filter-fragrance-rgb), var(--color-filter-opacity))`,
                      borderColor: `rgba(var(--color-filter-fragrance-rgb), var(--color-filter-opacity))`,
                      color: 'var(--color-filter-fragrance-text)'
                    }}
                  >
                    {tFilters('fragranceFree')}
                    <button 
                      onClick={() => setDraftFragranceFree(false)}
                      className="hover:bg-black/10 rounded-full p-0.5"
                    >
                      <X className="w-3 h-3" />
                    </button>
                  </span>
                )}
                {/* ✅ ADDED: X button for Sulfate Free */}
                {draftSulfateFree && (
                  <span
                    className="flex items-center gap-1.5 pl-3 pr-2 py-1.5 rounded-md border text-xs font-medium"
                    style={{
                      backgroundColor: `rgba(var(--color-filter-sulfate-rgb), var(--color-filter-opacity))`,
                      borderColor: `rgba(var(--color-filter-sulfate-rgb), var(--color-filter-opacity))`,
                      color: 'var(--color-filter-sulfate-text)'
                    }}
                  >
                    {tFilters('sulfateFree')}
                    <button 
                      onClick={() => setDraftSulfateFree(false)}
                      className="hover:bg-black/10 rounded-full p-0.5"
                    >
                      <X className="w-3 h-3" />
                    </button>
                  </span>
                )}
                {/* ✅ ADDED: X button for Silicone Free */}
                {draftSiliconeFree && (
                  <span
                    className="flex items-center gap-1.5 pl-3 pr-2 py-1.5 rounded-md border text-xs font-medium"
                    style={{
                      backgroundColor: `rgba(var(--color-filter-silicone-rgb), var(--color-filter-opacity))`,
                      borderColor: `rgba(var(--color-filter-silicone-rgb), var(--color-filter-opacity))`,
                      color: 'var(--color-filter-silicone-text)'
                    }}
                  >
                    {tFilters('siliconeFree')}
                    <button 
                      onClick={() => setDraftSiliconeFree(false)}
                      className="hover:bg-black/10 rounded-full p-0.5"
                    >
                      <X className="w-3 h-3" />
                    </button>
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