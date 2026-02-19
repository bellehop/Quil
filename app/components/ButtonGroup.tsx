'use client'
import { useRouter } from '@/i18n/navigation'
import { useTranslations } from 'next-intl'

export default function ButtonGroup() {
  const router = useRouter()
  const t = useTranslations('Common')

  const handleBrowseProducts = () => {
    router.push('/products')
  }

  return (
    <div className="text-center">
      <button
        onClick={handleBrowseProducts}
        className="bg-[#e26139] hover:bg-[#d4532e] text-white font-semibold py-4 px-8 rounded-lg text-xl transition-colors"
      >
        {t('browseProducts')}
      </button>
    </div>
  )
}