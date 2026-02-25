import Image from "next/image";

export default function Logo() {
  return (
    <div className="flex justify-center">
      <Image
        src="https://i.ibb.co/W4R6cGXy/Logo-3-1.png"
        alt="Quillabel Logo"
        width={300}
        height={75}
        priority
        className="object-contain w-auto h-auto max-w-xs"
        unoptimized
      />
    </div>
  );
}