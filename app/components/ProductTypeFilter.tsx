"use client"

import { useEffect, useState } from 'react'

type ProductType = {
  product_type: string
}

export default function ProductTypeFilter() {
  const [types, setTypes] = useState<ProductType[]>([])
  const [selectedTypes, setSelectedTypes] = useState<string[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchProductTypes()
  }, [])

  async function fetchProductTypes() {
    try {
      // We'll implement this later - for now just mock data
      // This gets the component working without database dependency
      const mockTypes = [
        { product_type: 'Shampoo' },
        { product_type: 'Conditioner' },
        { product_type: 'Hair Mask' },
        { product_type: 'Styling Cream' },
        { product_type: 'Oil' },
      ]
      
      setTypes(mockTypes)
    } catch (error) {
      console.error('Error fetching product types:', error)
    } finally {
      setLoading(false)
    }
  }

  const toggleType = (type: string) => {
    setSelectedTypes(prev =>
      prev.includes(type)
        ? prev.filter(t => t !== type)
        : [...prev, type]
    )
  }

  return (
    <div className="w-full max-w-2xl mx-auto mt-8">
      <h3 className="text-lg font-semibold mb-3 text-[#FDEDD6]">
        Filter by Product Type
      </h3>
      
      {loading ? (
        <div className="text-[#FDEDD6]/70">Loading product types...</div>
      ) : (
        <div className="flex flex-wrap gap-2">
          {types.map(type => (
            <button
              key={type.product_type}
              onClick={() => toggleType(type.product_type)}
              className={`px-4 py-2 rounded-full transition-colors ${
                selectedTypes.includes(type.product_type)
                  ? 'bg-[#e26139] text-white'
                  : 'bg-[#463737] text-[#FDEDD6] hover:bg-[#5a4848]'
              }`}
            >
              {type.product_type}
            </button>
          ))}
        </div>
      )}
      
      {selectedTypes.length > 0 && (
        <div className="mt-4 text-sm text-[#FDEDD6]/70">
          Selected: {selectedTypes.join(', ')}
        </div>
      )}
    </div>
  )
}
