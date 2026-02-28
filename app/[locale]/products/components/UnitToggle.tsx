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
    router.replace(`${pathname}?${params.toString()}`, { scroll: false })
  }
  return (
    <div className="flex flex-col sm:flex-row items-start sm:items-center gap-2">
      {/* Label removed as requested */}
      <div className="flex w-full sm:w-auto gap-2">
        <button
          onClick={toggleUnit}
          className={`flex-1 sm:flex-none px-3 py-1.5 rounded-md text-sm font-medium transition-colors ${
            currentUnit === 'metric'
              ? 'bg-primary text-white'
              : 'bg-surface-hover text-foreground hover:bg-surface-active'
          }`}
        >
          {t('metric')}
        </button>
        <button
          onClick={toggleUnit}
          className={`flex-1 sm:flex-none px-3 py-1.5 rounded-md text-sm font-medium transition-colors ${
            currentUnit === 'imperial'
              ? 'bg-primary text-white'
              : 'bg-surface-hover text-foreground hover:bg-surface-active'
          }`}
        >
          {t('imperial')}
        </button>
      </div>
    </div>
  )
}