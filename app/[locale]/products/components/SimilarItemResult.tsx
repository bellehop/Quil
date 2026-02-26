'use client'
import { Link } from '@/i18n/navigation'
import Image from 'next/image'
import { useTranslations } from 'next-intl'
import ProductTypeBadges from '@/app/components/ProductTypeBadges'

interface SimilarItemResultProps {
  item: {
    id: string
    title: string
    brand_name: string
    image_url: string | null
    primary_spec_id: string | null
    product_types?: string[]
  }
  search: string
  types: string[]
  fragranceFree: boolean
  sulfateFree: boolean
  siliconeFree: boolean
  unit: 'metric' | 'imperial'
}

export default function SimilarItemResult({
  item,
  search,
  types,
  fragranceFree,
  sulfateFree,
  siliconeFree,
  unit
}: SimilarItemResultProps) {
  const t = useTranslations('SimilarItemResult')

  const params = new URLSearchParams()

  if (item.primary_spec_id) params.set('specId', item.primary_spec_id)
  if (search) params.set('q', search)
  if (types && types.length > 0) types.forEach(t => params.append('type', t))
  if (fragranceFree) params.set('fragranceFree', 'true')
  if (sulfateFree) params.set('sulfateFree', 'true')
  if (siliconeFree) params.set('siliconeFree', 'true')
  if (unit === 'imperial') params.set('unit', 'imperial')

  const queryString = params.toString()
  const href = `/products/${item.id}${queryString ? `?${queryString}` : ''}`

  return (
    <Link href={href} className="block h-full group">
      <div className="flex gap-4 p-4 bg-surface-hover rounded-lg hover:bg-surface-active transition-colors border border-border-light h-full">
        <div className="relative w-[100px] h-[100px] md:w-[150px] md:h-[150px] lg:w-[200px] lg:h-[200px] shrink-0 bg-surface-hover rounded-lg overflow-hidden border border-border-light">
          {item.image_url ? (
            <Image
              src={item.image_url}
              alt={item.title}
              fill
              className="object-contain p-2"
              sizes="(max-width: 768px) 100px, (max-width: 1024px) 150px, 200px"
            />
          ) : (
            <span className="text-xs text-muted">{t('noImage')}</span>
          )}
        </div>

        <div className="flex-1 flex flex-col">
          <h4 className="font-medium text-foreground">{item.title}</h4>

          {item.brand_name && (
            <div className="mt-1">
              <span className="text-sm text-muted">{t('brandLabel')} </span>
              <span className="text-sm font-medium text-foreground">{item.brand_name}</span>
            </div>
          )}

          {item.product_types && item.product_types.length > 0 && (
            <ProductTypeBadges types={item.product_types} className="mt-2" />
          )}
        </div>
      </div>
    </Link>
  )
}