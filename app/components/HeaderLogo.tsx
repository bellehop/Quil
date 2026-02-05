import Image from "next/image"

export default function HeaderLogo() {
  return (
    <>
      {/* Fallback img for SSR/initial load */}
      <img
        src="https://i.ibb.co/8gyzpf9J/Logo-3-pt-2-Copy-1.png"
        alt="Quillabel Logo"
        className="object-contain w-full h-full"
        style={{ display: 'block' }}
      />
      {/* Next.js Image for optimization */}
      <Image
        src="https://i.ibb.co/8gyzpf9J/Logo-3-pt-2-Copy-1.png"
        alt="Quillabel Logo"
        fill={true}
        className="object-contain hidden"
        unoptimized
      />
    </>
  )
}