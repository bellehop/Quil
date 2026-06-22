'use client'
import { useState } from 'react'
import { useTranslations } from 'next-intl'
import ProductSpecsTable from './ProductSpecsTable'
import SimilarItemResult from './SimilarItemResult'

interface Ingredient {
  name: string
  order: number | null
  spec_id?: string | null
}

interface WhiteLabelItem {
  id: string
  title: string
  brand_name: string
  image_url: string | null
  primary_spec_id: string | null
  product_types?: string[]
}

interface ProductTabsProps {
  product: any
  activeSpec: any
  ingredients: Ingredient[]
  whiteLabelAlternatives?: WhiteLabelItem[]
  q?: string
  type?: string[]
  fragranceFree?: boolean
  sulfateFree?: boolean
  siliconeFree?: boolean
  unit?: 'metric' | 'imperial'
}

export default function ProductTabs({
  product,
  activeSpec,
  ingredients,
  whiteLabelAlternatives = [],
  q,
  type,
  fragranceFree,
  sulfateFree,
  siliconeFree,
  unit = 'metric'
}: ProductTabsProps) {
  const t = useTranslations('ProductTabs')
  const [activeTab, setActiveTab] = useState<'description' | 'ingredients' | 'similar'>('description')
  const [showAllSimilar, setShowAllSimilar] = useState(false)

  const visibleIngredients = ingredients.filter(ing =>
    !ing.spec_id || ing.spec_id === activeSpec.id
  )

  const tabs = [
    { id: 'description', label: t('description') },
    ...(visibleIngredients.length > 0 ? [{ id: 'ingredients', label: t('ingredients') }] : []),
    ...(whiteLabelAlternatives.length > 0 ? [{ id: 'similar', label: t('similar') }] : []),
  ]

  const isValidTab = tabs.find(tab => tab.id === activeTab)
  const finalActiveTab = isValidTab ? activeTab : tabs[0].id

  return (
    <div className="bg-surface rounded-xl overflow-hidden border border-border shadow-sm">
      {/* FIX 1: Allow horizontal scrolling on mobile + hide scrollbar */}
      <div className="flex border-b border-border overflow-x-auto scrollbar-hide">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id as any)}
            // FIX 2: Prevent text wrapping and allow tabs to shrink only when needed
            className={`flex-1 min-w-fit whitespace-nowrap px-4 py-3 text-sm sm:text-base text-center font-medium transition-colors ${
              finalActiveTab === tab.id
                ? 'text-foreground bg-[#B0B7C3]'
                : 'text-foreground bg-surface-hover hover:bg-surface-active'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* FIX 3: Reduce mobile padding from p-6 to p-4 sm:p-6 */}
      <div className="p-4 sm:p-6">
        {/* Description Tab */}
        <div className={finalActiveTab === 'description' ? '' : 'hidden'}>
          <ProductSpecsTable
            product={{
              ...activeSpec,
              brand_name: product.brand_name,
              brand_website: product.brand_website,
              fragrance_free: product.fragrance_free,
              sulfate_free: product.sulfate_free,
              silicone_free: product.silicone_free,
            }}
            unit={unit}
          />
        </div>

        {/* Ingredients Tab */}
        {visibleIngredients.length > 0 && (
          <div className={finalActiveTab === 'ingredients' ? '' : 'hidden'}>
            <ul className="space-y-2">
              {visibleIngredients.map((ingredient, index) => (
                <li key={`${ingredient.name}-${index}`} className="flex items-start gap-3 py-2">
                  <div className="w-2 h-2 mt-2 bg-primary rounded-full flex-shrink-0" />
                  <span className="text-foreground/90">{ingredient.name}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        {/* Similar Items Tab */}
        {whiteLabelAlternatives.length > 0 && (
          <div className={finalActiveTab === 'similar' ? '' : 'hidden'}>
            <div className="space-y-6">
              <p className="text-foreground/90 mb-4">
                {t('similarIntro', { count: whiteLabelAlternatives.length })}
              </p>
              <div className="space-y-4">
                {whiteLabelAlternatives
                  .slice(0, showAllSimilar ? undefined : 5)
                  .map((item) => (
                    <SimilarItemResult
                      key={item.id}
                      item={item}
                      search={q || ''}
                      types={type || []}
                      fragranceFree={fragranceFree || false}
                      sulfateFree={sulfateFree || false}
                      siliconeFree={siliconeFree || false}
                      unit={unit}
                    />
                  ))}
              </div>
              {whiteLabelAlternatives.length > 5 && (
                <button
                  onClick={() => setShowAllSimilar(!showAllSimilar)}
                  className="mt-4 text-primary hover:text-primary-hover font-medium transition-colors"
                >
                  {showAllSimilar ? t('showLess') : t('showMore')}
                </button>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}