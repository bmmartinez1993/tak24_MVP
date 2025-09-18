// components/Header.tsx
import Image from "next/image";
import Link from "next/link";

export default function Header() {
  return (
    <div className="bg-white border-b border-['#ECECEC']">
      <div className="max-w-[1210px] mx-auto px-5 py-[18px]">
        <div className="flex items-center justify-between">
          <Link
            href="/"
            className="font-outfit text-[16px] leading-[24px] text-white hover:underline"
          >
            <Image
              src="/images/logo.svg"
              alt="Logo Icon"
              width={90}
              height={40}
            />
          </Link>

          <nav className="hidden md:flex items-center gap-5 pr-[54px]">
            <Link
              href="/howitworks"
              className="font-outfit font-regular text-[#212427] text-base leading-6 tracking-normal"
            >
              Slik fungerer det
            </Link>
            <Link
              href="/quality"
              className="font-outfit font-regular text-[#212427] text-base leading-6 tracking-normal"
            >
              Kvalitetssikring
            </Link>
            <Link
              href="/partners"
              className="font-outfit font-regular text-[#212427] text-base leading-6 tracking-normal"
            >
              Partner
            </Link>
            <Link
              href="/about"
              className="font-outfit font-regular text-[#212427] text-base leading-6 tracking-normal"
            >
              Om oss
            </Link>
          </nav>

          <button className="font-outfit font-regular text-base leading-5 tracking-normal px-5 py-4 bg-[#212427] text-white rounded-lg">
            Få 3 tilbud
          </button>
        </div>
      </div>
    </div>
  );
}
