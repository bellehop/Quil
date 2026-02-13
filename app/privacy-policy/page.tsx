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

        <h1 className="text-3xl font-bold mb-2">Privacy Policy</h1>
        <p className="text-sm text-[#FDEDD6]/60 mb-8">
          Last updated: {new Date().toLocaleDateString()}
        </p>

        <div className="space-y-8 text-[#FDEDD6]/80 leading-relaxed">
          <section>
            <h2 className="text-xl font-semibold mb-3 text-[#FDEDD6]">1. Introduction</h2>
            <p>
              Welcome to Quillabel. Your privacy is important to us. This policy explains what information we collect, how we use it, and your rights. By using our website, you agree to the practices described here.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold mb-3 text-[#FDEDD6]">2. What Information We Collect</h2>
            <p className="mb-2">We collect only anonymized usage data to understand how visitors interact with our site:</p>
            <ul className="list-disc pl-5 space-y-1">
              <li>
                <strong>Page views, referrer, browser type, screen size</strong> – via <a href="https://www.goatcounter.com" target="_blank" rel="noopener noreferrer" className="text-[#e26139] hover:underline">GoatCounter</a>, a privacy‑focused analytics tool.
              </li>
              <li>
                <strong>No cookies, no personal identifiers, no IP storage.</strong> GoatCounter anonymizes IP addresses before storage.
              </li>
            </ul>
            <p className="mt-2">
              We do <strong>not</strong> collect names, email addresses, postal addresses, phone numbers, payment information, or any other personally identifiable information.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold mb-3 text-[#FDEDD6]">3. How We Use Information</h2>
            <p>
              The anonymized data is used only to improve our website – for example, to see which products are popular and how users navigate the site. We do not use it for marketing, profiling, or automated decision‑making.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold mb-3 text-[#FDEDD6]">4. Affiliate Links</h2>
            <p>
              Some links on Quillabel are affiliate links. If you click one and make a purchase, we may earn a small commission at no extra cost to you. This is disclosed in our <Link href="/affiliate-disclosure" className="text-[#e26139] hover:underline">Affiliate Disclosure</Link>.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold mb-3 text-[#FDEDD6]">5. Cookies and Tracking</h2>
            <p>
              We do not use cookies, localStorage, or any persistent tracking technologies. GoatCounter does not set cookies. Our website functions without any client‑side storage.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold mb-3 text-[#FDEDD6]">6. Data Sharing and Third Parties</h2>
            <p>
              We do not sell, rent, or trade your information. The only third‑party service we use is GoatCounter for analytics, and they act as a data processor under strict confidentiality. They cannot use your data for their own purposes.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold mb-3 text-[#FDEDD6]">7. Your Rights</h2>
            <p>
              Depending on your location (e.g., EU under GDPR, California under CCPA), you may have rights to access, correct, or delete your personal data. Since we collect no personal data, these rights are largely not applicable. However, if you have questions, contact us at the email below.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold mb-3 text-[#FDEDD6]">8. Changes to This Policy</h2>
            <p>
              We may update this policy occasionally. The latest version will always be posted here with the “Last updated” date. Significant changes may be announced on our website.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold mb-3 text-[#FDEDD6]">9. Contact Us</h2>
            <p>
              If you have any questions or concerns, please email us at: <a href="mailto:info@quillabel.app" className="text-[#e26139] hover:underline">info@quillabel.app</a>.
            </p>
          </section>
        </div>
      </div>
    </div>
  )
}