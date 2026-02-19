'use client'
import { useRouter } from '@/i18n/navigation'
import { useTranslations } from 'next-intl'

interface BackButtonProps {
  q?: string
  type?: string[]
  fragranceFree?: boolean
  sulfateFree?: boolean
  siliconeFree?: boolean
  unit?: 'metric' | 'imperial'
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
  const t = useTranslations('BackButton')

  const handleBack = () => {
    const params = new URLSearchParams()

    if (q) params.set('q', q)
    if (type && type.length > 0) type.forEach(t => params.append('type', t))
    if (fragranceFree) params.set('fragranceFree', 'true')
    if (sulfateFree) params.set('sulfateFree', 'true')
    if (siliconeFree) params.set('siliconeFree', 'true')
    if (unit && unit === 'imperial') params.set('unit', 'imperial')
    if (page && page !== 1 && page !== '1') params.set('page', page.toString())

    const queryString = params.toString()
    const destination = queryString ? `/products?${queryString}` : '/products'

    router.push(destination)
  }

  return (
    <button
      onClick={handleBack}
      className="text-[#e26139] hover:text-[#d4532e] transition-colors inline-flex items-center gap-2 font-medium"
    >
      ← {t('back')}
    </button>
  )
}