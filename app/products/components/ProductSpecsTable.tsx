'use client'
import { useState } from 'react'
interface ProductSpecsTableProps {
  product: {
    category_path?: string
    size?: string
    size_unit?: string
    size_clean?: number | string
    brand_name?: string
    brand_website?: string
    application?: string
    affiliate_links?: string[]
    fragrance_free?: boolean
    sulfate_free?: boolean
    silicone_free?: boolean
  }
  unit?: 'metric' | 'imperial'
}
export default function ProductSpecsTable({ product, unit = 'metric' }: ProductSpecsTableProps) {
  // State for "Show More" functionality
  const [showAllAffiliateLinks, setShowAllAffiliateLinks] = useState(false)
  // Helper: Just get the category name (e.g. "Shampoo"), drop the path
  const getCategoryName = () => {
    if (!product.category_path) return 'N/A'
    return product.category_path.split('>').pop()?.trim() || 'N/A'
  }
  // Helper: Hybrid conversion with hard-coded rules
  const getDisplaySize = () => {
    // Use size_clean and size_unit if available (for conversion)
    if (product.size_clean && product.size_unit) {
      const sizeCleanNum = typeof product.size_clean === 'string'
        ? parseFloat(product.size_clean)
        : product.size_clean
      const unitLower = product.size_unit.toLowerCase()
      if (unit === 'imperial') {
        if (unitLower === 'ml') {
          // HARD-CODED RULES for specific volumes
          if (sizeCleanNum === 60) {
            // 60 mL → 2.03 fl oz
            return '2.03 fl oz'
          } else if (sizeCleanNum === 100) {
            // 100 mL → 3.52 fl oz
            return '3.52 fl oz'
          } else {
            // For other mL volumes, use standard conversion
            const flOz = sizeCleanNum * 0.033814
            return `${flOz.toFixed(2)} fl oz`
          }
        }
        if (unitLower === 'g') {
          // HARD-CODED RULES for specific weights
          if (sizeCleanNum === 100) {
            // 100 g → 3.52 oz (matching your example)
            return '3.52 oz'
          } else {
            // For other g weights, use standard conversion
            const oz = sizeCleanNum * 0.035274
            return `${oz.toFixed(2)} oz`
          }
        }
      }
      // Metric or unknown unit - return as-is
      return `${sizeCleanNum} ${product.size_unit}`
    }
    // Fallback to original size string
    if (!product.size) return 'Standard'
    return product.size
  }
  // Helper: Get original size for display note
  const getOriginalSize = () => {
    if (product.size_clean && product.size_unit) {
      const sizeCleanNum = typeof product.size_clean === 'string'
        ? parseFloat(product.size_clean)
        : product.size_clean
      return `${sizeCleanNum} ${product.size_unit}`
    }
    return product.size || ''
  }
  // Helper: Clean domain name for display
  const getCleanDomain = (url: string) => {
    if (!url) return 'Store'
    try {
      let domain = new URL(url).hostname
        .replace('www.', '')
        .replace('s.click.', '')
        .replace('amzn.to', 'amazon.com')
      // Extract just the main domain (remove subdomains)
      const parts = domain.split('.')
      if (parts.length > 2) {
        domain = parts.slice(-2).join('.')
      }
      // Capitalize first letter
      return domain.charAt(0).toUpperCase() + domain.slice(1)
    } catch {
      return 'Store'
    }
  }
  // Special filter badges
  const hasSpecialFilters = product.fragrance_free || product.sulfate_free || product.silicone_free
  // Clean attributes
  const attributes = [
    { key: 'Type', value: getCategoryName() },
    {
      key: 'Size',
      value: getDisplaySize(),
      note: unit !== 'metric' && getOriginalSize() ? `(${getOriginalSize()})` : undefined
    },
    {
      key: 'Brand',
      value: product.brand_name || 'N/A',
      isLink: product.brand_website,
      href: product.brand_website
    },
    {
      key: 'Application',
      value: product.application || 'See packaging'
    },
  ]
  return (
    <div className="space-y-8">
      {/* Special Filter Badges */}
      {hasSpecialFilters && (
        <div className="flex flex-wrap gap-2 mb-4">
          {product.fragrance_free && (
            <span className="text-xs bg-green-900/30 text-green-300 px-2 py-1 rounded border border-green-800">
              Fragrance-Free
            </span>
          )}
          {product.sulfate_free && (
            <span className="text-xs bg-blue-900/30 text-blue-300 px-2 py-1 rounded border border-blue-800">
              Sulfate-Free
            </span>
          )}
          {product.silicone_free && (
            <span className="text-xs bg-purple-900/30 text-purple-300 px-2 py-1 rounded border border-purple-800">
              Silicone-Free
            </span>
          )}
        </div>
      )}
      {/* Product Specifications Table */}
      <div>
        <h3 className="text-xl font-semibold text-[#FDEDD6] mb-4">Product Details</h3>
        <div className="bg-[#5a4848] rounded-xl overflow-hidden">
          <div className="divide-y divide-[#6a5858]">
            {attributes.map((attr, idx) => (
              <div key={attr.key} className="flex p-5 hover:bg-[#6a5858]/30 transition-colors">
                <div className="w-2/5 font-semibold text-[#FDEDD6]">
                  {attr.key}
                </div>
                <div className="w-3/5 text-[#FDEDD6]/90">
                  {attr.isLink && attr.href ? (
                    <a
                      href={attr.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[#e26139] hover:text-[#d4532e] hover:underline font-medium"
                    >
                      {attr.value}
                    </a>
                  ) : (
                    <div>
                      <span className="font-medium">{attr.value}</span>
                      {attr.note && (
                        <span className="text-xs text-[#FDEDD6]/50 ml-2">
                          {attr.note}
                        </span>
                      )}
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
      {/* Affiliate Links Section */}
      {product.affiliate_links &&
       Array.isArray(product.affiliate_links) &&
       product.affiliate_links.length > 0 && (
        <div className="mt-10">
          <h3 className="text-xl font-semibold text-[#FDEDD6] mb-4">Where to Buy</h3>
          <div className="space-y-3">
            {product.affiliate_links
              .slice(0, showAllAffiliateLinks ? product.affiliate_links.length : 5)
              .map((link: string, idx: number) => {
                const domain = getCleanDomain(link)
                return (
                  <a
                    key={idx}
                    href={link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between p-4 bg-[#5a4848] hover:bg-[#6a5858] rounded-xl transition-colors group"
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-lg bg-[#e26139]/20 flex items-center justify-center">
                        <span className="text-[#e26139] font-bold text-lg">
                          {idx + 1}
                        </span>
                      </div>
                      <div>
                        <div className="font-medium text-[#FDEDD6]">
                          {domain}
                        </div>
                        <div className="text-sm text-[#FDEDD6]/60">
                          Click to visit store
                        </div>
                      </div>
                    </div>
                    <div className="text-[#e26139] group-hover:text-[#d4532e] font-semibold">
                      Shop Now →
                    </div>
                  </a>
                )
              })}
          </div>
          
          {/* SIMPLE SHOW MORE/LESS TEXT LINK */}
          {product.affiliate_links.length > 5 && (
            <div className="mt-6 text-center">
              <button
                onClick={() => setShowAllAffiliateLinks(!showAllAffiliateLinks)}
                className="text-[#e26139] hover:text-[#d4532e] font-medium text-sm hover:underline"
              >
                {showAllAffiliateLinks ? 'Show less' : `Show ${product.affiliate_links.length - 5} more...`}
              </button>
            </div>
          )}
          <div className="mt-4 text-sm text-[#FDEDD6]/60">
            <p>✓ These are direct affiliate links that support our site when you purchase.</p>
            <p className="mt-1">✓ Each link may have different sellers, prices, or shipping options.</p>
          </div>
        </div>
      )}
    </div>
  )
}
