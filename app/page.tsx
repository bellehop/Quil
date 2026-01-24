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
      <div className="max-w-7xl mx-auto px-4 py-12">
        {/* Header with Logo */}
        <div className="text-center mb-12">
          <Logo />
          <p className="mt-4 text-lg text-[#FDEDD6]/80">
            Search and browse hair care products with detailed specifications
          </p>
        </div>

        {/* HomeForm (combines search and filter) */}
        <div className="mb-12">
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
