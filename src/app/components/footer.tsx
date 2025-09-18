// components/Footer.tsx
import Image from "next/image";
import Link from "next/link";

type NavItem = { label: string; href: string };
type NavColumn = { title: string; items: NavItem[] };

const columns: NavColumn[] = [
  {
    title: "TAK24",
    items: [
      { label: "Om oss", href: "/om-oss" },
      { label: "Team", href: "/team" },
      { label: "Kvalitetssikring", href: "/kvalitetssikring" },
      { label: "Samarbeid", href: "/partner" },
      { label: "Anmeldelser", href: "#" },
    ],
  },
  {
    title: "FINN HJELP",
    items: [
      { label: "Slik fungerer det", href: "/slik-fungerer-det" },
      { label: "Ofte stilte spørsmål", href: "/faq" },
      { label: "Kontakt oss", href: "/kontakt" },
      { label: "Få 3 tilbud", href: "/tilbud" },
    ],
  },
  {
    title: "INNHOLD",
    items: [
      { label: "Områder", href: "#" },
      { label: "Prosjektguider", href: "#" },
      { label: "Prisguider", href: "#" },
      { label: "Alle Artikler", href: "#" },
    ],
  },
];

const socials = [
  {
    label: "Facebook",
    href: "https://www.facebook.com",
    src: "/images/facebook.svg",
  },
  {
    label: "Instagram",
    href: "https://www.instagram.com",
    src: "/images/instagram.svg",
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com",
    src: "/images/linkedin.svg",
  },
];

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <div className="pt-20 pb-5 bg-foreground border border-[#F4F4F4]">
      <div className="max-w-[1170px] mx-auto flex flex-col gap-12 md:flex-row">
        {/* Left block */}
        <div className="flex-1">
          <div className="max-w-[328px] flex flex-col gap-10">
            <div className="flex flex-col gap-6">
              <p className="font-playfair font-black text-[38.54px] leading-normal tracking-[4%] text-white">
                Tak24
              </p>
              <p className="font-outfit text-[16px] leading-[24px] text-white">
                Tak24 er en gratis tjeneste for deg som skal bytte, rehabilitere
                eller legge nytt tak. Vi matcher deg med kvalitetssikrede
                taktekkere &ndash; helt uforpliktende. Du får rask oversikt over
                pris, prosess og valgmuligheter.
              </p>
            </div>

            <div className="flex flex-row gap-6">
              {socials.map((s) => (
                <Link
                  key={s.label}
                  href={s.href}
                  aria-label={s.label}
                  target="_blank"
                >
                  <Image src={s.src} alt={s.label} width={24} height={24} />
                </Link>
              ))}
            </div>
          </div>
        </div>

        {/* Right block */}
        <div className="flex-1 md:pl-[15px]">
          <div className="flex flex-col sm:flex-row justify-between w-full gap-10">
            {columns.map((col) => (
              <nav key={col.title} aria-labelledby={`footer-${col.title}`}>
                <p
                  id={`footer-${col.title}`}
                  className="font-inter font-bold text-[20px] leading-[26px] text-white mb-6"
                >
                  {col.title}
                </p>
                <ul className="flex flex-col gap-6 max-w-[180px]">
                  {col.items.map((item) => (
                    <li key={item.label}>
                      <Link
                        href={item.href}
                        className="font-outfit text-[16px] leading-[24px] text-white hover:underline"
                      >
                        {item.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </nav>
            ))}
          </div>
        </div>
      </div>

      <div className="max-w-[1170px] mx-auto mt-[56px] border-t border-white/10 pt-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <p className="font-outfit text-base text-white">
            © {year} TAK24.NO | Alle rettigheter
          </p>

          <div className="flex items-center gap-x-4 text-base font-outfit text-white">
            <Link href="/vilkar-personvern" className="hover:underline">
              Personvernerklæring
            </Link>
            <span aria-hidden className="h-4 w-px bg-white/30"></span>
            <Link href="/vilkar-personvern" className="hover:underline">
              Vilkår og betingelser
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
