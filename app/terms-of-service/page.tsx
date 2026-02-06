export default function TermsOfService() {
  return (
    <div className="min-h-screen bg-[#271d1d] text-[#FDEDD6]">
      <div className="max-w-4xl mx-auto px-4 py-12">
        <div className="bg-[#463737] rounded-xl p-6 md:p-8">
          <h1 className="text-3xl md:text-4xl font-bold mb-8">Terms of Service</h1>
          
          <div className="space-y-6">
            <section>
              <h2 className="text-2xl font-semibold mb-3">Acceptance of Terms</h2>
              <p className="text-[#FDEDD6]/90 leading-relaxed">
                By accessing and using Quillable, you accept and agree to be bound by these 
                Terms of Service. If you do not agree, please do not use our service.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold mb-3">Service Description</h2>
              <p className="text-[#FDEDD6]/90 leading-relaxed">
                Quillable is a product comparison platform that helps users discover and 
                compare hair care products across multiple e-commerce platforms. We provide 
                product information, specifications, and affiliate links to third-party retailers.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold mb-3">Affiliate Disclosure</h2>
              <p className="text-[#FDEDD6]/90 leading-relaxed">
                Our service contains affiliate links to retailers like AliExpress, Alibaba, 
                Temu, and Lazada. We may earn commissions on qualifying purchases made 
                through these links, at no additional cost to you.
              </p>
            </section>

            {/* NEW SECTION: ADDED HERE */}
            <section>
              <h2 className="text-2xl font-semibold mb-3">Prohibited Uses</h2>
              <p className="text-[#FDEDD6]/90 leading-relaxed">
                You agree not to:
              </p>
              <ul className="list-disc pl-5 mt-2 space-y-2 text-[#FDEDD6]/90">
                <li>Scrape, crawl, or use automated means to extract data from Quillable</li>
                <li>Use our data to create a competing product or service</li>
                <li>Reverse engineer, decompile, or disassemble any part of our service</li>
                <li>Bypass any technical measures or rate limits we implement</li>
                <li>Use our service to generate training data for AI models</li>
              </ul>
              <p className="mt-3 text-[#FDEDD6]/90 leading-relaxed">
                Violations may result in termination of access and legal action.
              </p>
            </section>

            {/* NEW SECTION: ADDED HERE */}
            <section>
              <h2 className="text-2xl font-semibold mb-3">Intellectual Property</h2>
              <p className="text-[#FDEDD6]/90 leading-relaxed">
                The Quillable database, product information, and website design are proprietary.
                You may not copy, reproduce, or create derivative works without permission.
              </p>
              <p className="mt-2 text-[#FDEDD6]/90 leading-relaxed">
                Product names, logos, and brands displayed are trademarks of their respective owners.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold mb-3">Limitation of Liability</h2>
              <p className="text-[#FDEDD6]/90 leading-relaxed">
                Quillable is provided "as is" without warranties of any kind. We are not 
                responsible for the accuracy of product information, pricing, availability, 
                or any transactions made through third-party retailers.
              </p>
            </section>

            <div className="pt-6 border-t border-[#5a4848]">
              <p className="text-sm text-[#FDEDD6]/70">
                Last updated: {new Date().toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}