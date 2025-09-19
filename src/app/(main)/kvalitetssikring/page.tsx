"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import Breadcrumb from "@/app/components/breadcrumb";
import CheckCircleIcon from "@/app/components/icons/CheckCircleIcon";

// Data for the FAQ section
const qualityFaqData = [
  {
    question: "Hvordan velger Tak24 hvilke taktekkere som får være med?",
    answer:
      "Vi gjør en grundig sjekk av hver enkelt bedrift før samarbeid. Det inkluderer referanser, økonomi, fagbrev, nødvendige godkjenninger og forsikringer.",
  },
  {
    question: 'Hva betyr det at en taktekker er "forhåndsgodkjent"?',
    answer:
      "At en taktekker er forhåndsgodkjent betyr at vi allerede har kontrollert at firmaet oppfyller alle krav til kvalitet, erfaring og trygghet. Dette gir deg ekstra sikkerhet når du mottar tilbud.",
  },
  {
    question: "Kan en taktekker miste godkjenningen hos dere?",
    answer:
      "Ja, dersom en taktekker ikke lenger oppfyller kravene våre, eller får gjentatte dårlige tilbakemeldinger, kan de miste godkjenningen og fjernes fra plattformen.",
  },
  {
    question: "Hvilke godkjenninger ser dere etter?",
    answer:
      "Vi ser blant annet etter sentral godkjenning, relevante fagbrev og gyldige forsikringer. Dette sikrer at du får profesjonelle leverandører som følger gjeldende standarder.",
  },
  {
    question: "Er det trygt å bruke taktekkere via Tak24?",
    answer:
      "Ja, vi legger stor vekt på kvalitetssikring. Alle taktekkere du får tilbud fra gjennom Tak24 er forhåndsgodkjente, og du kan føle deg trygg på at de holder profesjonell standard.",
  },
];

