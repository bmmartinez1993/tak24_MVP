"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import Breadcrumb from "@/app/components/breadcrumb";
import CheckCircleIcon from "@/app/components/icons/CheckCircleIcon";

const partnerFaqData = [
  {
    question: "Hvilke typer jobber får jeg?",
    answer:
      "Alt fra små reparasjoner til komplette takprosjekter. Vi sender både mindre oppdrag og større prosjekter, slik at du kan fylle kapasiteten din jevnt gjennom året.",
  },
  {
    question: "Hvordan fordeles leads?",
    answer:
      "Leads fordeles basert på geografi og kapasitet. Vi sørger for at du kun mottar relevante oppdrag i ditt område, og at fordelingen skjer rettferdig mellom partnerne.",
  },
  {
    question: "Hvor mange leads kan jeg få?",
    answer:
      "Antallet varierer etter etterspørsel i ditt område og hvor mange partnere vi har der. Målet vårt er at du skal få en jevn strøm av kvalifiserte leads, med høy sannsynlighet for konvertering.",
  },
  {
    question: "Hvordan betaler jeg?",
    answer:
      "Du betaler ingenting før jobben er fakturert til kunden. Når prosjektet er gjennomført og faktura sendt, betaler du en avtalt provisjon til Tak24.",
  },
  {
    question: "Kan jeg pause eller stoppe samarbeidet?",
    answer:
      "Ja, du kan når som helst velge å pause eller avslutte samarbeidet. Vi har ingen lange bindingstider – du har full fleksibilitet.",
  },
];

