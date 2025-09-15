import React from "react";
import { Separator } from "../../../../components/ui/separator";

const socialMediaLinks = [
  {
    alt: "Facebook",
    src: "/facebook.svg",
  },
  {
    alt: "Instagram",
    src: "/instagram.svg",
  },
  {
    alt: "Linked in",
    src: "/linkedin.svg",
  },
];

const footerColumns = [
  {
    title: "TAK24",
    links: [
      "Om oss",
      "Eksperter",
      "Kvalitetssikring",
      "Samarbeid",
      "Anmeldelser",
    ],
  },
  {
    title: "FINN HJELP",
    links: [
      "Slik fungerer det",
      "Ofte stilte spørsmål",
      "Kontakt oss",
      "Få 3 tilbud",
    ],
  },
  {
    title: "INNHOLD",
    links: ["Områder", "Prosjektguider", "Prisguider", "Alle Artikler"],
  },
];

export const FooterSection = (): JSX.Element => {
  return (
    <footer className="w-full bg-transparent">
      <div className="flex flex-col w-full items-start gap-14 pt-20 pb-5 px-[135px] bg-[#212427] border-t border-[#f4f4f4]">
        <div className="flex items-start justify-between w-full">
          <div className="flex flex-col w-[328px] items-start gap-10">
            <div className="flex flex-col items-start gap-6 w-full">
              <h2 className="[font-family:'Playfair_Display',Helvetica] font-extrabold text-[#ffffff] text-[38.5px] tracking-[1.54px] leading-[normal]">
                Tak24
              </h2>

              <p className="[font-family:'Outfit',Helvetica] font-normal text-[#ffffff] text-base tracking-[0] leading-6">
                Tak24 er en gratis tjeneste for deg som skal bytte, rehabilitere
                eller legge nytt tak. Vi matcher deg med kvalitetssikrede
                taktekkere – helt uforpliktende. Du får rask oversikt over pris,
                prosess og valgmuligheter.
              </p>
            </div>

            <div className="inline-flex items-start gap-6">
              {socialMediaLinks.map((social, index) => (
                <img
                  key={index}
                  className="w-6 h-6"
                  alt={social.alt}
                  src={social.src}
                />
              ))}
            </div>
          </div>

          <div className="inline-flex items-start gap-[120px]">
            {footerColumns.map((column, columnIndex) => (
              <div
                key={columnIndex}
                className="inline-flex flex-col items-start gap-6"
              >
                <h3 className="[font-family:'Inter',Helvetica] font-bold text-[#ffffff] text-xl tracking-[0] leading-[26px] whitespace-nowrap">
                  {column.title}
                </h3>

                {column.links.map((link, linkIndex) => (
                  <div
                    key={linkIndex}
                    className="[font-family:'Outfit',Helvetica] font-normal text-[#ffffff] text-base tracking-[0] leading-6"
                  >
                    {link}
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>

        <div className="flex flex-col items-start gap-6 w-full">
          <Separator className="w-full h-px bg-[#ffffff1a]" />

          <div className="flex items-start justify-between w-full">
            <div className="[font-family:'Outfit',Helvetica] font-normal text-[#ffffff] text-base tracking-[0] leading-6 whitespace-nowrap">
              © 2025 TAK24.NO | Alle rettigheter
            </div>

            <div className="[font-family:'Outfit',Helvetica] font-normal text-[#ffffff] text-base tracking-[0] leading-6 whitespace-nowrap">
              Personvernerklæring&nbsp;&nbsp;&nbsp;&nbsp;I&nbsp;&nbsp;&nbsp;&nbsp;Vilkår
              og betingelser
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};
