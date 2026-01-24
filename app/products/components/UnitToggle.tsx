'use client'

import { useRouter, useSearchParams, usePathname } from 'next/navigation'

interface UnitToggleProps {
  currentUnit: 'metric' | 'imperial'
}

export default function UnitToggle({ currentUnit }: UnitToggleProps) {
  const router = useRouter()
  const searchParams = useSearchParams()
  const pathname = usePathname()

  const toggleUnit = () => {
    const params = new URLSearchParams(searchParams.toString())
    const newUnit = currentUnit === 'metric' ? 'imperial' : 'metric'
    
    params.set('unit', newUnit)
    
    router.push(`${pathname}?${params.toString()}`, { scroll: false })
  }

  return (
    <div className="flex items-center justify-between p-3 bg-[#5a4848] rounded-lg">
      <span className="text-sm font-medium text-[#FDEDD6]">Display Units:</span>
      <button
        onClick={toggleUnit}
        className="flex items-center gap-2 px-3 py-1.5 bg-[#463737] hover:bg-[#5a4848] rounded-md transition-colors"
      >
        <span className={`text-sm font-medium ${currentUnit === 'metric' ? 'text-[#FDEDD6]' : 'text-[#FDEDD6]/50'}`}>
          Metric
        </span>
        <div className="relative w-10 h-5">
          <div className={`absolute top-0 w-5 h-5 rounded-full bg-[#e26139] transition-transform ${currentUnit === 'imperial' ? 'translate-x-5' : 'translate-x-0'}`} />
        </div>
        <span className={`text-sm font-medium ${currentUnit === 'imperial' ? 'text-[#FDEDD6]' : 'text-[#FDEDD6]/50'}`}>
          Imperial
        </span>
      </button>
    </div>
  )
}
