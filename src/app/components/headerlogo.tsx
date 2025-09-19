// components/HeaderLogo.tsx
import Image from "next/image";
import Link from "next/link";

export default function HeaderLogo() {
  return (
    <div className="bg-white border-b border-['#F4F4F4'] flex flex-row justify-center w-full py-[18px]">
      <Link href="/">
        <Image src="/images/logo.svg" alt="Logo" width={90} height={40} />
      </Link>
    </div>
  );
}
