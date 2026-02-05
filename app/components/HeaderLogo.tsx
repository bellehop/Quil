import Link from "next/link"
import Image from "next/image"

export default function HeaderLogo() {
  return (
    <Link href="/" className="block">
      <Image
        src="https://i.ibb.co/8gyzpf9J/Logo-3-pt-2-Copy-1.png"
        alt="Quillabel Logo"
        width={200}
        height={50}
        className="object-contain h-10 w-auto"
        unoptimized
      />
    </Link>
  )
}
