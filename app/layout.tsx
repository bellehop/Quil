import type { Metadata, Viewport } from "next"
import { Inter } from "next/font/google"
import "./globals.css"
import Footer from "./components/Footer"

const inter = Inter({ subsets: ["latin"] })

export const metadata: Metadata = {
  title: "Quillabel - Hair Care Product Database",
  description: "Search and browse hair care products with detailed specifications",
  manifest: "/manifest.json",
  appleWebApp: {
    capable: true,
    statusBarStyle: "black-translucent",
    title: "Quillabel",
  },
}

export const viewport: Viewport = {
  themeColor: "#271d1d",
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className="h-full">
      <head>
        <meta name="apple-mobile-web-app-capable" content="yes" />
      </head>
      <body className={`${inter.className} h-full bg-[#271d1d] text-[#FDEDD6]`}>
        <div className="min-h-screen pb-safe">
          {children}
          <Footer />
        </div>
      </body>
    </html>
  )
}