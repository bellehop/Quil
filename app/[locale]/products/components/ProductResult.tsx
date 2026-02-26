import { Link } from '@/i18n/navigation'
import Image from 'next/image'
import SpecialFilterBadges from './SpecialFilterBadges'
import ProductTypeBadges from '@/app/components/ProductTypeBadges'
import ViewDetailsButton from '@/app/components/ViewDetailsButton'
import { useTranslations } from 'next-intl'

interface ProductResultProps {
  product: {
    id: string
    title: string
    image_url: string | null
    product_types: string[]
    fragrance_free: boolean
    sulfate_free: boolean
    silicone_free: boolean
    primary_spec_id: string | null
  }
  search: string
  types: string[]
  fragranceFree: boolean
  sulfateFree: boolean
  siliconeFree: boolean
  unit: 'metric' | 'imperial'
  page: number
  priority?: boolean
  view: 'grid' | 'list'
}

export default function ProductResult({
  product,
  search,
  types,
  fragranceFree,
  sulfateFree,
  siliconeFree,
  unit,
  page,
  priority = false,
  view
}: ProductResultProps) {
  const t = useTranslations('Product')

  const queryParts: string[] = []

  if (product.primary_spec_id) {
    queryParts.push(`specId=${product.primary_spec_id}`)
  }
  if (search) queryParts.push(`q=${encodeURIComponent(search)}`)
  types.forEach(type => queryParts.push(`type=${encodeURIComponent(type)}`))
  if (fragranceFree) queryParts.push('fragranceFree=true')
  if (sulfateFree) queryParts.push('sulfateFree=true')
  if (siliconeFree) queryParts.push('siliconeFree=true')
  if (unit === 'imperial') queryParts.push('unit=imperial')
  if (page > 1) queryParts.push(`page=${page}`)

  const queryString = queryParts.join('&')
  const href = `/products/${product.id}${queryString ? `?${queryString}` : ''}`

  // Grid view (vertical card)
  if (view === 'grid') {
    return (
      <div className="bg-surface hover:bg-surface-hover rounded-xl p-4 transition-colors flex flex-col h-full">
        <div className="relative w-full aspect-[4/3] rounded-lg overflow-hidden bg-surface-active mb-3">
          {product.image_url ? (
            <Image
              src={product.image_url}
              alt={product.title}
              fill
              className="object-contain p-2"
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
              loading={priority ? 'eager' : 'lazy'}
              {...(priority ? { fetchPriority: 'high' } : {})}
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center">
              <span className="text-muted text-sm">{t('noImage')}</span>
            </div>
          )}
        </div>

        <div className="flex-1 flex flex-col">
          {/* Larger title for grid view */}
          <h2 className="text-lg md:text-xl font-semibold text-foreground line-clamp-2 mb-2">
            {product.title}
          </h2>

          <SpecialFilterBadges
            fragrance_free={product.fragrance_free}
            sulfate_free={product.sulfate_free}
            silicone_free={product.silicone_free}
            className="mb-2"
          />

          <ProductTypeBadges types={product.product_types} className="mb-3" />

          <div className="mt-auto pt-2">
            <ViewDetailsButton href={href} className="block w-full">
              {t('viewDetails')}
            </ViewDetailsButton>
          </div>
        </div>
      </div>
    )
  }

  // List view (horizontal row)
  return (
    <div className="bg-surface hover:bg-surface-hover rounded-xl p-4 transition-colors flex flex-row gap-4 items-start">
      <div className="flex-shrink-0 w-24 md:w-32">
        <div className="relative w-full aspect-square rounded-lg overflow-hidden bg-surface-active">
          {product.image_url ? (
            <Image
              src={product.image_url}
              alt={product.title}
              fill
              className="object-contain p-2"
              sizes="(max-width: 768px) 96px, 128px"
              loading={priority ? 'eager' : 'lazy'}
              {...(priority ? { fetchPriority: 'high' } : {})}
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center">
              <span className="text-muted text-xs">{t('noImage')}</span>
            </div>
          )}
        </div>
      </div>

      <div className="flex-1 flex flex-col min-w-0">
        <h2 className="text-lg font-semibold text-foreground line-clamp-2 mb-1">
          {product.title}
        </h2>

        <div className="flex flex-wrap gap-2 mb-2">
          <SpecialFilterBadges
            fragrance_free={product.fragrance_free}
            sulfate_free={product.sulfate_free}
            silicone_free={product.silicone_free}
          />
          <ProductTypeBadges types={product.product_types} />
        </div>

        <div className="mt-2">
          <ViewDetailsButton href={href} className="inline-block w-auto px-4">
            {t('viewDetails')}
          </ViewDetailsButton>
        </div>
      </div>
    </div>
  )
}