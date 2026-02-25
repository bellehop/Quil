'use client'

import { Link } from '@/i18n/navigation'
import { ChevronLeft, ChevronRight } from "lucide-react"
import { useTranslations } from 'next-intl'

interface PaginationProps {
  currentPage: number
  totalPages: number
  search?: string
  types?: string[]
  fragranceFree?: boolean
  sulfateFree?: boolean
  siliconeFree?: boolean
  unit?: 'metric' | 'imperial'
}

export default function Pagination({
  currentPage,
  totalPages,
  search,
  types = [],
  fragranceFree = false,
  sulfateFree = false,
  siliconeFree = false,
  unit = 'metric'
}: PaginationProps) {
  const t = useTranslations('Pagination')

  const buildUrl = (page: number) => {
    const params = new URLSearchParams()
    
    if (search) params.set('q', search)
    
    if (types.length > 0) {
      types.forEach(type => params.append('type', type))
    }
    
    if (fragranceFree) params.set('fragranceFree', 'true')
    if (sulfateFree) params.set('sulfateFree', 'true')
    if (siliconeFree) params.set('siliconeFree', 'true')
    if (unit === 'imperial') params.set('unit', 'imperial')
    
    params.set('page', page.toString())
    
    return `/products?${params.toString()}`
  }

  const getPageNumbers = () => {
    const pages = []
    const maxVisible = 5
    
    if (totalPages <= maxVisible) {
      for (let i = 1; i <= totalPages; i++) pages.push(i)
    } else {
      const leftSide = Math.max(2, currentPage - 1)
      const rightSide = Math.min(totalPages - 1, currentPage + 1)
      
      pages.push(1)
      
      if (leftSide > 2) pages.push('...')
      
      for (let i = leftSide; i <= rightSide; i++) pages.push(i)
      
      if (rightSide < totalPages - 1) pages.push('...')
      
      pages.push(totalPages)
    }
    
    return pages
  }

  const pageNumbers = getPageNumbers()
  
  // Shared classes for the button shape
  const buttonClasses = "flex items-center justify-center w-10 h-10 rounded-lg transition-colors"
  const disabledClasses = "bg-[#463737] text-[#FDEDD6]/30 cursor-not-allowed"
  const enabledClasses = "bg-[#463737] hover:bg-[#5a4848] text-[#FDEDD6]"

  return (
    <div className="flex items-center justify-center space-x-2">
      {/* Previous Button */}
      {currentPage === 1 ? (
        <span className={`${buttonClasses} ${disabledClasses}`}>
          <ChevronLeft className="w-5 h-5" />
        </span>
      ) : (
        <Link
          href={buildUrl(currentPage - 1)}
          className={`${buttonClasses} ${enabledClasses}`}
          aria-label={t('previous')}
        >
          <ChevronLeft className="w-5 h-5" />
        </Link>
      )}

      {/* Page Numbers */}
      {pageNumbers.map((page, index) => (
        page === '...' ? (
          <span key={`ellipsis-${index}`} className="flex items-center justify-center w-10 h-10 text-[#FDEDD6]/50">
            ...
          </span>
        ) : (
          <Link
            key={`page-${page}`}
            href={buildUrl(page as number)}
            className={`flex items-center justify-center w-10 h-10 rounded-lg transition-colors ${
              currentPage === page
                ? 'bg-[#e26139] text-white font-semibold'
                : 'bg-[#463737] hover:bg-[#5a4848] text-[#FDEDD6]'
            }`}
          >
            {page}
          </Link>
        )
      ))}

      {/* Next Button */}
      {currentPage === totalPages ? (
        <span className={`${buttonClasses} ${disabledClasses}`}>
          <ChevronRight className="w-5 h-5" />
        </span>
      ) : (
        <Link
          href={buildUrl(currentPage + 1)}
          className={`${buttonClasses} ${enabledClasses}`}
          aria-label={t('next')}
        >
          <ChevronRight className="w-5 h-5" />
        </Link>
      )}

      {/* Page Info */}
      <div className="ml-4 text-sm text-[#FDEDD6]/60">
        {t('pageInfo', { current: currentPage, total: totalPages })}
      </div>
    </div>
  )
}