'use client'

import { useState } from 'react'

interface Ingredient {
  id: string
  ingredient: string
  display_order: number | null
}

interface Alternative {
  product_id: string
  spec_id: string
  display_size: string
  brand_name?: string
}

interface ProductTabsProps {
  product: any
  ingredients: Ingredient[]
  alternatives: Alternative[]
}

export default function ProductTabs({
  product,
  ingredients,
  alternatives
}: ProductTabsProps) {
  const [activeTab, setActiveTab] = useState<'description' | 'ingredients' | 'alternatives'>('description')

  const tabs = [
    { id: 'description', label: 'Description' },
    { id: 'ingredients', label: 'Ingredients' },
    { id: 'alternatives', label: 'Other Sizes' },
  ]

  return (
    <div className="bg-[#463737] rounded-xl overflow-hidden">
      {/* Tab Headers */}
      <div className="flex border-b border-[#5a4848]">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id as any)}
            className={`flex-1 py-4 text-center font-medium transition-colors ${
              activeTab === tab.id
                ? 'text-[#FDEDD6] bg-[#5a4848]'
                : 'text-[#FDEDD6]/70 hover:text-[#FDEDD6] hover:bg-[#5a4848]/50'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Tab Content */}
      <div className="p-6">
        {/* Description Tab */}
        {activeTab === 'description' && (
          <div className="space-y-4">
            <p className="text-[#FDEDD6]/90 leading-relaxed">
              {product.description || 'No description available.'}
            </p>
            
            {/* Product Attributes */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-6">
              {product.category_path && (
                <div className="bg-[#5a4848] p-4 rounded-lg">
                  <div className="text-sm text-[#FDEDD6]/70">Category</div>
                  <div className="font-medium">{product.category_path.split('>').pop()?.trim()}</div>
                </div>
              )}
              
              {product.application && (
                <div className="bg-[#5a4848] p-4 rounded-lg">
                  <div className="text-sm text-[#FDEDD6]/70">Application</div>
                  <div className="font-medium">{product.application}</div>
                </div>
              )}
              
              {product.tags && product.tags.length > 0 && (
                <div className="bg-[#5a4848] p-4 rounded-lg">
                  <div className="text-sm text-[#FDEDD6]/70">Tags</div>
                  <div className="flex flex-wrap gap-2 mt-2">
                    {product.tags.map((tag: string, idx: number) => (
                      <span key={idx} className="text-xs bg-[#463737] px-2 py-1 rounded">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        )}

        {/* Ingredients Tab */}
        {activeTab === 'ingredients' && (
          <div>
            {ingredients.length > 0 ? (
              <ul className="space-y-2">
                {ingredients
                  .sort((a, b) => (a.display_order || 999) - (b.display_order || 999))
                  .map((ingredient) => (
                    <li key={ingredient.id} className="flex items-start gap-3 py-2">
                      <div className="w-2 h-2 mt-2 bg-[#e26139] rounded-full flex-shrink-0" />
                      <span className="text-[#FDEDD6]/90">{ingredient.ingredient}</span>
                    </li>
                  ))}
              </ul>
            ) : (
              <p className="text-[#FDEDD6]/70 italic">No ingredients listed for this product.</p>
            )}
          </div>
        )}

        {/* Alternatives Tab */}
        {activeTab === 'alternatives' && (
          <div>
            {alternatives.length > 0 ? (
              <div className="space-y-4">
                <p className="text-[#FDEDD6]/90 mb-4">
                  Other available sizes for this product:
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {alternatives.map((alt) => (
                    <div key={alt.spec_id} className="bg-[#5a4848] p-4 rounded-lg">
                      <div className="font-medium mb-2">{alt.display_size}</div>
                      {alt.brand_name && (
                        <div className="text-sm text-[#FDEDD6]/70">
                          Brand: {alt.brand_name}
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            ) : (
              <p className="text-[#FDEDD6]/70 italic">No other sizes available for this product.</p>
            )}
          </div>
        )}
      </div>
    </div>
  )
}
