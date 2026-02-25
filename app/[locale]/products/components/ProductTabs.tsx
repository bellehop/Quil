'use client'
import { useState } from 'react'
import { useTranslations } from 'next-intl'
import ProductSpecsTable from './ProductSpecsTable'
import PlatformSearchButtons from './PlatformSearchButtons'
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

  const tabs = [
    { id: 'description', label: t('description') },
    { id: 'ingredients', label: t('ingredients') },
  ]

  if (whiteLabelAlternatives.length > 0) {
    tabs.push({ id: 'similar', label: t('similar') })
  }

  const isValidTab = tabs.find(t => t.id === activeTab)
  const finalActiveTab = isValidTab ? activeTab : tabs[0].id

  // Filter ingredients by the active variant (spec_id)
  const visibleIngredients = ingredients.filter(ing => 
    !ing.spec_id || ing.spec_id === activeSpec.id
  );

  return (
    <div className="bg-[#3a2c2c] rounded-xl overflow-hidden border border-[#463737] shadow-sm">
      <div className="flex border-b border-[#463737]">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id as any)}
            className={`flex-1 py-4 text-center font-medium transition-colors ${
              finalActiveTab === tab.id
                ? 'text-[#FDEDD6] bg-[#B0B7C3]'
                : 'text-[#FDEDD6] bg-[#463737] hover:bg-[#5a4848]'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      <div className="p-6">
        {/* Description Tab */}
        <div className={finalActiveTab === 'description' ? '' : 'hidden'}>
          <div className="space-y-8">
            {product.description && (
              <div>
                <p className="text-[#FDEDD6]/90 leading-relaxed">
                  {product.description}
                </p>
              </div>
            )}
            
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
            
            <PlatformSearchButtons productTitle={product.title} />
          </div>
        </div>

        {/* Ingredients Tab */}
        <div className={finalActiveTab === 'ingredients' ? '' : 'hidden'}>
          <div>
            {visibleIngredients.length > 0 ? (
              <ul className="space-y-2">
                {visibleIngredients.map((ingredient, index) => (
                  <li key={`${ingredient.name}-${index}`} className="flex items-start gap-3 py-2">
                    <div className="w-2 h-2 mt-2 bg-[#e26139] rounded-full flex-shrink-0" />
                    <span className="text-[#FDEDD6]/90">{ingredient.name}</span>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="text-[#FDEDD6]/70 italic">{t('noIngredients')}</p>
            )}
            
            <PlatformSearchButtons productTitle={product.title} />
          </div>
        </div>

        {/* Similar Items Tab - always rendered but hidden when inactive */}
        <div className={finalActiveTab === 'similar' ? '' : 'hidden'}>
          {whiteLabelAlternatives.length > 0 && (
            <div className="space-y-6">
              <p className="text-[#FDEDD6]/90 mb-4">
                {t('similarIntro')}
              </p>
              <div className="space-y-4">
                {whiteLabelAlternatives.map((item) => (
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
            </div>
          )}
        </div>
      </div>
    </div>
  )
}