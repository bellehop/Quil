'use client'
import { useSearchParams } from 'next/navigation'
import { usePathname, useRouter } from '@/i18n/navigation'
import { useTranslations } from 'next-intl'

interface SpecialFiltersProps {
  counts?: {
    fragranceFree: number
    sulfateFree: number
    siliconeFree: number
  }
}

export default function SpecialFilters({ counts }: SpecialFiltersProps) {
  const t = useTranslations('Filters')
  const router = useRouter()
  const searchParams = useSearchParams()
  const pathname = usePathname()

  const fragranceFree = searchParams.get('fragranceFree') === 'true'
  const sulfateFree = searchParams.get('sulfateFree') === 'true'
  const siliconeFree = searchParams.get('siliconeFree') === 'true'

  const toggleFilter = (filterName: 'fragranceFree' | 'sulfateFree' | 'siliconeFree') => {
    const params = new URLSearchParams(searchParams.toString())
    const currentValue = searchParams.get(filterName) === 'true'
    
    if (currentValue) {
      params.delete(filterName)
    } else {
      params.set(filterName, 'true')
    }
    
    // Reset to page 1 when any filter changes
    params.set('page', '1')
    
    // Use replace instead of push to avoid filling browser history
    router.replace(`${pathname}?${params.toString()}`, { scroll: false })
  }

  const getButtonStyles = (active: boolean, filterKey: 'fragrance' | 'sulfate' | 'silicone') => {
    if (active) {
      return {
        background: `rgba(var(--color-filter-${filterKey}-rgb), var(--color-filter-opacity))`,
        borderColor: `rgba(var(--color-filter-${filterKey}-rgb), var(--color-filter-opacity))`,
        color: `var(--color-filter-${filterKey}-text)`,
      };
    } else {
      return {
        background: 'var(--color-inactive-bg)',
        borderColor: 'var(--color-inactive-border)',
        color: 'var(--color-inactive-text)',
      };
    }
  };

  return (
    <div className="mb-6">
      <label className="block text-sm font-medium text-foreground mb-3">
        {t('specialFiltersLabel')}
      </label>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        
        {/* Fragrance-Free */}
        <button
          type="button"
          onClick={() => toggleFilter('fragranceFree')}
          className="flex items-center justify-center gap-2 px-4 py-3 rounded-lg border transition-all hover:brightness-95"
          style={getButtonStyles(fragranceFree, 'fragrance')}
        >
          <div
            className="w-4 h-4 rounded border flex items-center justify-center"
            style={{
              backgroundColor: fragranceFree ? 'var(--color-check-fragrance)' : 'transparent',
              borderColor: fragranceFree ? 'var(--color-check-fragrance)' : 'var(--color-inactive-border)',
            }}
          >
            {fragranceFree && (
              <svg className="w-3 h-3 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7" />
              </svg>
            )}
          </div>
          <span className="text-sm font-medium">{t('fragranceFree')}</span>
          {counts && <span className="text-xs opacity-70">({counts.fragranceFree})</span>}
        </button>

        {/* Sulfate-Free */}
        <button
          type="button"
          onClick={() => toggleFilter('sulfateFree')}
          className="flex items-center justify-center gap-2 px-4 py-3 rounded-lg border transition-all hover:brightness-95"
          style={getButtonStyles(sulfateFree, 'sulfate')}
        >
          <div
            className="w-4 h-4 rounded border flex items-center justify-center"
            style={{
              backgroundColor: sulfateFree ? 'var(--color-check-sulfate)' : 'transparent',
              borderColor: sulfateFree ? 'var(--color-check-sulfate)' : 'var(--color-inactive-border)',
            }}
          >
            {sulfateFree && (
              <svg className="w-3 h-3 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7" />
              </svg>
            )}
          </div>
          <span className="text-sm font-medium">{t('sulfateFree')}</span>
          {counts && <span className="text-xs opacity-70">({counts.sulfateFree})</span>}
        </button>

        {/* Silicone-Free */}
        <button
          type="button"
          onClick={() => toggleFilter('siliconeFree')}
          className="flex items-center justify-center gap-2 px-4 py-3 rounded-lg border transition-all hover:brightness-95"
          style={getButtonStyles(siliconeFree, 'silicone')}
        >
          <div
            className="w-4 h-4 rounded border flex items-center justify-center"
            style={{
              backgroundColor: siliconeFree ? 'var(--color-check-silicone)' : 'transparent',
              borderColor: siliconeFree ? 'var(--color-check-silicone)' : 'var(--color-inactive-border)',
            }}
          >
            {siliconeFree && (
              <svg className="w-3 h-3 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7" />
              </svg>
            )}
          </div>
          <span className="text-sm font-medium">{t('siliconeFree')}</span>
          {counts && <span className="text-xs opacity-70">({counts.siliconeFree})</span>}
        </button>
      </div>
    </div>
  )
}