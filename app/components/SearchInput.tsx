'use client'

import { useTranslations } from 'next-intl'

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
      <input
        type="text"
        value={searchTerm}
        onChange={(e) => onSearchTermChange(e.target.value)}
        placeholder={placeholder}
        className="flex-1 bg-transparent text-foreground placeholder:text-foreground/60 border border-border rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-primary"
      />
      <div className="flex gap-2 self-end sm:self-auto">
        <button
          type="button"
          onClick={onReset}
          disabled={isResetDisabled}
          className="flex-1 sm:flex-none bg-surface text-foreground px-4 py-2 rounded-lg hover:bg-surface-hover transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {t('reset')}
        </button>
        <button
          type="submit"
          className="flex-1 sm:flex-none bg-primary text-white px-6 py-2 rounded-lg hover:bg-primary-hover transition-colors"
        >
          {t('search')}
        </button>
      </div>
    </div>
  )
}