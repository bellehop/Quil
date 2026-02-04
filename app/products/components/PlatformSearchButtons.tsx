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
  
  // 4 RELIABLE global platforms - Simple brown with white text
  const platforms = [
    {
      name: 'AliExpress',
      searchUrl: `https://www.aliexpress.com/wholesale?SearchText=${encodedTitle}`
    },
    {
      name: 'Alibaba',
      searchUrl: `https://www.alibaba.com/trade/search?SearchText=${encodedTitle}`
    },
    {
      name: 'Temu',
      searchUrl: `https://www.temu.com/search_result.html?search_key=${encodedTitle}`
    },
    {
      name: 'Lazada',
      searchUrl: `https://www.lazada.sg/catalog/?q=${encodedTitle}`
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
        className="flex items-center justify-between w-full p-4 bg-[#463737] hover:bg-[#5a4848] rounded-lg border border-[#5a4848] transition-all duration-200 hover:border-[#7a6868]"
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
            <ChevronUp className="w-5 h-5 text-[#FDEDD6]" />
          ) : (
            <ChevronDown className="w-5 h-5 text-[#FDEDD6]" />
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
                className="
                  flex items-center justify-between 
                  p-4 rounded-lg 
                  transition-all duration-200 
                  bg-[#5a4848] hover:bg-[#6a5858]
                  border-2 border-[#5a4848]
                  text-white
                  hover:shadow-lg
                "
                title={`Search "${productTitle}" on ${platform.name}`}
              >
                <div className="flex items-center gap-3">
                  <ExternalLink className="w-5 h-5" />
                  <span className="font-semibold">{platform.name}</span>
                </div>
                <span className="text-sm opacity-90">→</span>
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
