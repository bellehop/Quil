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
        {/* Header with Logo - Adjusted spacing */}
        <div className="text-center mb-20 pt-12">
          <Logo />
        </div>

        {/* HomeForm (combines search and filter) - More top margin */}
        <div className="mt-16 mb-12">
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