const PartnerPage = (): JSX.Element => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const handleToggle = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  const breadcrumbItems = [
    { label: "Tak24", href: "/" },
    { label: "Partnere", href: "/partner" },
  ];

  return (
    <>
      {/* Breadcrumb */}
      <div className="max-w-[1250px] mx-auto px-4 sm:px-8 mt-[19px] flex flex-row gap-2">
        <Breadcrumb items={breadcrumbItems} />
      </div>

      {/* Section 1 */}
      <div className="max-w-[1440px] mx-auto text-center px-4 mt-[17px]">
        <div className="max-w-[838px] mx-auto flex flex-col gap-5 items-center">
          <h1 className="font-inter font-bold text-4xl lg:text-[52px] lg:leading-[62px] tracking-normal text-primary">
            Få flere takprosjekter med Tak24
          </h1>
          <p className="font-outfit font-regular text-[18px] leading-6 tracking-normal text-primary">
            Vi kobler deg med huseiere som allerede har fått beregnet pris på
            nytt tak. Ferdig kvalifiserte leads – rett inn i innboksen din.
          </p>
          <div className="flex flex-col sm:flex-row flex-wrap justify-center gap-x-[10px] gap-y-4 mt-4 lg:mt-[53px] items-center">
            <div className="flex items-center gap-2">
              <CheckCircleIcon className="h-[20px] w-[23px] text-primary" />
              <label className="font-outfit font-medium text-[18px] leading-[26px] tracking-normal text-start">
                Kvalitetssikrede leads
              </label>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircleIcon className="h-[20px] w-[23px] text-primary" />
              <label className="font-outfit font-medium text-[18px] leading-[26px] tracking-normal text-start">
                Maks 3 konkurrenter
              </label>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircleIcon className="h-[20px] w-[23px] text-primary" />
              <label className="font-outfit font-medium text-[18px] leading-[26px] tracking-normal text-start">
                Lokale jobber
              </label>
            </div>
          </div>
        </div>
        <div className="max-w-[1118px] mx-auto flex items-center mt-[10px] justify-center lg:justify-between flex-col lg:flex-row gap-8">
          <Image
            src="/images/partner.svg"
            alt="Partner Section"
            width={300}
            height={300}
            className="hidden lg:block"
          />
          <Link href="/partner/soknad" className="w-full max-w-md lg:w-auto">
            <button className="w-full lg:w-auto pt-[20px] px-[97px] py-4 rounded-lg bg-highlight hover:bg-hover text-white font-outfit font-medium text-[18px] leading-[26px] tracking-normal">
              Bli partner i dag →
            </button>
          </Link>
          <Image
            src="/images/hero2.svg"
            alt="Partner Illustration"
            width={273}
            height={273}
            className="hidden lg:block"
          />
        </div>
      </div>

      {/* Section 2 */}
      <div className="flex flex-col justify-center items-center mt-[57px] px-4">
        <div className="bg-[#FFDBA0] rounded-[100px] px-[35.5px] py-[2px]">
          <label className="font-aeonik font-regular leading-7 tracking-normal text-center text-[14px] text-black">
            3 enkle steg
          </label>
        </div>
        <div className="mt-[11px] flex flex-col gap-2">
          <p className="font-inter font-bold text-3xl lg:text-[40px] lg:leading-[48px] tracking-normal text-center text-primary">
            Slik fungerer det for partnere
          </p>
          <p className="max-w-[462px] mx-auto font-outfit font-regular text-[18px] leading-[26px] tracking-normal text-center text-primary">
            Få flere oppdrag – uten faste kostnader. Du betaler kun når du
            faktisk vinner et prosjekt.
          </p>
        </div>
        <div className="mt-11 max-w-[1170px] w-full flex flex-col lg:flex-row gap-6">
          <div className="px-5 py-[26px] flex flex-col justify-start border border-[#F4F4F4] bg-[#FFFFFF] rounded-[16px] gap-8 items-center flex-1">
            <div className="w-[79px] h-[74px] flex flex-row items-center justify-center rounded-[16px] bg-secondary">
              <label className="font-inter font-bold text-[52px] leading-[62px] tracking-normal text-white">
                1
              </label>
            </div>
            <div className="flex flex-col gap-[11px]">
              <h4 className="font-inter font-bold text-[24px] leading-[34px] tracking-normal text-center text-primary">
                Registrer deg som partner
              </h4>
              <p className="font-outfit font-regular text-[18px] leading-[26px] tracking-normal text-center text-primary">
                Fortell oss hvilke områder og typer oppdrag du ønsker å motta.
                Ingen binding.
              </p>
            </div>
          </div>
          <div className="px-5 py-[26px] flex flex-col justify-start border border-[#F4F4F4] bg-[#FFFFFF] rounded-[16px] gap-8 items-center flex-1">
            <div className="w-[79px] h-[74px] flex flex-row items-center justify-center rounded-[16px] bg-secondary">
              <label className="font-inter font-bold text-[52px] leading-[62px] tracking-normal text-white">
                2
              </label>
            </div>
            <div className="flex flex-col gap-[11px]">
              <h4 className="font-inter font-bold text-[24px] leading-[34px] tracking-normal text-center text-primary">
                Motta forespørsler
              </h4>
              <p className="font-outfit font-regular text-[18px] leading-[26px] tracking-normal text-center text-primary">
                Når en kunde sender inn en forespørsel som matcher, får du
                varsel på SMS og e-post.
              </p>
            </div>
          </div>
          <div className="px-5 py-[26px] flex flex-col justify-start border border-[#F4F4F4] bg-[#FFFFFF] rounded-[16px] gap-8 items-center flex-1">
            <div className="w-[79px] h-[74px] flex flex-row items-center justify-center rounded-[16px] bg-secondary">
              <label className="font-inter font-bold text-[52px] leading-[62px] tracking-normal text-white">
                3
              </label>
            </div>
            <div className="flex flex-col gap-[11px]">
              <h4 className="font-inter font-bold text-[24px] leading-[34px] tracking-normal text-center text-primary">
                Svar og sikre oppdraget
              </h4>
              <p className="font-outfit font-regular text-[18px] leading-[26px] tracking-normal text-center text-primary">
                De første partnerne som svarer får mulighet til å gi tilbud.
                Vinner du kunden – da betaler du.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Section 3 */}
      <div className="flex flex-col justify-center items-center mt-[90px] px-4">
        <div className="bg-[#FFDBA0] rounded-[100px] px-[35.5px] py-[2px]">
          <label className="font-aeonik font-regular leading-7 tracking-normal text-center text-[14px] text-black">
            Oppdrag
          </label>
        </div>
        <div className="mt-[18px] max-w-[908px] flex flex-col gap-2">
          <p className="font-inter font-bold text-3xl lg:text-[40px] lg:leading-[48px] tracking-normal text-center text-primary">
            Hvilke typer jobber får du?
          </p>
          <p className="font-outfit font-regular text-[18px] leading-[26px] tracking-normal text-center text-primary">
            Som partner i Tak24 får du tilgang til hele spekteret av takoppdrag
            – fra små reparasjoner til store prosjekter.
          </p>
        </div>
        <div className="mt-[94px] w-full max-w-[1170px] flex flex-col lg:flex-row gap-8 lg:gap-[70px]">
          <div className="flex flex-col justify-center gap-8 items-center flex-1">
            <Image src="/images/task.svg" alt="Task" width={92} height={91} />
            <div className="flex flex-col gap-[11px]">
              <p className="font-inter font-bold text-[24px] leading-[34px] tracking-normal text-center text-primary">
                Nytt tak
              </p>
              <p className="font-outfit font-regular text-[16px] leading-[24px] tracking-normal text-center text-primary">
                Komplette utskiftninger for boliger, næringsbygg og borettslag –
                store prosjekter med høy verdi.
              </p>
            </div>
          </div>
          <div className="flex flex-col justify-center gap-8 items-center flex-1">
            <Image src="/images/task.svg" alt="Task" width={92} height={91} />
            <div className="flex flex-col gap-[11px]">
              <p className="font-inter font-bold text-[24px] leading-[34px] tracking-normal text-center text-primary">
                Rehabilitering og takbytte
              </p>
              <p className="font-outfit font-regular text-[16px] leading-[24px] tracking-normal text-center text-primary">
                Oppgraderinger og omtekking av eksisterende tak – typisk større
                og mer komplekse jobber.
              </p>
            </div>
          </div>
          <div className="flex flex-col justify-center gap-8 items-center flex-1">
            <Image src="/images/task.svg" alt="Task" width={92} height={91} />
            <div className="flex flex-col gap-[11px]">
              <p className="font-inter font-bold text-[24px] leading-[34px] tracking-normal text-center text-primary">
                Reparasjoner
              </p>
              <p className="font-outfit font-regular text-[16px] leading-[24px] tracking-normal text-center text-primary">
                Små og mellomstore skader som lekkasjer, stormskader og akutte
                behov.
              </p>
            </div>
          </div>
        </div>
        <div className="mt-[64px] w-full max-w-[1170px] flex flex-col lg:flex-row gap-8 lg:gap-[70px]">
          <div className="flex flex-col justify-center gap-8 items-center flex-1">
            <Image src="/images/task.svg" alt="Task" width={92} height={91} />
            <div className="flex flex-col gap-[11px]">
              <p className="font-inter font-bold text-[24px] leading-[34px] tracking-normal text-center text-primary">
                Takfornying
              </p>
              <p className="font-outfit font-regular text-[16px] leading-[24px] tracking-normal text-center text-primary">
                Forlenger levetiden på eksisterende tak med rimeligere tiltak.
              </p>
            </div>
          </div>
          <div className="flex flex-col justify-center gap-8 items-center flex-1">
            <Image src="/images/task.svg" alt="Task" width={92} height={91} />
            <div className="flex flex-col gap-[11px]">
              <p className="font-inter font-bold text-[24px] leading-[34px] tracking-normal text-center text-primary">
                Etterisolering
              </p>
              <p className="font-outfit font-regular text-[16px] leading-[24px] tracking-normal text-center text-primary">
                Tiltak som reduserer varmetap og gir bedre energieffektivitet.
              </p>
            </div>
          </div>
          <div className="flex flex-col justify-center gap-8 items-center flex-1">
            <Image src="/images/task.svg" alt="Task" width={92} height={91} />
            <div className="flex flex-col gap-[11px]">
              <p className="font-inter font-bold text-[24px] leading-[34px] tracking-normal text-center text-primary">
                Blikkenslagerarbeid
              </p>
              <p className="font-outfit font-regular text-[16px] leading-[24px] tracking-normal text-center text-primary">
                Beslag, renner, nedløp og andre spesialtilpasninger i metall –
                ofte kombinert med takprosjekter.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Section 4 */}
      <div className="flex flex-col justify-center items-center mt-11 px-4">
        <div className="bg-[#FFDBA0] rounded-[100px] px-[56px] py-[2px]">
          <label className="font-aeonik font-regular leading-7 tracking-normal text-center text-[14px] text-black">
            Tak24
          </label>
        </div>
        <div className="mt-9 max-w-[1170px] flex flex-col gap-2">
          <h2 className="font-inter font-bold text-3xl lg:text-[40px] lg:leading-[48px] tracking-normal text-center text-primary">
            Hvorfor Tak24?
          </h2>
          <p className="font-outfit font-regular text-[18px] leading-[26px] tracking-normal text-center text-primary">
            Vi hjelper deg med å få flere lønnsomme oppdrag – uten binding eller
            unødvendig risiko.
          </p>
        </div>
        <div className="mt-11 w-full max-w-[1170px] flex flex-col lg:flex-row gap-6">
          <div className="flex flex-col justify-between flex-1 px-5 py-10 rounded-[16px] border border-[#F4F4F4] bg-white">
            <div className="flex flex-col items-center gap-8">
              <Image
                src="/images/describe.svg"
                alt="Describe"
                width={60}
                height={60}
              />
              <div className="flex flex-col gap-[11px]">
                <h4 className="font-inter font-bold text-[24px] leading-[34px] tracking-normal text-center text-primary">
                  Flere prosjekter
                </h4>
                <p className="font-outfit font-regular text-[16px] leading-[24px] tracking-normal text-center text-primary">
                  Vi leverer kvalifiserte henvendelser fra kunder som allerede
                  er i beslutningsprosess.
                </p>
              </div>
            </div>
          </div>
          <div className="flex flex-col justify-between flex-1 px-5 py-10 rounded-[16px] border border-[#F4F4F4] bg-white">
            <div className="flex flex-col items-center gap-8">
              <Image
                src="/images/matching.svg"
                alt="Matching"
                width={60}
                height={60}
              />
              <div className="flex flex-col gap-[11px]">
                <h4 className="font-inter font-bold text-[24px] leading-[34px] tracking-normal text-center text-primary">
                  Rettferdig fordeling
                </h4>
                <p className="font-outfit font-regular text-[16px] leading-[24px] tracking-normal text-center text-primary">
                  Alle partnere har like sjanser – systemet sørger for
                  transparent og rettferdig lead-fordeling.
                </p>
              </div>
            </div>
          </div>
          <div className="flex flex-col justify-between flex-1 px-5 py-10 rounded-[16px] border border-[#F4F4F4] bg-white">
            <div className="flex flex-col items-center gap-8">
              <Image
                src="/images/security.svg"
                alt="Controller"
                width={60}
                height={60}
              />
              <div className="flex flex-col gap-[11px]">
                <h4 className="font-inter font-bold text-[24px] leading-[34px] tracking-normal text-center text-primary">
                  Kvalitetssikring
                </h4>
                <p className="font-outfit font-regular text-[16px] leading-[24px] tracking-normal text-center text-primary">
                  Større prosjekter går gjennom manuell QA før de sendes ut,
                  slik at du får bedre leadkvalitet.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Section 5 */}
      <div className="flex flex-col lg:flex-row justify-between items-center mt-[121px] max-w-[1170px] mx-auto mb-[97px] px-4 gap-12">
        <div className="flex flex-col gap-8 w-full lg:max-w-[500px]">
          <div className="flex flex-col gap-3">
            <p className="font-inter font-bold text-3xl lg:text-[40px] lg:leading-[48px] tracking-normal text-primary">
              Alt du trenger å vite om Tak24
            </p>
            <p className="font-outfit font-regular text-[16px] leading-[24px] tracking-normal text-primary">
              Lær hvordan tak24.no fungerer, hvordan vi kvalitetssikrer firmaene
              vi samarbeider med, og hvordan du kommer i gang med å finne riktig
              takfirma for ditt prosjekt.
            </p>
          </div>
          <div className="flex flex-wrap gap-3 justify-center lg:justify-start">
            <Link href="https://tak24.no" target="_blank">
              <div className="px-4 py-[10px] rounded-lg border border-[#E9EBEB] bg-white shadow-[2px_2px_9px_0px_#0000000A]">
                <label className="font-outfit font-medium text-[16px] leading-[24px] tracking-normal text-primary pointer-events-none">
                  Om tak24.no
                </label>
              </div>
            </Link>
            <Link href="/kvalitetssikring">
              <div className="px-4 py-[10px] rounded-lg border border-[#E9EBEB] bg-white shadow-[2px_2px_9px_0px_#0000000A]">
                <label className="font-outfit font-medium text-[16px] leading-[24px] tracking-normal text-primary pointer-events-none">
                  Kvalitetssikring
                </label>
              </div>
            </Link>
            <Link href="/faq">
              <div className="px-4 py-[10px] rounded-lg border border-[#E9EBEB] bg-white shadow-[2px_2px_9px_0px_#0000000A]">
                <label className="font-outfit font-medium text-[16px] leading-[24px] tracking-normal text-primary pointer-events-none">
                  Ofte stilte spørsmål
                </label>
              </div>
            </Link>
            <Link href="https://tak-kalkulator.no" target="_blank">
              <div className="px-4 py-[10px] rounded-lg border border-[#E9EBEB] bg-white shadow-[2px_2px_9px_0px_#0000000A]">
                <label className="font-outfit font-medium text-[16px] leading-[24px] tracking-normal text-primary pointer-events-none">
                  Tak kalkulator
                </label>
              </div>
            </Link>
          </div>
        </div>
        <Image
          src="/images/house.png"
          alt="House"
          width={500}
          height={500}
          className="hidden lg:block"
        />
      </div>

      {/* Section 6 */}
      <div className="max-w-[1170px] mx-auto flex flex-col justify-center mt-11 mb-[131px] px-4">
        <div className="w-fit bg-[#FFDBA0] rounded-[100px] px-[46px] py-[2px] self-center lg:self-start">
          <label className="font-aeonik font-regular leading-7 tracking-normal text-center text-[14px] text-black">
            Partnere
          </label>
        </div>
        <div className="mt-4 max-w-full lg:max-w-[440px] flex flex-col gap-2 text-center lg:text-left">
          <p className="font-helvetica font-bold text-3xl lg:text-[48px] lg:leading-[58px] tracking-normal text-primary">
            Ofte stilte spørsmål & svar
          </p>
        </div>
        <p className="mt-4 font-inter font-regular text-[18px] leading-[28px] tracking-normal text-[#262626] text-center lg:text-left">
          Her finner du svar på noen av de vanligste spørsmålene om vår
          tjeneste.
        </p>
        <div className="mt-12 w-full max-w-[1170px] flex flex-col lg:flex-row justify-between items-center gap-8">
          <Image
            src="/images/faq.svg"
            alt="FAQ"
            width={391}
            height={391}
            className="hidden lg:block"
          />
          <div className="flex flex-col w-full lg:max-w-[670px] gap-5">
            {partnerFaqData.map((item, index) => (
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

export default function Partner() {
  return <PartnerPage />;
}
