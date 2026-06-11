'use client'

import { useTranslations } from 'next-intl'
import { X } from 'lucide-react'

interface SearchInputProps {
  searchTerm: string
  onSearchTermChange: (value: string) => void
  onReset: () => void
  placeholder?: string
}

export default function SearchInput({
  searchTerm,
  onSearchTermChange,
  onReset,
  placeholder = "Search Product"
}: SearchInputProps) {
  const t = useTranslations('Common')
  const isResetDisabled = !searchTerm.trim()

  return (
    <div className="flex flex-col sm:flex-row gap-2">
      {/* Input row with inline X reset */}
      <div className="relative flex-1">
        <input
          type="text"
          value={searchTerm}
          onChange={(e) => onSearchTermChange(e.target.value)}
          placeholder={placeholder}
          className="w-full bg-transparent text-foreground placeholder:text-foreground/60 border border-border rounded-lg px-4 py-2 pr-8 focus:outline-none focus:ring-2 focus:ring-primary"
        />
        {searchTerm && !isResetDisabled && (
          <button
            type="button"
            onClick={onReset}
            className="absolute right-2 top-1/2 -translate-y-1/2 p-1 rounded-md text-muted hover:text-foreground hover:bg-surface-hover transition-colors"
            aria-label={t('clear')}
          >
            <X className="w-4 h-4" />
          </button>
        )}
      </div>

      {/* Search button – always visible */}
      <button
        type="submit"
        className="bg-primary text-white px-4 py-2 rounded-lg hover:bg-primary-hover transition-colors"
      >
        {t('search')}
      </button>
    </div>
  )
}