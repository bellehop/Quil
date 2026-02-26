'use client'

import { useRouter } from '@/i18n/navigation'
import { useTranslations } from 'next-intl'

interface BackButtonProps {
  q?: string
  type?: string[]
  fragranceFree?: boolean
  sulfateFree?: boolean
  siliconeFree?: boolean
  unit?: string
  page?: string | number
}

export default function BackButton({
  q,
  type,
  fragranceFree,
  sulfateFree,
  siliconeFree,
  unit,
  page
}: BackButtonProps) {
  const router = useRouter()
  const t = useTranslations('Common')

  const handleBack = () => {
    if (window.history.length > 1) {
      router.back()
      return
    }

    const hasFilters = q ||
      (type && type.length > 0) ||
      fragranceFree ||
      sulfateFree ||
      siliconeFree ||
      unit ||
      (page && page !== 1 && page !== '1')

    if (hasFilters) {
      const params = new URLSearchParams()
      if (q) params.set('q', q)
      if (type && type.length > 0) type.forEach(t => params.append('type', t))
      if (fragranceFree) params.set('fragranceFree', 'true')
      if (sulfateFree) params.set('sulfateFree', 'true')
      if (siliconeFree) params.set('siliconeFree', 'true')
      if (unit === 'imperial') params.set('unit', 'imperial')
      if (page && page !== 1 && page !== '1') params.set('page', page.toString())

      const queryString = params.toString()
      router.push(queryString ? `/products?${queryString}` : '/products')
    } else {
      router.push('/')
    }
  }

  return (
    <button
      onClick={handleBack}
      className="text-primary hover:text-primary-hover hover:underline inline-flex items-center gap-2 font-medium transition-colors focus:outline-none focus:ring-2 focus:ring-primary/50 rounded px-2 py-1"
    >
      ← {t('back')}
    </button>
  )
}