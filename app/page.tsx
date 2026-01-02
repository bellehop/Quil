import Logo from "./components/Logo"
import SearchBar from "./components/SearchBar"
import ProductTypeFilter from "./components/ProductTypeFilter"
import ButtonGroup from "./components/ButtonGroup"
import PrivacyPolicyButton from "./components/PrivacyPolicyButton"

export default function Home() {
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

        {/* Search Section */}
        <div className="mb-12">
          <SearchBar />
        </div>

        {/* Browse Options */}
        <div className="mb-12">
          <ButtonGroup />
        </div>

        {/* Product Type Filter */}
        <div className="mb-12">
          <ProductTypeFilter />
        </div>

        {/* Privacy Policy */}
        <div className="text-center">
          <PrivacyPolicyButton />
        </div>
      </div>
    </div>
  )
}
