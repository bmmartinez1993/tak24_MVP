"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import Breadcrumb from "@/app/components/breadcrumb";
import CheckCircleIcon from "@/app/components/icons/CheckCircleIcon";

const faqData = [
  {
    question: "Hva koster det å bruke Tak24?",
    answer:
      "Det er helt gratis og uforpliktende å bruke Tak24. Du betaler ingenting for å motta tilbud fra godkjente taktekkere.",
  },
  {
    question: "Hvordan velger dere hvilke taktekkere jeg får tilbud fra?",
    answer:
      "Vi matcher deg med opptil tre taktekkere basert på prosjektets type og din lokasjon. På den måten får du relevante tilbud fra fagfolk som faktisk kan ta oppdraget.",
  },
  {
    question: "Er taktekkerne kvalitetssikret?",
    answer:
      "Ja, alle taktekkere vi samarbeider med er forhåndskvalifiserte. Vi sjekker erfaring, referanser og at selskapet oppfyller krav til godkjenninger og forsikringer.",
  },
  {
    question: "Hva skjer etter at jeg har sendt inn skjemaet?",
    answer:
      "Når du sender inn skjemaet, mottar de utvalgte taktekkerne informasjon om prosjektet ditt. Kort tid etter vil du få opptil tre tilbud, som du kan sammenligne i ro og mak.",
  },
  {
    question: "Er jeg forpliktet til å takke ja til et tilbud?",
    answer:
      "Nei, du står helt fritt til å velge om du vil gå videre med et tilbud eller ikke. Det er ingen forpliktelser knyttet til å bruke Tak24.",
  },
];

