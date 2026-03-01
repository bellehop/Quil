'use client'
import { useRouter } from '@/i18n/navigation'
import { useTranslations } from 'next-intl'

interface BrowseProductsButtonProps {
  className?: string
  children?: React.ReactNode
  onClick?: () => void
}

export default function BrowseProductsButton({ 
  className = '', 
  children, 
  onClick 
}: BrowseProductsButtonProps) {
  const router = useRouter()
  const t = useTranslations('Common')

  const handleClick = () => {
    if (onClick) {
      onClick()
      return
    }
    router.push('/products')
  }

  return (
    <button
      onClick={handleClick}
      className={`
        bg-surface text-primary font-semibold py-2 px-4 rounded-lg 
        border border-border-light hover:bg-surface-hover 
        transition-colors duration-200
        ${className}
      `}
    >
      {children || t('browseProducts')}
    </button>
  )
}