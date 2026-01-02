import Link from "next/link"

export default function PrivacyPolicyPage() {
  return (
    <div className="min-h-screen bg-[#271d1d] text-[#FDEDD6]">
      <div className="max-w-4xl mx-auto px-4 py-12">
        <Link 
          href="/" 
          className="inline-block mb-8 text-[#e26139] hover:text-[#d4532e] transition-colors"
        >
          ← Back to Home
        </Link>
        
        <h1 className="text-3xl font-bold mb-6">Privacy Policy</h1>
        
        <div className="space-y-6 text-[#FDEDD6]/80">
          <section>
            <h2 className="text-xl font-semibold mb-3">Information We Collect</h2>
            <p>We collect product information from publicly available sources to help you find and compare hair care products.</p>
          </section>
          
          <section>
            <h2 className="text-xl font-semibold mb-3">How We Use Information</h2>
            <p>All data is used solely to display product information and specifications. We do not sell or share user data.</p>
          </section>
          
          <section>
            <h2 className="text-xl font-semibold mb-3">Third-Party Links</h2>
            <p>Our site may contain links to external websites. We are not responsible for the content or privacy practices of these sites.</p>
          </section>
        </div>
      </div>
    </div>
  )
}
