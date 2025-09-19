"use client";

import React, { useState } from "react";
import Image from "next/image";
import Breadcrumb from "@/app/components/breadcrumb";

// Data for the FAQ sections
const multiSectionFaqData = [
  {
    title: "Om Tak24",
    items: [
      {
        question: "Hvordan fungerer Tak24?",
        answer:
          "Du beskriver takjobben din, og vi kobler deg med opptil tre godkjente taktekkere i ditt område. De tar kontakt med deg for befaring og sender deg tilbud – helt gratis og uforpliktende.",
      },
      {
        question: "Er det gratis å bruke Tak24?",
        answer:
          "Ja, Tak24 er helt gratis for deg som kunde. Det er taktekkeren som betaler for å være en del av plattformen.",
      },
      {
        question: "Hvem får jeg tilbud fra?",
        answer:
          "Du får tilbud fra opptil tre forhåndsgodkjente taktekkere i ditt nærområde. Vi velger ut aktører basert på kapasitet, erfaring og geografi.",
      },
      {
        question: "Hvordan kvalitetssikrer dere taktekkere?",
        answer:
          "Vi kontrollerer referanser, fagbrev, økonomi, nødvendige godkjenninger og forsikringer. Kun seriøse aktører som oppfyller våre krav får være med i nettverket.",
      },
      {
        question: "Hvordan vet jeg om en taktekker er pålitelig?",
        answer:
          "Alle taktekkere hos Tak24 er forhåndsgodkjente. I tillegg kan du selv be om referanser og sjekke tidligere arbeid. På den måten får du både trygghet og kontroll før du velger leverandør.",
      },
    ],
  },
  {
    title: "Takprosjekt og tjenester",
    items: [
      {
        question: "Hva slags takarbeid kan jeg få hjelp med?",
        answer:
          "Vi formidler alt fra nytt tak og rehabilitering til etterisolering, takfornying, beslag, taksikring og blikkenslagerarbeid. Ingen jobber er for store eller små.",
      },
      {
        question: "Kan jeg bruke Tak24 for næringsbygg eller borettslag?",
        answer:
          "Ja, vi hjelper både privatpersoner, borettslag, sameier og næringsbygg. Vi kobler deg med aktører som har erfaring med prosjekter i din kategori.",
      },
      {
        question: "Hvor raskt får jeg svar?",
        answer:
          "Som regel tar det kort tid før de første taktekkerne tar kontakt. Ofte hører du fra dem innen 1–2 virkedager.",
      },
      {
        question: "Må jeg ta imot alle tilbudene?",
        answer:
          "Nei, du velger helt selv om du vil gå videre med ett av tilbudene. Det er ingen forpliktelser.",
      },
    ],
  },
  {
    title: "Befaring og oppfølging",
    items: [
      {
        question: "Er befaring inkludert?",
        answer:
          "Ja, taktekkere som gir tilbud avtaler normalt en gratis befaring før de sender deg et pristilbud.",
      },
      {
        question: "Hvordan vet jeg at taktekkeren er seriøs?",
        answer:
          "Vi slipper kun inn seriøse aktører på plattformen. Du kan være trygg på at taktekkeren har dokumentert erfaring, nødvendige godkjenninger og forsikringer.",
      },
      {
        question: "Hva skjer etter jeg har valgt taktekker?",
        answer:
          "Når du har valgt en taktekker, avtaler dere tid for oppstart. All videre oppfølging, kontrakt og fakturering skjer direkte mellom deg og håndverkeren.",
      },
    ],
  },
  {
    title: "Trygghet og garanti",
    items: [
      {
        question: "Er alle taktekkere forsikret?",
        answer:
          "Ja, vi krever at alle samarbeidende taktekkere har gyldige forsikringer, slik at du som kunde er trygg dersom noe uforutsett skulle skje.",
      },
      {
        question: "Tilbyr Tak24 garanti?",
        answer:
          "Selve garantien gis av taktekkeren som utfører arbeidet. Tak24 sørger for at du kun får tilbud fra seriøse aktører som stiller med garantier i tråd med norsk lovverk.",
      },
    ],
  },
];

