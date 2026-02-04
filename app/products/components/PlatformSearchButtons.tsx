'use client'

import { useState } from 'react'
import { ExternalLink, Search, ChevronDown, ChevronUp } from 'lucide-react'

interface PlatformSearchButtonsProps {
  productTitle: string
}

export default function PlatformSearchButtons({
  productTitle
}: PlatformSearchButtonsProps) {
  const [isDropdownOpen, setIsDropdownOpen] = useState(false)
  const encodedTitle = encodeURIComponent(productTitle)
  
  // 4 RELIABLE global platforms - Title search only
  const platforms = [
    {
      name: 'AliExpress',
      searchUrl: `https://www.aliexpress.com/wholesale?SearchText=${encodedTitle}`,
      color: 'bg-orange-600 hover:bg-orange-700 border-orange-700',
      hoverColor: 'bg-orange-700',
      textColor: 'text-white'
    },
    {
      name: 'Alibaba',
      searchUrl: `https://www.alibaba.com/trade/search?SearchText=${encodedTitle}`,
      color: 'bg-yellow-500 hover:bg-yellow-600 border-yellow-600',
      hoverColor: 'bg-yellow-600',
      textColor: 'text-black'
    },
    {
      name: 'Temu',
      searchUrl: `https://www.temu.com/search_result.html?search_key=${encodedTitle}`,
      color: 'bg-blue-600 hover:bg-blue-700 border-blue-700',
      hoverColor: 'bg-blue-700',
      textColor: 'text-white'
    },
    {
      name: 'Lazada',
      searchUrl: `https://www.lazada.sg/catalog/?q=${encodedTitle}`,
      color: 'bg-[#0F146E] hover:bg-[#1a237e] border-[#0F146E]',
      hoverColor: 'bg-[#1a237e]',
      textColor: 'text-white'
    }
  ]

  const toggleDropdown = () => {
    setIsDropdownOpen(!isDropdownOpen)
  }

  return (
    <div className="mt-8 pt-8 border-t border-[#5a4848]">
      {/* Dropdown Toggle Button */}
      <button
        onClick={toggleDropdown}
        className="flex items-center justify-between w-full p-4 bg-[#463737] hover:bg-[#5a4848] rounded-lg border border-[#5a4848] transition-all duration-200 hover:border-[#7a6868] group"
      >
        <div className="flex items-center gap-3">
          <Search className="w-5 h-5 text-[#FDEDD6]" />
          <span className="text-lg font-medium text-[#FDEDD6]">
            Search on Other Platforms
          </span>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-sm text-[#FDEDD6]/70">
            {isDropdownOpen ? 'Hide' : 'Show'} platforms
          </span>
          {isDropdownOpen ? (
            <ChevronUp className="w-5 h-5 text-[#FDEDD6] transition-transform" />
          ) : (
            <ChevronDown className="w-5 h-5 text-[#FDEDD6] transition-transform" />
          )}
        </div>
      </button>

      {/* Dropdown Content */}
      {isDropdownOpen && (
        <div className="mt-4 p-5 bg-[#463737] rounded-lg border border-[#5a4848] shadow-lg">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {platforms.map((platform) => (
              <a
                key={platform.name}
                href={platform.searchUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={`
                  flex items-center justify-between 
                  p-4 rounded-lg 
                  transition-all duration-200 
                  ${platform.color} 
                  ${platform.textColor}
                  border-2 ${platform.color.split(' ')[2] || 'border-transparent'}
                  relative overflow-hidden
                  hover:shadow-lg
                `}
                title={`Search "${productTitle}" on ${platform.name}`}
              >
                {/* Hover Highlight Effect */}
                <div className="absolute inset-0 bg-white/0 hover:bg-white/10 transition-all duration-300" />
                
                <div className="flex items-center gap-3 relative z-10">
                  <ExternalLink className="w-5 h-5" />
                  <span className="font-semibold">{platform.name}</span>
                </div>
                <span className="text-sm opacity-90 relative z-10">→</span>
              </a>
            ))}
          </div>
          
          {/* Footer Space - Empty but keeps layout */}
          <div className="mt-4 pt-4 border-t border-[#5a4848]/30">
            {/* Empty footer - maintains spacing */}
          </div>
        </div>
      )}
    </div>
  )
}
