'use client'
import { useState } from 'react'
import { ExternalLink, Search, ChevronDown, ChevronUp, Globe } from 'lucide-react'
import { useTranslations } from 'next-intl'

interface PlatformSearchButtonsProps {
  productTitle: string
  showTopBorder?: boolean
}

export default function PlatformSearchButtons({
  productTitle,
  showTopBorder = true
}: PlatformSearchButtonsProps) {
  const t = useTranslations('PlatformSearch')
  const [isDropdownOpen, setIsDropdownOpen] = useState(false)
  const [showLazadaOptions, setShowLazadaOptions] = useState(false)
  const encodedTitle = encodeURIComponent(productTitle)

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
    }
  ]

  const lazadaCountries = [
    { domain: 'lazada.sg', name: t('singapore') },
    { domain: 'lazada.co.id', name: t('indonesia') },
    { domain: 'lazada.com.ph', name: t('philippines') },
    { domain: 'lazada.vn', name: t('vietnam') },
    { domain: 'lazada.co.th', name: t('thailand') },
    { domain: 'lazada.com.my', name: t('malaysia') }
  ]

  const toggleDropdown = () => setIsDropdownOpen(!isDropdownOpen)
  const toggleLazadaOptions = () => setShowLazadaOptions(!showLazadaOptions)

  return (
    <div className={showTopBorder ? 'mt-8 pt-8 border-t border-border-light' : ''}>
      <button
        onClick={toggleDropdown}
        className="flex items-center justify-between w-full p-3 sm:p-4 bg-surface-hover hover:bg-surface-active rounded-lg border border-border-light transition-all duration-200 hover:border-border-light"
      >
        <div className="flex items-center gap-2 sm:gap-3">
          <Search className="w-4 h-4 sm:w-5 sm:h-5 text-foreground" />
          <span className="text-sm sm:text-base lg:text-lg font-medium text-foreground">
            {t('searchOnPlatforms')}
          </span>
        </div>
        <div className="flex items-center gap-1 sm:gap-2">
          <span className="hidden sm:inline text-xs sm:text-sm text-muted">
            {isDropdownOpen ? t('hide') : t('show')} {t('platforms')}
          </span>
          {isDropdownOpen ? (
            <ChevronUp className="w-4 h-4 sm:w-5 sm:h-5 text-foreground" />
          ) : (
            <ChevronDown className="w-4 h-4 sm:w-5 sm:h-5 text-foreground" />
          )}
        </div>
      </button>

      {isDropdownOpen && (
        <div className="mt-4 p-3 sm:p-5 bg-surface-hover rounded-lg border border-border-light shadow-lg">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 sm:gap-3">
            {platforms.map((platform) => (
              <a
                key={platform.name}
                href={platform.searchUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="
                  flex items-center justify-between
                  p-3 sm:p-4 rounded-lg
                  transition-all duration-200
                  bg-surface-active hover:bg-surface-active/70
                  border-2 border-border-light
                  text-foreground text-sm sm:text-base
                  hover:shadow-lg
                "
                title={t('searchTitle', { platform: platform.name, product: productTitle })}
              >
                <div className="flex items-center gap-2 sm:gap-3">
                  <ExternalLink className="w-4 h-4 sm:w-5 sm:h-5" />
                  <span className="font-semibold">{platform.name}</span>
                </div>
                <span className="text-sm opacity-90">→</span>
              </a>
            ))}
            <div className="col-span-1 sm:col-span-2">
              <button
                onClick={toggleLazadaOptions}
                className="
                  w-full
                  flex items-center justify-between
                  p-3 sm:p-4 rounded-lg
                  transition-all duration-200
                  bg-surface-active hover:bg-surface-active/70
                  border-2 border-border-light
                  text-foreground text-sm sm:text-base
                  hover:shadow-lg
                "
              >
                <div className="flex items-center gap-2 sm:gap-3">
                  <Globe className="w-4 h-4 sm:w-5 sm:h-5" />
                  <span className="font-semibold">{t('lazadaChooseCountry')}</span>
                </div>
                <span className="text-sm opacity-90">
                  {showLazadaOptions ? '▲' : '▼'}
                </span>
              </button>
              {showLazadaOptions && (
                <div className="mt-2 ml-4 grid grid-cols-2 gap-2">
                  {lazadaCountries.map((country) => (
                    <a
                      key={country.domain}
                      href={`https://www.${country.domain}/catalog/?q=${encodedTitle}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="
                        flex items-center justify-between
                        p-2 sm:p-3 rounded
                        transition-all duration-200
                        bg-surface-hover hover:bg-surface-active
                        border border-border-light
                        text-foreground text-sm
                        hover:shadow
                      "
                      title={`Lazada ${country.name}`}
                    >
                      <span>{country.domain}</span>
                      <ExternalLink className="w-4 h-4" />
                    </a>
                  ))}
                </div>
              )}
            </div>
          </div>
          <div className="mt-4 pt-4 border-t border-border-light/30"></div>
        </div>
      )}
    </div>
  )
}