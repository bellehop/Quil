'use client'
import { useSearchParams } from 'next/navigation'
import { usePathname, useRouter } from '@/i18n/navigation'
import { useTranslations } from 'next-intl'

interface UnitToggleProps {
  currentUnit: 'metric' | 'imperial'
}

export default function UnitToggle({ currentUnit }: UnitToggleProps) {
  const router = useRouter()
  const searchParams = useSearchParams()
  const pathname = usePathname()
  const t = useTranslations('UnitToggle')

  const toggleUnit = () => {
    const params = new URLSearchParams(searchParams.toString())
    const newUnit = currentUnit === 'metric' ? 'imperial' : 'metric'
    params.set('unit', newUnit)
    router.replace(`${pathname}?${params.toString()}`, { scroll: false }) // ← changed from push to replace
  }

  return (
    <div className="flex items-center gap-2">
      <span className="text-sm text-muted">{t('units')}:</span>
      <button
        onClick={toggleUnit}
        className={`px-3 py-1.5 rounded-md text-sm font-medium transition-colors ${
          currentUnit === 'metric'
            ? 'bg-primary text-white'
            : 'bg-surface-hover text-foreground hover:bg-surface-active'
        }`}
      >
        {t('metric')}
      </button>
      <button
        onClick={toggleUnit}
        className={`px-3 py-1.5 rounded-md text-sm font-medium transition-colors ${
          currentUnit === 'imperial'
            ? 'bg-primary text-white'
            : 'bg-surface-hover text-foreground hover:bg-surface-active'
        }`}
      >
        {t('imperial')}
      </button>
    </div>
  )
}