'use client'

import { useRouter } from '@/i18n/navigation'
import { useSearchParams } from 'next/navigation'
import { useTranslations } from 'next-intl'

export default function PrivacyPolicyButton() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const t = useTranslations('Footer')
  const currentParams = Object.fromEntries(searchParams)

  const goToPrivacyPolicy = () => {
    router.push({
      pathname: '/privacy-policy',
      query: currentParams,
    })
  }

  return (
    <div className="mt-16 pt-8 border-t border-[#463737]">
      <button
        onClick={goToPrivacyPolicy}
        className="text-[#FDEDD6]/60 hover:text-[#FDEDD6] transition-colors text-sm"
      >
        {t('privacyPolicy')}
      </button>
    </div>
  )
}