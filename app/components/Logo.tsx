import Image from "next/image";

export default function Logo() {
  return (
    <div className="flex justify-center p-8">
      <Image
        src="https://i.ibb.co/W4R6cGXy/Logo-3-1.png"
        alt="Quillabel Logo"
        width={400}
        height={100}
        priority
        className="object-contain"
        unoptimized
      />
    </div>
  );
}
