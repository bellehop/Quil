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
    <div className="flex items-center gap-2">
      <span className="text-sm text-[#FDEDD6]/70">Units:</span>
      <button
        onClick={toggleUnit}
        className={`px-3 py-1.5 rounded-md text-sm font-medium transition-colors ${
          currentUnit === 'metric'
            ? 'bg-[#e26139] text-white'
            : 'bg-[#5a4848] text-[#FDEDD6] hover:bg-[#6a5858]'
        }`}
      >
        Metric
      </button>
      <button
        onClick={toggleUnit}
        className={`px-3 py-1.5 rounded-md text-sm font-medium transition-colors ${
          currentUnit === 'imperial'
            ? 'bg-[#e26139] text-white'
            : 'bg-[#5a4848] text-[#FDEDD6] hover:bg-[#6a5858]'
        }`}
      >
        Imperial
      </button>
    </div>
  )
}