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

  return (
    <div className="flex gap-2">
      <input
        type="text"
        value={searchTerm}
        onChange={(e) => onSearchTermChange(e.target.value)}
        placeholder={placeholder}
        className="flex-1 bg-transparent text-[#FDEDD6] placeholder-[#FDEDD6]/60 border-none outline-none px-4 py-2 focus:ring-0 focus:outline-none"
      />
      <button
        type="button"
        onClick={onReset}
        className="bg-[#463737] text-[#FDEDD6] px-4 py-2 rounded-lg hover:bg-[#5a4848] transition-colors"
      >
        {t('reset')}
      </button>
      <button
        type="submit"
        className="bg-[#3b82f6] text-white px-6 py-2 rounded-lg hover:bg-[#2563eb] transition-colors"
      >
        {t('search')}
      </button>
    </div>
  )
}