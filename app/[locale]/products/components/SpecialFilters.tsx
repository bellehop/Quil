'use client'
import { useSearchParams } from 'next/navigation'
import { usePathname, useRouter } from '@/i18n/navigation'
import { useTranslations } from 'next-intl'

// Define static Tailwind classes to avoid dynamic class generation issues
const FILTER_STYLES = {
  fragranceFree: {
    active: 'bg-green-900/30 border-green-700 text-green-300',
    inactive: 'bg-[#5a4848] border-[#5a4848] text-[#FDEDD6] hover:bg-[#6a5858]',
    check: 'bg-green-500 border-green-500'
  },
  sulfateFree: {
    active: 'bg-blue-900/30 border-blue-700 text-blue-300',
    inactive: 'bg-[#5a4848] border-[#5a4848] text-[#FDEDD6] hover:bg-[#6a5858]',
    check: 'bg-blue-500 border-blue-500'
  },
  siliconeFree: {
    active: 'bg-purple-900/30 border-purple-700 text-purple-300',
    inactive: 'bg-[#5a4848] border-[#5a4848] text-[#FDEDD6] hover:bg-[#6a5858]',
    check: 'bg-purple-500 border-purple-500'
  }
}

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
  const pathname = usePathname() // now returns path without locale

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
    
    router.push(`${pathname}?${params.toString()}`, { scroll: false })
  }

  return (
    <div className="mb-6">
      <label className="block text-sm font-medium text-[#FDEDD6] mb-3">
        {t('specialFiltersLabel')}
      </label>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        
        {/* Fragrance-Free */}
        <button
          type="button"
          onClick={() => toggleFilter('fragranceFree')}
          className={`flex items-center justify-center gap-2 px-4 py-3 rounded-lg border transition-all ${
            fragranceFree ? FILTER_STYLES.fragranceFree.active : FILTER_STYLES.fragranceFree.inactive
          }`}
        >
          <div className={`w-4 h-4 rounded border flex items-center justify-center ${
            fragranceFree ? FILTER_STYLES.fragranceFree.check : 'border-[#FDEDD6]/50'
          }`}>
            {fragranceFree && (
              <svg className="w-3 h-3 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7" />
              </svg>
            )}
          </div>
          <span className="text-sm font-medium">{t('fragranceFree')}</span>
          {counts && <span className="text-xs opacity-70">({fragranceFree ? '✓' : counts.fragranceFree})</span>}
        </button>

        {/* Sulfate-Free */}
        <button
          type="button"
          onClick={() => toggleFilter('sulfateFree')}
          className={`flex items-center justify-center gap-2 px-4 py-3 rounded-lg border transition-all ${
            sulfateFree ? FILTER_STYLES.sulfateFree.active : FILTER_STYLES.sulfateFree.inactive
          }`}
        >
          <div className={`w-4 h-4 rounded border flex items-center justify-center ${
            sulfateFree ? FILTER_STYLES.sulfateFree.check : 'border-[#FDEDD6]/50'
          }`}>
            {sulfateFree && (
              <svg className="w-3 h-3 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7" />
              </svg>
            )}
          </div>
          <span className="text-sm font-medium">{t('sulfateFree')}</span>
          {counts && <span className="text-xs opacity-70">({sulfateFree ? '✓' : counts.sulfateFree})</span>}
        </button>

        {/* Silicone-Free */}
        <button
          type="button"
          onClick={() => toggleFilter('siliconeFree')}
          className={`flex items-center justify-center gap-2 px-4 py-3 rounded-lg border transition-all ${
            siliconeFree ? FILTER_STYLES.siliconeFree.active : FILTER_STYLES.siliconeFree.inactive
          }`}
        >
          <div className={`w-4 h-4 rounded border flex items-center justify-center ${
            siliconeFree ? FILTER_STYLES.siliconeFree.check : 'border-[#FDEDD6]/50'
          }`}>
            {siliconeFree && (
              <svg className="w-3 h-3 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7" />
              </svg>
            )}
          </div>
          <span className="text-sm font-medium">{t('siliconeFree')}</span>
          {counts && <span className="text-xs opacity-70">({siliconeFree ? '✓' : counts.siliconeFree})</span>}
        </button>
      </div>
    </div>
  )
}