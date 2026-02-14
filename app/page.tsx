import Logo from "./components/Logo"
import HomeForm from "./components/HomeForm"
import ButtonGroup from "./components/ButtonGroup"
import { getProductTypes } from '@/lib/product-types'

export default async function Home() {
  const productTypes = await getProductTypes()

  return (
    <div className="min-h-screen bg-[#271d1d] text-[#FDEDD6]">
      <div className="max-w-7xl mx-auto px-4 py-16">
        
        {/* Logo Section */}
        <div className="text-center pt-12">
          <Logo />
        </div>

        {/* Tagline/Description */}
        <div className="text-center max-w-3xl mx-auto mt-8 px-4 space-y-2">
          <p className="text-lg text-[#FDEDD6]/80 leading-relaxed">
            Search, filter, and compare various hair products.
          </p>
          <p className="text-lg text-[#FDEDD6]/80 leading-relaxed">
            Browse detailed specifications, ingredient lists, size options,
          </p>
          <p className="text-lg text-[#FDEDD6]/80 leading-relaxed">
            free‑from preferences, and more.
          </p>
          <p className="text-lg text-[#FDEDD6]/80 leading-relaxed">
            An advanced product index for effective searching.
          </p>
        </div>

        {/* Browse Products Button */}
        <div className="mt-12">
          <ButtonGroup />
        </div>

        {/* SPACER DIV – forces gap regardless of component styles */}
        <div className="h-8" aria-hidden="true"></div>

        {/* HomeForm Section */}
        <div>
          <HomeForm productTypes={productTypes} />
        </div>

      </div>
    </div>
  )
}