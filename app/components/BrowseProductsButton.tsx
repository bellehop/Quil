'use client'
import { useRouter } from '@/i18n/navigation'
import { useTranslations } from 'next-intl'
interface BrowseProductsButtonProps {
  className?: string
  children?: React.ReactNode
  onClick?: () => void // ✅ Added to allow overriding behavior
}
export default function BrowseProductsButton({ className = '', children, onClick }: BrowseProductsButtonProps) {
  const router = useRouter()
  const t = useTranslations('Common')
  const handleClick = () => {
    // If a custom onClick is provided (like in the overlay), use it
    if (onClick) {
      onClick()
      return
    }
    // Default behavior: just navigate (for Homepage)
    router.push('/products')
  }
  return (
    <button
      onClick={handleClick}
      className={`bg-primary hover:bg-primary-hover text-white font-semibold py-2 px-4 rounded-lg transition-colors ${className}`}
    >
      {children || t('browseProducts')}
    </button>
  )
}