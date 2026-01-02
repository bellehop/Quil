"use client"

import { useRouter } from 'next/navigation'

export default function PrivacyPolicyButton() {
  const router = useRouter()

  const goToPrivacyPolicy = () => {
    router.push('/privacy-policy')
  }

  return (
    <div className="mt-16 pt-8 border-t border-[#463737]">
      <button
        onClick={goToPrivacyPolicy}
        className="text-[#FDEDD6]/60 hover:text-[#FDEDD6] transition-colors text-sm"
      >
        Privacy Policy
      </button>
    </div>
  )
}
