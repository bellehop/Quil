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
  
  // ✅ 1. ADD THIS STATE VARIABLE
  const [showAllSimilar, setShowAllSimilar] = useState(false)
  // Filter ingredients for the active spec
  const visibleIngredients = ingredients.filter(ing =>
    !ing.spec_id || ing.spec_id === activeSpec.id
  )
  // Build tabs dynamically, hiding empty ones
  const tabs = [
    { id: 'description', label: t('description') },
    ...(visibleIngredients.length > 0 ? [{ id: 'ingredients', label: t('ingredients') }] : []),
    ...(whiteLabelAlternatives.length > 0 ? [{ id: 'similar', label: t('similar') }] : []),
  ]
  // ✅ 2. FIX: Changed `t =>` to `tab =>` to prevent shadowing the `useTranslations` variable
  const isValidTab = tabs.find(tab => tab.id === activeTab)
  const finalActiveTab = isValidTab ? activeTab : tabs[0].id
  return (
    <div className="bg-surface rounded-xl overflow-hidden border border-border shadow-sm">
      <div className="flex border-b border-border">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id as any)}
            className={`flex-1 py-4 text-center font-medium transition-colors ${
              finalActiveTab === tab.id
                ? 'text-foreground bg-[#B0B7C3]'
                : 'text-foreground bg-surface-hover hover:bg-surface-active'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>
      <div className="p-6">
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
        {/* Ingredients Tab (only rendered if tab exists) */}
        {visibleIngredients.length > 0 && (
          <div className={finalActiveTab === 'ingredients' ? '' : 'hidden'}>
            <div>
              <ul className="space-y-2">
                {visibleIngredients.map((ingredient, index) => (
                  <li key={`${ingredient.name}-${index}`} className="flex items-start gap-3 py-2">
                    <div className="w-2 h-2 mt-2 bg-primary rounded-full flex-shrink-0" />
                    <span className="text-foreground/90">{ingredient.name}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        )}
        {/* ✅ 3. ADD THE UPDATED SIMILAR ITEMS TAB HERE */}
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