'use client'
import { useState } from 'react'
import Link from 'next/link'
import ProductSpecsTable from './ProductSpecsTable'
import PlatformSearchButtons from './PlatformSearchButtons'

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
                ? 'text-[#FDEDD6] bg-[#B0B7C3]' // Slightly darker: #B0B7C3 (between gray-300 and gray-400)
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

        {/* Similar Items Tab */}
        {finalActiveTab === 'similar' && whiteLabelAlternatives.length > 0 && (
          <div className="space-y-6">
            <p className="text-[#FDEDD6]/90 mb-4">
              Similar products from other brands:
            </p>
            <div className="space-y-4">
              {whiteLabelAlternatives.map((item) => {
                const params = new URLSearchParams()
                if (item.primary_spec_id) params.set('specId', item.primary_spec_id)
                if (q) params.set('q', q)
                if (type && type.length > 0) {
                  type.forEach(t => params.append('type', t))
                }
                if (fragranceFree) params.set('fragranceFree', 'true')
                if (sulfateFree) params.set('sulfateFree', 'true')
                if (siliconeFree) params.set('siliconeFree', 'true')
                if (unit === 'imperial') params.set('unit', 'imperial')
                
                const queryString = params.toString()
                const href = `/products/${item.id}${queryString ? `?${queryString}` : ''}`
                return (
                  <div key={item.id} className="flex gap-4 p-4 bg-[#463737] rounded-lg hover:bg-[#5a4848] transition-colors border border-[#5a4848]">
                    {item.image_url ? (
                      <img
                        src={item.image_url}
                        alt={item.title}
                        className="w-24 h-24 object-contain rounded-lg bg-[#463737] p-2"
                      />
                    ) : (
                      <div className="w-24 h-24 rounded-lg bg-[#463737] flex items-center justify-center border border-[#5a4848]">
                        <span className="text-xs text-[#FDEDD6]/50">No Image</span>
                      </div>
                    )}
                    <div className="flex-1">
                      <h4 className="font-medium text-[#FDEDD6]">{item.title}</h4>
                      {item.product_types && item.product_types.length > 0 && (
                        <div className="flex flex-wrap gap-1 mt-2">
                          {item.product_types.map((typeItem, idx) => (
                            <span key={idx} className="text-xs bg-[#5a4848] text-[#FDEDD6] px-2 py-1 rounded border border-[#7a6868]">
                              {typeItem}
                            </span>
                          ))}
                        </div>
                      )}
                      <Link
                        href={href}
                        className="inline-block mt-3 text-[#e26139] hover:text-[#d4532e] text-sm font-medium"
                      >
                        View Details →
                      </Link>
                    </div>
                  </div>
                )
              })}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}