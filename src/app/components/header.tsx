// components/Header.tsx
import Link from "next/link";
import Image from "next/image";

export default function Header() {
  return (
    <div className="bg-white border-b border-[#ECECEC]">
      <div className="max-w-[1210px] mx-auto px-5 py-[18px]">
        <div className="flex items-center justify-between">
          <Link href="/">
            <Image src="/images/logo.svg" alt="Logo" width={90} height={40} />
          </Link>

          <nav className="hidden md:flex items-center gap-5">
            {/* Navigation Links */}
            <Link
              href="/slik-fungerer-det"
            >
              Slik fungerer det
            </Link>
            <Link
              href="/kvalitetssikring"
            >
              Kvalitetssikring
            </Link>
            <Link
              href="/partner"
            >
              Partner
            </Link>
            <Link
              href="/om-oss"
            >
              Om oss
            </Link>
          </nav>

          {/* Right side group with CTA and Theme Selector */}
          <div className="flex items-center gap-2">
            <Link href="/tilbud">
              <button className="font-outfit font-regular text-base leading-5 tracking-normal px-5 py-3 text-white rounded-lg bg-highlight hover:bg-hover">
                Få 3 tilbud
              </button>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
