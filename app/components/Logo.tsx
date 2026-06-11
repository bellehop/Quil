import Image from "next/image";

export default function Logo() {
  return (
    <Image
      src="/logo-original.png"
      alt="Quillabel Logo"
      width={300}
      height={75}
      priority
      className="object-contain shrink-0"
    />
  );
}