const HowItWorks = (): JSX.Element => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const handleToggle = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  const breadcrumbItems = [
    { label: "Tak24", href: "/" },
    { label: "Slik fungerer det", href: "/slik-fungerer-det" },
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
            Slik fungerer Tak24
          </h1>
          <h5 className="font-inter font-bold text-[20px] leading-[28px] tracking-normal text-center text-primary">
            Enkel, trygg og gratis vei til riktig taktekker
          </h5>
          <p className="font-outfit font-regular text-[18px] leading-[26px] tracking-normal text-primary">
            Vi gjør det lett å få hjelp med taket. Du beskriver jobben – vi
            kobler deg med opptil tre kvalitetssikrede taktekkere som
            konkurrerer om å gi deg det beste tilbudet.
          </p>
        </div>
      </div>

      {/* Section 2 */}
      <div className="max-w-[1070px] mx-auto mt-[92px] px-4">
        <Image
          src="/images/how-it-works.png"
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
            Tre steg til et nytt tak
          </h2>
          <p className="font-outfit font-regular text-[18px] leading-[26px] tracking-normal text-center text-primary">
            Beskriv jobben – få tilbud – velg selv
          </p>
        </div>
        <div className="mt-[42px] flex flex-col gap-8 lg:gap-20 w-full timeline-container">
          {/* Timeline Item 1 */}
          <div className="flex flex-col-reverse lg:flex-row items-center justify-between gap-8">
            <div className="flex flex-row items-start gap-[40px]">
              <div className="bg-[#F0F1EB] pr-[7px] timeline-number">
                <h3 className="font-inter font-bold text-[32px] leading-[40px] tracking-normal text-primary">
                  01
                </h3>
              </div>
              <div className="flex flex-col gap-8 w-full lg:max-w-[480px]">
                <div className="flex flex-col gap-3">
                  <h3 className="font-inter font-bold text-[32px] leading-[40px] tracking-normal text-primary">
                    Beskriv takjobben du trenger hjelp til
                  </h3>
                  <p className="font-outfit font-regular text-[18px] leading-[26px] tracking-normal text-primary">
                    Fyll ut et enkelt skjema med informasjon om taket ditt – det
                    tar under 1 minutt.
                  </p>
                </div>
                <div className="flex flex-col gap-3">
                  <div className="flex flex-row gap-2 items-start">
                    <CheckCircleIcon className="mt-1 h-[20px] w-[23px] text-primary flex-shrink-0" />
                    <p className="font-outfit font-regular max-w-[411px] text-[16px] leading-[24px] tracking-normal text-primary">
                      <span className="font-semibold">
                        Forklar behovet ditt:
                      </span>{" "}
                      nytt tak, lekkasje, renovering eller annet
                    </p>
                  </div>
                  <div className="flex flex-row gap-2 items-start">
                    <CheckCircleIcon className="mt-1 h-[20px] w-[23px] text-primary flex-shrink-0" />
                    <p className="font-outfit font-regular text-[16px] leading-[24px] tracking-normal text-primary">
                      <span className="font-semibold">
                        Brukervennlig skjema:
                      </span>{" "}
                      ingen teknisk kunnskap nødvendig
                    </p>
                  </div>
                  <div className="flex flex-row gap-2 items-start">
                    <CheckCircleIcon className="mt-1 h-[20px] w-[23px] text-primary flex-shrink-0" />
                    <p className="font-outfit font-regular text-[16px] leading-[24px] tracking-normal text-primary">
                      <span className="font-semibold">
                        Gratis og uforpliktende:
                      </span>{" "}
                      ingen kostnad eller binding
                    </p>
                  </div>
                </div>
                <Link href="/tilbud">
                  <button className="w-fit rounded-lg border border-[#F4F4F4] px-5 py-4 bg-white hover:bg-gray-300">
                    Få 3 tilbud
                  </button>
                </Link>
              </div>
            </div>
            <Image
              src="/images/how1.svg"
              alt="How it works 1"
              width={400}
              height={400}
              className="w-full h-auto max-w-xs lg:max-w-none lg:w-[400px]"
            />
          </div>
          {/* Timeline Item 2 */}
          <div className="flex flex-col-reverse lg:flex-row items-center justify-between gap-8">
            <div className="flex flex-row items-start gap-[40px]">
              <div className="bg-[#F0F1EB] pr-[7px] timeline-number">
                <h3 className="font-inter font-bold text-[32px] leading-[40px] tracking-normal text-primary">
                  02
                </h3>
              </div>
              <div className="flex flex-col gap-8 w-full lg:max-w-[480px]">
                <div className="flex flex-col gap-3">
                  <h3 className="font-inter font-bold text-[32px] leading-[40px] tracking-normal text-primary">
                    Bli kontaktet av opptil 3 godkjente taktekkere
                  </h3>
                  <p className="font-outfit font-regular text-[18px] leading-[26px] tracking-normal text-primary">
                    Vi matcher deg med taktekkere som har riktig erfaring og
                    kapasitet i ditt område. De kontakter deg direkte for
                    befaring.
                  </p>
                </div>
                <div className="flex flex-col gap-3">
                  <div className="flex flex-row gap-2 items-start">
                    <CheckCircleIcon className="mt-1 h-[20px] w-[23px] text-primary flex-shrink-0" />
                    <p className="font-outfit font-regular max-w-[411px] text-[16px] leading-[24px] tracking-normal text-primary">
                      <span className="font-semibold">
                        Kun forhåndsgodkjente taktekkere:
                      </span>{" "}
                      vi sjekker erfaring, referanser og godkjenninger
                    </p>
                  </div>
                  <div className="flex flex-row gap-2 items-start">
                    <CheckCircleIcon className="mt-1 h-[20px] w-[23px] text-primary flex-shrink-0" />
                    <p className="font-outfit font-regular text-[16px] leading-[24px] tracking-normal text-primary">
                      <span className="font-semibold">
                        Direkte kontakt for befaring:
                      </span>{" "}
                      rask oppfølging og personlig kommunikasjon
                    </p>
                  </div>
                  <div className="flex flex-row gap-2 items-start">
                    <CheckCircleIcon className="mt-1 h-[20px] w-[23px] text-primary flex-shrink-0" />
                    <p className="font-outfit font-regular text-[16px] leading-[24px] tracking-normal text-primary">
                      <span className="font-semibold">
                        Du slipper å lete selv:
                      </span>{" "}
                      vi gjør jobben for deg
                    </p>
                  </div>
                </div>
                <Link href="/tilbud">
                  <button className="w-fit rounded-lg border border-[#F4F4F4] px-5 py-4 bg-white hover:bg-gray-300">
                    Få 3 tilbud
                  </button>
                </Link>
              </div>
            </div>
            <Image
              src="/images/how2.svg"
              alt="How it works 2"
              width={400}
              height={400}
              className="w-full h-auto max-w-xs lg:max-w-none lg:w-[400px]"
            />
          </div>
          {/* Timeline Item 3 */}
          <div className="flex flex-col-reverse lg:flex-row items-center justify-between gap-8">
            <div className="flex flex-row items-start gap-[40px]">
              <div className="bg-[#F0F1EB] pr-[7px] timeline-number">
                <h3 className="font-inter font-bold text-[32px] leading-[40px] tracking-normal text-primary">
                  03
                </h3>
              </div>
              <div className="flex flex-col gap-8 w-full lg:max-w-[480px]">
                <div className="flex flex-col gap-3">
                  <h3 className="font-inter font-bold text-[32px] leading-[40px] tracking-normal text-primary">
                    Sammenlign tilbud – og velg det som passer best
                  </h3>
                  <p className="font-outfit font-regular text-[18px] leading-[26px] tracking-normal text-primary">
                    Taktekkere konkurrerer om å vinne deg som kunde. Du
                    sammenligner pris, erfaring og tilgjengelighet – og velger
                    når du er klar.
                  </p>
                </div>
                <div className="flex flex-col gap-3">
                  <div className="flex flex-row gap-2 items-start">
                    <CheckCircleIcon className="mt-1 h-[20px] w-[23px] text-primary flex-shrink-0" />
                    <p className="font-outfit font-regular max-w-[411px] text-[16px] leading-[24px] tracking-normal text-primary">
                      <span className="font-semibold">
                        Sammenlign pris og kvalitet:
                      </span>{" "}
                      få full oversikt før du bestemmer deg
                    </p>
                  </div>
                  <div className="flex flex-row gap-2 items-start">
                    <CheckCircleIcon className="mt-1 h-[20px] w-[23px] text-primary flex-shrink-0" />
                    <p className="font-outfit font-regular text-[16px] leading-[24px] tracking-normal text-primary">
                      <span className="font-semibold">
                        Velg det beste tilbudet:
                      </span>{" "}
                      Velg den du liker best – eller takke nei til alle
                    </p>
                  </div>
                  <div className="flex flex-row gap-2 items-start">
                    <CheckCircleIcon className="mt-1 h-[20px] w-[23px] text-primary flex-shrink-0" />
                    <p className="font-outfit font-regular text-[16px] leading-[24px] tracking-normal text-primary">
                      <span className="font-semibold">Trygt og enkelt:</span> du
                      beholder full kontroll hele veien
                    </p>
                  </div>
                </div>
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
              className="w-full h-auto max-w-xs lg:max-w-none lg:w-[400px]"
            />
          </div>
        </div>
      </div>

      {/* Section 4 */}
      <div className="max-w-[1170px] mx-auto flex flex-col justify-center mt-[148px] mb-[93px] px-4">
        <div className="w-fit bg-[#FFDBA0] rounded-[100px] px-[46px] py-[2px] self-center lg:self-start">
          <label className="font-aeonik font-regular leading-7 tracking-normal text-center text-[14px] text-black">
            Slik fungerer det
          </label>
        </div>
        <div className="mt-4 max-w-full lg:max-w-[440px] flex flex-col gap-2 text-center lg:text-left">
          <p className="font-helvetica font-bold text-3xl lg:text-[48px] lg:leading-[58px] tracking-normal text-primary">
            Ofte stilte spørsmål & svar
          </p>
        </div>
        <p className="mt-4 font-inter font-regular text-[18px] leading-[28px] tracking-normal text-[#262626] text-center lg:text-left">
          Her finner du svar på de vanligste spørsmålene knyttet til vår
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
            {faqData.map((item, index) => (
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

export default HowItWorks;
