"use client"

interface SpecialFilterBadgesProps {
  fragrance_free: boolean
  sulfate_free: boolean
  silicone_free: boolean
  className?: string
}

export default function SpecialFilterBadges({
  fragrance_free,
  sulfate_free,
  silicone_free,
  className = ""
}: SpecialFilterBadgesProps) {
  if (!fragrance_free && !sulfate_free && !silicone_free) {
    return null
  }

  return (
    <div className={`flex flex-wrap gap-1 mb-3 ${className}`}>
      {fragrance_free && (
        <span className="text-xs bg-green-900/30 text-green-300 px-2 py-1 rounded border border-green-800">
          Fragrance-Free
        </span>
      )}
      {sulfate_free && (
        <span className="text-xs bg-blue-900/30 text-blue-300 px-2 py-1 rounded border border-blue-800">
          Sulfate-Free
        </span>
      )}
      {silicone_free && (
        <span className="text-xs bg-purple-900/30 text-purple-300 px-2 py-1 rounded border border-purple-800">
          Silicone-Free
        </span>
      )}
    </div>
  )
}