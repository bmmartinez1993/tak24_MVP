// components/Header.tsx
import Link from "next/link";

export default function Header() {
  return (
    <div className="bg-white border-b border-[#ECECEC]">
      <div className="max-w-[1210px] mx-auto px-5 py-[18px]">
        <div className="flex items-center justify-between">
          <Link href="/">
            <p className="font-playfair font-extrabold text-[30px] tracking-[0.4px] text-primary">
              Tak24
            </p>
          </Link>

          <nav className="hidden md:flex items-center gap-5">
            {/* Navigation Links */}
            <Link
              href="/how-it-works"
            >
              Slik fungerer det
            </Link>
            <Link
              href="/quality"
            >
              Kvalitetssikring
            </Link>
            <Link
              href="/partners"
            >
              Partner
            </Link>
            <Link
              href="/about"
            >
              Om oss
            </Link>
          </nav>

          {/* Right side group with CTA and Theme Selector */}
          <div className="flex items-center gap-2">
            <Link href="/quote">
              <button className="font-outfit font-regular text-base leading-5 tracking-normal px-5 py-3 text-white rounded-lg bg-highlight">
                Få 3 tilbud
              </button>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
