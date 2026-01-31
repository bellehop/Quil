'use client'

import { ExternalLink, Search } from 'lucide-react'

interface PlatformSearchButtonsProps {
  productTitle: string
}

export default function PlatformSearchButtons({
  productTitle
}: PlatformSearchButtonsProps) {
  const encodedTitle = encodeURIComponent(productTitle)
  
  // 4 RELIABLE global platforms - Title search only
  const platforms = [
    {
      name: 'AliExpress',
      searchUrl: `https://www.aliexpress.com/wholesale?SearchText=${encodedTitle}`,
      color: 'bg-orange-600 hover:bg-orange-700'
    },
    {
      name: 'Alibaba',
      searchUrl: `https://www.alibaba.com/trade/search?SearchText=${encodedTitle}`,
      color: 'bg-yellow-600 hover:bg-yellow-700 text-black'
    },
    {
      name: 'Temu',
      searchUrl: `https://www.temu.com/search_result.html?search_key=${encodedTitle}`,
      color: 'bg-blue-600 hover:bg-blue-700'
    },
    {
      name: 'Lazada',
      searchUrl: `https://www.lazada.sg/catalog/?q=${encodedTitle}`,
      color: 'bg-[#0F146E] hover:bg-[#1a237e]'
    }
  ]

  return (
    <div className="mt-8 pt-8 border-t border-[#5a4848]">
      <h3 className="text-lg font-medium text-[#FDEDD6] mb-4">
        Search on Other Platforms
      </h3>
      
      <div className="mb-4 text-sm text-[#FDEDD6]/70">
        <p>Use these buttons if:</p>
        <ul className="list-disc pl-5 mt-1 space-y-1">
          <li>The AliExpress link is unavailable</li>
          <li>You prefer shopping on another platform</li>
          <li>You need faster shipping to your region</li>
        </ul>
      </div>

      {/* Title search buttons for 4 reliable platforms */}
      <div>
        <h4 className="text-md font-medium text-[#FDEDD6] mb-3 flex items-center gap-2">
          <Search className="w-4 h-4" />
          Search by Title
        </h4>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
          {platforms.map((platform) => (
            <a
              key={platform.name}
              href={platform.searchUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={`flex items-center justify-center gap-2 p-3 rounded-lg transition-colors text-white ${platform.color}`}
              title={`Search "${productTitle}" on ${platform.name}`}
            >
              <ExternalLink className="w-4 h-4" />
              <span className="font-medium">{platform.name}</span>
            </a>
          ))}
        </div>
      </div>

      <div className="mt-6 text-xs text-[#FDEDD6]/40">
        <p>These are simple search buttons. For direct purchases with affiliate earnings, use the AliExpress links above.</p>
      </div>
    </div>
  )
}
