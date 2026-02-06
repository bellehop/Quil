import Logo from "./components/Logo"

import HomeForm from "./components/HomeForm"
import ButtonGroup from "./components/ButtonGroup"
import PrivacyPolicyButton from "./components/PrivacyPolicyButton"
import { getProductTypes } from '@/lib/product-types'

export default async function Home() {
  // Fetch product types from Supabase (same as products page)
  const productTypes = await getProductTypes()

  return (
    <div className="min-h-screen bg-[#271d1d] text-[#FDEDD6]">
      {/* Main Container */}
      <div className="max-w-7xl mx-auto px-4 py-16">
        
        {/* Logo Section */}
        <div className="text-center pt-12">
          <Logo />
        </div>

        {/* THE SPACER - 100px of invisible space to force them apart */}
        <div className="h-[30px] w-full"></div>

        {/* HomeForm Section - Forced to start with 0 margin */}
        <div className="mt-0 mb-12">
          <HomeForm productTypes={productTypes} />
        </div>

        {/* Browse Options */}
        <div className="mb-12">
          <ButtonGroup />
        </div>

        {/* Privacy Policy */}
        <div className="text-center">
          <PrivacyPolicyButton />
        </div>
      </div>
    </div>
  )
}



