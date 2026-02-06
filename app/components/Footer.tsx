import Link from "next/link"

export default function Footer() {
  return (
    <footer className="bg-[#271d1d] border-t border-[#463737] py-8 mt-12 text-[#FDEDD6]/60 text-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row justify-between items-center gap-4">
        <div className="text-center md:text-left">
          <p className="mb-1">© {new Date().getFullYear()} Quillabel. All rights reserved.</p>
          <p className="text-xs">Product names, logos, and brands are trademarks of their respective owners.</p>
        </div>
        
        <div className="flex gap-6">
          <Link href="/privacy-policy" className="hover:text-[#e26139] transition-colors">Privacy Policy</Link>
          <Link href="/terms-of-service" className="hover:text-[#e26139] transition-colors">Terms of Service</Link>
          <Link href="/affiliate-disclosure" className="hover:text-[#e26139] transition-colors">Affiliate Disclosure</Link>
        </div>
      </div>
    </footer>
  )
}