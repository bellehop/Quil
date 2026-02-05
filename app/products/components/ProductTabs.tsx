'use client'
import { useState } from 'react'
import ProductSpecsTable from './ProductSpecsTable'
import PlatformSearchButtons from './PlatformSearchButtons'
import SimilarItemResult from './SimilarItemResult'

interface Ingredient {
  id: string
  ingredient: string
  display_order: number | null | string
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
  ingredients,
  whiteLabelAlternatives = [],
  q,
  type,
  fragranceFree,
  sulfateFree,
  siliconeFree,
  unit = 'metric'
}: ProductTabsProps) {
  const [activeTab, setActiveTab] = useState<'description' | 'ingredients' | 'similar'>('description')

  const tabs = [
    { id: 'description', label: 'Description' },
    { id: 'ingredients', label: 'Ingredients' },
  ]

  if (whiteLabelAlternatives.length > 0) {
    tabs.push({ id: 'similar', label: 'Similar Items' })
  }

  const isValidTab = tabs.find(t => t.id === activeTab)
  const finalActiveTab = isValidTab ? activeTab : tabs[0].id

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
        {finalActiveTab === 'description' && (
          <div className="space-y-8">
            {product.description && (
              <div>
                <p className="text-[#FDEDD6]/90 leading-relaxed">
                  {product.description}
                </p>
              </div>
            )}
            
            <ProductSpecsTable 
              product={product}
              unit={unit}
            />
            
            <PlatformSearchButtons productTitle={product.title} />
          </div>
        )}

        {/* Ingredients Tab */}
        {finalActiveTab === 'ingredients' && (
          <div>
            {ingredients.length > 0 ? (
              <ul className="space-y-2">
                {ingredients.map((ingredient) => (
                  <li key={ingredient.id} className="flex items-start gap-3 py-2">
                    <div className="w-2 h-2 mt-2 bg-[#e26139] rounded-full flex-shrink-0" />
                    <span className="text-[#FDEDD6]/90">{ingredient.ingredient}</span>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="text-[#FDEDD6]/70 italic">No ingredients listed for this product.</p>
            )}
            
            <PlatformSearchButtons productTitle={product.title} />
          </div>
        )}

        {/* Similar Items Tab - NOW USING THE NEW COMPONENT */}
        {finalActiveTab === 'similar' && whiteLabelAlternatives.length > 0 && (
          <div className="space-y-6">
            <p className="text-[#FDEDD6]/90 mb-4">
              Similar products from other brands:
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
  )
}