const Faq = (): JSX.Element => {
  const [openId, setOpenId] = useState<string | null>("0-0");

  const handleToggle = (id: string) => {
    setOpenId(openId === id ? null : id);
  };

  const breadcrumbItems = [
    { label: "Tak24", href: "/" },
    { label: "FAQs", href: "/faq" },
  ];

  return (
    <>
      {/* Breadcrumb */}
      <div className="max-w-[1250px] mx-auto px-4 sm:px-8 mt-[19px] flex flex-row gap-2">
        {" "}
        {/* Responsive Change -> Adjusted padding */}
        <Breadcrumb items={breadcrumbItems} />
      </div>

      {/* Section 1 */}
      <div className="max-w-[1440px] mx-auto text-center px-4 mt-[60px]">
        <div className="max-w-[612px] mx-auto flex flex-col gap-[34px] items-center">
          <h1 className="font-inter font-bold text-4xl lg:text-[52px] lg:leading-[62px] tracking-normal text-primary">
            {" "}
            {/* Responsive Change -> Font size */}
            Ofte stilte spørsmål
          </h1>
          <p className="font-outfit font-regular text-[16px] leading-[24px] tracking-normal text-primary text-center">
            Finn svar på de mest vanlige spørsmålene om Tak24 og om hvordan
            tjenesten fungerer
          </p>
        </div>
      </div>

      {/* Section 2 */}
      <div className="max-w-[1170px] mx-auto flex flex-col justify-center mt-[84px] mb-[84px] px-4">
        {" "}
        {/* Responsive Change -> Added padding */}
        {multiSectionFaqData.map((section, sectionIndex) => {
          const sectionKey = `section-${sectionIndex}`;
          return (
            // Responsive Change -> Stacks vertically on mobile, row on desktop
            <div
              key={sectionKey}
              className="flex flex-col lg:flex-row justify-between items-start py-[60px] border-b border-[#21242733] gap-8 lg:gap-0"
            >
              <h3 className="font-inter font-bold text-[32px] leading-[40px] tracking-normal text-primary">
                {section.title}
              </h3>
              {/* Responsive Change -> Full width on mobile, fixed on desktop */}
              <div className="flex flex-col w-full lg:w-[656px] gap-6">
                {section.items.map((item, itemIndex) => {
                  const itemId = `${sectionIndex}-${itemIndex}`;
                  const isOpen = openId === itemId;

                  return (
                    <div
                      key={itemId}
                      className={`pb-6 ${
                        isOpen
                          ? "border-b-[2px] border-[#212427]"
                          : "border-b border-[#DCDCD8]"
                      }`}
                    >
                      <div
                        className="flex flex-row justify-between items-center cursor-pointer gap-4" // Responsive Change -> Added gap
                        onClick={() => handleToggle(itemId)}
                      >
                        <h5 className="font-inter font-bold text-[20px] leading-[28px] tracking-normal text-primary">
                          {item.question}
                        </h5>
                        <Image
                          src={
                            isOpen ? "/images/minus.svg" : "/images/plus.svg"
                          }
                          alt={isOpen ? "Minus" : "Plus"}
                          width={24}
                          height={24}
                          className="transition-transform duration-300 flex-shrink-0" // Responsive Change -> Added flex-shrink-0
                          style={{
                            transform: isOpen
                              ? "rotate(180deg)"
                              : "rotate(0deg)",
                          }}
                        />
                      </div>
                      <div
                        className="overflow-hidden transition-all duration-500 ease-in-out"
                        style={{ maxHeight: isOpen ? "200px" : "0px" }}
                      >
                        <p className="font-outfit font-regular text-[16px] leading-[24px] tracking-normal text-primary pt-3">
                          {item.answer}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>
    </>
  );
};

export default function Faqs() {
  return <Faq />;
}
