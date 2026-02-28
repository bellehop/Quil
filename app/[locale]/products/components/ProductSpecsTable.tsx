'use client'
import { useTranslations, useMessages } from 'next-intl'
interface ProductSpecsTableProps {
  product: {
    category_path?: string
    size?: string
    size_unit?: string
    size_clean?: number | string
    brand_name?: string
    brand_website?: string
    application?: string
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
  const getCategoryName = () => {
    if (!product.category_path) return tCommon('na')
    const type = product.category_path.split('>').pop()?.trim() || tCommon('na')
    const productTypeMessages = (messages as any).ProductTypes || {}
    if (productTypeMessages[type]) {
      return tProductTypes(type)
    }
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
      <div>
        <h3 className="text-xl font-semibold text-foreground mb-4">{t('productDetails')}</h3>
        <div className="bg-surface-active rounded-xl overflow-hidden">
          <div className="divide-y divide-border-light">
            {attributes.map((attr) => (
              <div key={attr.key} className="flex flex-col sm:flex-row p-5 hover:bg-surface-active/70 transition-colors">
                <div className="sm:w-2/5 font-semibold text-foreground mb-1 sm:mb-0">{attr.key}</div>
                <div className="sm:w-3/5 text-foreground/90">
                  {attr.isLink && attr.href ? (
                    <a
                      href={attr.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-primary hover:text-primary-hover hover:underline font-medium"
                    >
                      {attr.value}
                    </a>
                  ) : (
                    <div>
                      <span className="font-medium">{attr.value}</span>
                      {attr.note && (
                        <span className="text-xs text-muted ml-2">{attr.note}</span>
                      )}
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}