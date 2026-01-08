"use client"
export default function BackButton() {
  const handleBack = () => {
    // This preserves the URL params (e.g., ?q=Oil)
    window.history.back()
  }
  return (
    <button
      onClick={handleBack}
      className="text-[#e26139] hover:text-[#d4532e] transition-colors inline-flex items-center gap-2 font-medium"
    >
      ← Back to Products
    </button>
  )
}
