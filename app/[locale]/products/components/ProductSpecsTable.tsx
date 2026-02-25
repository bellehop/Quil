'use client'
import { useState } from 'react'
import { useTranslations, useMessages } from 'next-intl'
import SpecialFilterBadges from './SpecialFilterBadges'

interface ProductSpecsTableProps {
  product: {
    category_path?: string
    size?: string
    size_unit?: string
    size_clean?: number | string
    brand_name?: string
    brand_website?: string
    application?: string
    affiliate_links?: string[]
    fragrance_free?: boolean
    sulfate_free?: boolean
    silicone_free?: boolean
  }
  unit?: 'metric' | 'imperial'
}

export default function ProductSpecsTable({ product, unit = 'metric' }: ProductSpecsTableProps) {
  const t = useTranslations('ProductSpecs')
  const tCommon = useTranslations('Common')
  const tProductTypes = useTranslations('ProductTypes')
  const messages = useMessages()
  const [showAllAffiliateLinks, setShowAllAffiliateLinks] = useState(false)

  const getCategoryName = () => {
    if (!product.category_path) return tCommon('na')

    // Extract the full category name (e.g., "Hair Mask")
    const type = product.category_path.split('>').pop()?.trim() || tCommon('na')

    // Check if a translation exists for the full name
    const productTypeMessages = (messages as any).ProductTypes || {}
    if (productTypeMessages[type]) {
      return tProductTypes(type)  // return translated version
    }

    // No translation: fallback to the full name itself
    return type
  }

  const getDisplaySize = () => {
    if (product.size_clean && product.size_unit) {
      const sizeCleanNum = typeof product.size_clean === 'string'
        ? parseFloat(product.size_clean)
        : product.size_clean
      const unitLower = product.size_unit.toLowerCase()
      if (unit === 'imperial') {
        if (unitLower === 'ml') {
          if (sizeCleanNum === 60) return '2.03 fl oz'
          if (sizeCleanNum === 100) return '3.52 fl oz'
          const flOz = sizeCleanNum * 0.033814
          return `${flOz.toFixed(2)} fl oz`
        }
        if (unitLower === 'g') {
          if (sizeCleanNum === 100) return '3.52 oz'
          const oz = sizeCleanNum * 0.035274
          return `${oz.toFixed(2)} oz`
        }
      }
      return `${sizeCleanNum} ${product.size_unit}`
    }
    return tCommon('standard')
  }

  const getOriginalSize = () => {
    if (product.size_clean && product.size_unit) {
      const sizeCleanNum = typeof product.size_clean === 'string'
        ? parseFloat(product.size_clean)
        : product.size_clean
      return `${sizeCleanNum} ${product.size_unit}`
    }
    return product.size || ''
  }

  const getCleanDomain = (url: string) => {
    if (!url) return tCommon('store')
    try {
      let domain = new URL(url).hostname
        .replace('www.', '')
        .replace('s.click.', '')
        .replace('amzn.to', 'amazon.com')
      const parts = domain.split('.')
      if (parts.length > 2) domain = parts.slice(-2).join('.')
      return domain.charAt(0).toUpperCase() + domain.slice(1)
    } catch {
      return tCommon('store')
    }
  }

  const hasSpecialFilters = product.fragrance_free || product.sulfate_free || product.silicone_free

  const attributes = [
    { key: t('type'), value: getCategoryName() },
    {
      key: t('size'),
      value: getDisplaySize(),
      note: unit !== 'metric' && getOriginalSize() ? `(${getOriginalSize()})` : undefined
    },
    {
      key: t('brand'),
      value: product.brand_name || tCommon('na'),
      isLink: product.brand_website,
      href: product.brand_website
    },
    {
      key: t('application'),
      value: product.application || t('seePackaging')
    },
  ]

  return (
    <div className="space-y-8">
      {hasSpecialFilters && (
        <div className="flex flex-wrap gap-2 mb-4">
          <SpecialFilterBadges
            fragrance_free={product.fragrance_free ?? false}
            sulfate_free={product.sulfate_free ?? false}
            silicone_free={product.silicone_free ?? false}
          />
        </div>
      )}

      <div>
        <h3 className="text-xl font-semibold text-[#FDEDD6] mb-4">{t('productDetails')}</h3>
        <div className="bg-[#5a4848] rounded-xl overflow-hidden">
          <div className="divide-y divide-[#6a5858]">
            {attributes.map((attr) => (
              <div key={attr.key} className="flex p-5 hover:bg-[#6a5858]/30 transition-colors">
                <div className="w-2/5 font-semibold text-[#FDEDD6]">{attr.key}</div>
                <div className="w-3/5 text-[#FDEDD6]/90">
                  {attr.isLink && attr.href ? (
                    <a
                      href={attr.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[#e26139] hover:text-[#d4532e] hover:underline font-medium"
                    >
                      {attr.value}
                    </a>
                  ) : (
                    <div>
                      <span className="font-medium">{attr.value}</span>
                      {attr.note && (
                        <span className="text-xs text-[#FDEDD6]/50 ml-2">{attr.note}</span>
                      )}
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {product.affiliate_links &&
       Array.isArray(product.affiliate_links) &&
       product.affiliate_links.length > 0 && (
        <div className="mt-10">
          <h3 className="text-xl font-semibold text-[#FDEDD6] mb-4">{t('whereToBuy')}</h3>
          <div className="space-y-3">
            {product.affiliate_links
              .slice(0, showAllAffiliateLinks ? product.affiliate_links.length : 5)
              .map((link: string, idx: number) => {
                const domain = getCleanDomain(link)
                return (
                  <a
                    key={idx}
                    href={link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between p-4 bg-[#5a4848] hover:bg-[#6a5858] rounded-xl transition-colors group"
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-lg bg-[#e26139]/20 flex items-center justify-center">
                        <span className="text-[#e26139] font-bold text-lg">{idx + 1}</span>
                      </div>
                      <div>
                        <div className="font-medium text-[#FDEDD6]">{domain}</div>
                        <div className="text-sm text-[#FDEDD6]/60">{t('clickToVisit')}</div>
                      </div>
                    </div>
                    <div className="text-[#e26139] group-hover:text-[#d4532e] font-semibold">
                      {t('shopNow')} →
                    </div>
                  </a>
                )
              })}
          </div>
          
          {product.affiliate_links.length > 5 && (
            <div className="mt-6 text-center">
              <button
                onClick={() => setShowAllAffiliateLinks(!showAllAffiliateLinks)}
                className="text-[#e26139] hover:text-[#d4532e] font-medium text-sm hover:underline"
              >
                {showAllAffiliateLinks
                  ? t('showLess')
                  : t('showMore', { count: product.affiliate_links.length - 5 })}
              </button>
            </div>
          )}
          <div className="mt-4 text-sm text-[#FDEDD6]/60">
            <p>{t('affiliateNote1')}</p>
            <p className="mt-1">{t('affiliateNote2')}</p>
          </div>
        </div>
      )}
    </div>
  )
}