const Quality = (): JSX.Element => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const handleToggle = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  const breadcrumbItems = [
    { label: "Tak24", href: "/" },
    { label: "Kvalitetssikring", href: "/kvalitetssikring" },
  ];

  return (
    <>
      {/* Breadcrumb */}
      <div className="max-w-[1250px] mx-auto px-4 sm:px-8 mt-[19px] flex flex-row gap-2">
        <Breadcrumb items={breadcrumbItems} />
      </div>

      {/* Section 1 */}
      <div className="max-w-[1440px] mx-auto text-center px-4 mt-[60px]">
        <div className="max-w-[719px] mx-auto flex flex-col gap-2 items-center">
          <h1 className="font-inter font-bold text-4xl lg:text-[52px] lg:leading-[62px] tracking-normal text-primary">
            {" "}
            {/* Responsive Change -> Font size */}
            Kvalitetssikring
          </h1>
          <h5 className="font-inter font-bold text-[20px] leading-[28px] tracking-normal text-center text-primary">
            Enkel og trygg vei til riktig taktekker
          </h5>
          <p className="font-outfit font-regular text-[18px] leading-[26px] tracking-normal text-primary">
            For din trygghet samarbeider vi kun med taktekkere vi har
            kontrollert. Vi sjekker økonomi, referanser og godkjenninger – og
            følger opp jevnlig. Bare de som oppfyller våre krav får levere
            tilbud via Tak24.
          </p>
        </div>
      </div>

      {/* Section 2 */}
      {/* Responsive Change -> Image is now responsive */}
      <div className="max-w-[1070px] mx-auto mt-10 px-4">
        <Image
          src="/images/quality-assurance.png"
          alt="How it works"
          width={1070}
          height={447}
          className="w-full h-auto"
        />
      </div>

      {/* Section 3 */}
      <div className="flex flex-col max-w-[1170px] mx-auto justify-center items-center mt-[120px] px-4">
        <div className="mt-9 flex flex-col gap-2">
          <h2 className="font-inter font-bold text-3xl lg:text-[40px] lg:leading-[48px] tracking-normal text-center text-primary">
            {" "}
            {/* Responsive Change -> Font size */}
            Slik kvalitetssikrer vi våre taktekkere
          </h2>
          <p className="font-outfit font-regular text-[18px] leading-[26px] tracking-normal text-center text-primary">
            Vi stiller strenge krav til hvem som får være med – for at du skal
            føle deg trygg hele veien.
          </p>
        </div>
        <div className="mt-[42px] flex flex-col gap-8 lg:gap-20 w-full timeline-container">
          {" "}
          {/* Responsive Change -> Adjusted gap */}
          {/* Timeline Item 1 */}
          <div className="flex flex-col-reverse lg:flex-row items-center justify-between gap-8">
            {" "}
            {/* Responsive Change -> Stacks on mobile */}
            <div className="flex flex-row items-start gap-[40px]">
              <div className="bg-[#F0F1EB] pr-[7px] timeline-number">
                <h3 className="font-inter font-bold text-[32px] leading-[40px] tracking-normal text-primary">
                  01
                </h3>
              </div>
              <div className="flex flex-col gap-8 w-full lg:max-w-[480px]">
                {" "}
                {/* Responsive Change -> Full width on mobile */}
                <div className="flex flex-col gap-3">
                  <h3 className="font-inter font-bold text-[32px] leading-[40px] tracking-normal text-primary">
                    Referanser
                  </h3>
                  <p className="font-inter font-regular text-[22px] leading-[28px] tracking-normal text-primary">
                    Kontinuerlig oppfølging av kundetilfredshet
                  </p>
                  <p className="font-outfit font-regular text-[18px] leading-[26px] tracking-normal text-primary">
                    Vi samler inn vurderinger fra tidligere kunder, og vurderer
                    både kommunikasjon, pålitelighet og kvalitet på utført
                    arbeid.
                  </p>
                </div>
                <div className="flex flex-col gap-3">
                  <div className="flex flex-row gap-2 items-start">
                    <CheckCircleIcon className="mt-1 h-[20px] w-[23px] text-primary" />
                    <p className="font-outfit font-semibold text-[16px] leading-[24px] tracking-normal text-primary">
                      Kvalitetskontroll etter prosjekt
                    </p>
                  </div>
                  <div className="flex flex-row gap-2 items-start">
                    <CheckCircleIcon className="mt-1 h-[20px] w-[23px] text-primary" />
                    <p className="font-outfit font-semibold text-[16px] leading-[24px] tracking-normal text-primary">
                      Kundevurderinger lagres og analyseres
                    </p>
                  </div>
                  <div className="flex flex-row gap-2 items-start">
                    <CheckCircleIcon className="mt-1 h-[20px] w-[23px] text-primary" />
                    <p className="font-outfit font-semibold text-[16px] leading-[24px] tracking-normal text-primary">
                      Ingen betalt fortrinn – kun pålitelighet avgjør
                    </p>
                  </div>
                </div>
                <div className="h-[24px]"></div>
                <Link href="/tilbud">
                  <button className="w-fit rounded-lg border border-[#F4F4F4] px-5 py-4 bg-white hover:bg-gray-300">
                    Få 3 tilbud
                  </button>
                </Link>
              </div>
            </div>
            <Image
              src="/images/quality1.svg"
              alt="Quality 1"
              width={400}
              height={400}
              className="w-full max-w-xs lg:max-w-none lg:w-[400px] h-auto"
            />{" "}
            {/* Responsive Change -> Image scales */}
          </div>
          {/* Timeline Item 2 */}
          <div className="flex flex-col-reverse lg:flex-row items-center justify-between gap-8">
            {" "}
            {/* Responsive Change -> Stacks on mobile */}
            <div className="flex flex-row items-start gap-[40px]">
              <div className="bg-[#F0F1EB] pr-[7px] timeline-number">
                <h3 className="font-inter font-bold text-[32px] leading-[40px] tracking-normal text-primary">
                  02
                </h3>
              </div>
              <div className="flex flex-col gap-8 w-full lg:max-w-[480px]">
                {" "}
                {/* Responsive Change -> Full width on mobile */}
                <div className="flex flex-col gap-3">
                  <h3 className="font-inter font-bold text-[32px] leading-[40px] tracking-normal text-primary">
                    Økonomi
                  </h3>
                  <p className="font-inter font-regular text-[22px] leading-[28px] tracking-normal text-primary">
                    Solid drift gir trygghet for deg
                  </p>
                  <p className="font-outfit font-regular text-[18px] leading-[26px] tracking-normal text-primary">
                    Vi kredittsjekker alle samarbeidspartnere via AAA-registeret
                    (Dun & Bradstreet).
                    <br />
                    Bare selskaper med B-rating eller bedre får levere tilbud
                    gjennom Tak24.
                  </p>
                </div>
                <div className="flex flex-col gap-3">
                  <div className="flex flex-row gap-2 items-start">
                    <CheckCircleIcon className="mt-1 h-[20px] w-[23px] text-primary" />
                    <p className="font-outfit font-semibold text-[16px] leading-[24px] tracking-normal text-primary">
                      Løpende vurdering av soliditet og risiko
                    </p>
                  </div>
                  <div className="flex flex-row gap-2 items-start">
                    <CheckCircleIcon className="mt-1 h-[20px] w-[23px] text-primary" />
                    <p className="font-outfit font-semibold text-[16px] leading-[24px] tracking-normal text-primary">
                      Ingen selskaper med betalingsanmerkninger
                    </p>
                  </div>
                  <div className="flex flex-row gap-2 items-start">
                    <CheckCircleIcon className="mt-1 h-[20px] w-[23px] text-primary" />
                    <p className="font-outfit font-semibold text-[16px] leading-[24px] tracking-normal text-primary">
                      Full transparens og trygghet for deg som kunde
                    </p>
                  </div>
                </div>
                <div className="h-[24px]"></div>
                <Link href="/tilbud">
                  <button className="w-fit rounded-lg border border-[#F4F4F4] px-5 py-4 bg-white hover:bg-gray-300">
                    Få 3 tilbud
                  </button>
                </Link>
              </div>
            </div>
            <Image
              src="/images/quality2.svg"
              alt="Quality 2"
              width={400}
              height={400}
              className="w-full max-w-xs lg:max-w-none lg:w-[400px] h-auto"
            />{" "}
            {/* Responsive Change -> Image scales */}
          </div>
          {/* Timeline Item 3 */}
          <div className="flex flex-col-reverse lg:flex-row items-center justify-between gap-8">
            {" "}
            {/* Responsive Change -> Stacks on mobile */}
            <div className="flex flex-row items-start gap-[40px]">
              <div className="bg-[#F0F1EB] pr-[7px] timeline-number">
                <h3 className="font-inter font-bold text-[32px] leading-[40px] tracking-normal text-primary">
                  03
                </h3>
              </div>
              <div className="flex flex-col gap-8 w-full lg:max-w-[480px]">
                {" "}
                {/* Responsive Change -> Full width on mobile */}
                <div className="flex flex-col gap-3">
                  <h3 className="font-inter font-bold text-[32px] leading-[40px] tracking-normal text-primary">
                    Godkjenninger
                  </h3>
                  <p className="font-inter font-regular text-[22px] leading-[28px] tracking-normal text-primary">
                    Vi sjekker fagbrev og sertifiseringer
                  </p>
                  <p className="font-outfit font-regular text-[18px] leading-[26px] tracking-normal text-primary">
                    Alle samarbeidspartnere må dokumentere relevante
                    godkjenninger.
                  </p>
                </div>
                <div className="flex flex-col gap-3">
                  <div className="flex flex-row gap-2 items-start">
                    <CheckCircleIcon className="mt-1 h-[20px] w-[23px] text-primary" />
                    <p className="font-outfit font-semibold text-[16px] leading-[24px] tracking-normal text-primary">
                      Fagbrev / Mesterbrev i taktekking eller blikkenslager
                    </p>
                  </div>
                  <div className="flex flex-row gap-2 items-start">
                    <CheckCircleIcon className="mt-1 h-[20px] w-[23px] text-primary" />
                    <p className="font-outfit font-semibold text-[16px] leading-[24px] tracking-normal text-primary">
                      Forsikringer (ansvar og yrkesskade)
                    </p>
                  </div>
                  <div className="flex flex-row gap-2 items-start">
                    <CheckCircleIcon className="mt-1 h-[20px] w-[23px] text-primary" />
                    <p className="font-outfit font-semibold text-[16px] leading-[24px] tracking-normal text-primary">
                      Sentral Godkjenning
                    </p>
                  </div>
                </div>
                <div className="h-[24px]"></div>
                <Link href="/tilbud">
                  <button className="w-fit rounded-lg border border-[#F4F4F4] px-5 py-4 bg-white hover:bg-gray-300">
                    Få 3 tilbud
                  </button>
                </Link>
              </div>
            </div>
            <Image
              src="/images/how3.svg"
              alt="How it works 3"
              width={400}
              height={400}
              className="w-full max-w-xs lg:max-w-none lg:w-[400px] h-auto"
            />{" "}
            {/* Responsive Change -> Image scales */}
          </div>
        </div>
      </div>

      {/* Section 4 */}
      <div className="max-w-[1170px] mx-auto flex flex-col justify-center mt-[148px] mb-[93px] px-4">
        <div className="w-fit bg-[#FFDBA0] rounded-[100px] px-[46px] py-[2px]">
          <label className="font-aeonik font-regular leading-7 tracking-normal text-center text-[14px] text-black">
            Kvalitetssikring
          </label>
        </div>
        <div className="mt-4 max-w-[440px] flex flex-col gap-2">
          <p className="font-helvetica font-bold text-3xl lg:text-[48px] lg:leading-[58px] tracking-normal text-primary">
            {" "}
            {/* Responsive Change -> Font size */}
            Ofte stilte spørsmål & svar
          </p>
        </div>
        <p className="mt-4 font-inter font-regular text-[18px] leading-[28px] tracking-normal text-[#262626]">
          Her finner du svar på de vanligste spørsmålene knyttet til
          kvalitetssikring.
        </p>

        <div className="mt-12 w-full max-w-[1170px] flex flex-col lg:flex-row justify-between items-center gap-8">
          {" "}
          {/* Responsive Change -> Stacks on mobile */}
          <Image
            src="/images/faq.svg"
            alt="FAQ"
            width={391}
            height={391}
            className="hidden lg:block"
          />{" "}
          {/* Responsive Change -> Hide on mobile */}
          <div className="flex flex-col w-full lg:max-w-[670px] gap-5">
            {qualityFaqData.map((item, index) => (
              <div
                key={index}
                className="pb-5 border-b border-[#E9E9E9] flex flex-col gap-2"
              >
                <div
                  className="flex flex-row justify-between items-center cursor-pointer"
                  onClick={() => handleToggle(index)}
                >
                  <p className="font-inter font-bold text-[20px] leading-[32px] tracking-normal text-primary">
                    {item.question}
                  </p>
                  <Image
                    src={
                      openIndex === index
                        ? "/images/minus.svg"
                        : "/images/plus.svg"
                    }
                    alt={openIndex === index ? "Minus" : "Plus"}
                    width={24}
                    height={24}
                    className="transition-transform duration-300 flex-shrink-0"
                    style={{
                      transform:
                        openIndex === index ? "rotate(180deg)" : "rotate(0deg)",
                    }}
                  />
                </div>
                <div
                  className="overflow-hidden transition-all duration-500 ease-in-out"
                  style={{ maxHeight: openIndex === index ? "200px" : "0px" }}
                >
                  <p className="font-inter font-regular text-[14px] leading-[22px] tracking-normal text-primary pt-2">
                    {item.answer}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  );
};

export default Quality; // Renamed for clarity
