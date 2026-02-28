'use client'
import { useState } from 'react'
import { Filter, X } from 'lucide-react'
import SearchAndFilter from './SearchAndFilter'
interface MobileFilterDrawerProps {
  searchProps: {
    initialSearch: string
    initialTypes: string[]
    availableTypes: string[]
    unit: 'metric' | 'imperial'
  }
  specialFilterCounts: {
    fragranceFree: number
    sulfateFree: number
    siliconeFree: number
  }
  availableTypes: string[]
}
export default function MobileFilterDrawer({ 
  searchProps, 
  specialFilterCounts, 
  availableTypes 
}: MobileFilterDrawerProps) {
  const [isOpen, setIsOpen] = useState(false)
  return (
    <>
      <button
        onClick={() => setIsOpen(true)}
        className="lg:hidden flex items-center gap-2 px-4 py-2 bg-surface border border-border rounded-lg text-foreground"
      >
        <Filter className="w-5 h-5" />
        <span>Filters</span>
      </button>
      {isOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div className="absolute inset-0 bg-black/50" onClick={() => setIsOpen(false)} />
          <div className="absolute right-0 top-0 h-full w-[85%] max-w-md bg-surface border-l border-border p-6 overflow-y-auto">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-xl font-semibold">Filters</h2>
              <button onClick={() => setIsOpen(false)}>
                <X className="w-6 h-6" />
              </button>
            </div>
            <SearchAndFilter
              {...searchProps}
              specialFilterCounts={specialFilterCounts}
              availableTypes={availableTypes}
              hideSearch={true}
              activeFiltersPosition="top" // Moves active filters to the top
            />
          </div>
        </div>
      )}
    </>
  )
}