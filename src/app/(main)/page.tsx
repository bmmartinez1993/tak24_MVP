"use client";

import React, { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import StarRating from "@/app/components/starrating";
import CheckCircleIcon from "@/app/components/icons/CheckCircleIcon";

// --- Data and Reusable Card Component ---
const reviews = [
  {
    quote:
      "“Tak24 gjorde det utrolig enkelt å finne riktig taktekker. Jeg fikk tre tilbud på én dag og valgte et firma med god pris og mange gode referanser.”",
    name: "Karianne S.",
    location: "Oslo",
  },
  {
    quote:
      "“Effektivt og trygt. Jeg fikk kontakt med tre seriøse aktører og kunne enkelt sammenligne. Jobben ble utført som avtalt.”",
    name: "Jørgen M.",
    location: "Trondheim",
  },
  {
    quote:
      "“Veldig fornøyd med prosessen! Tydelig kommunikasjon, god oppfølging og gjort til avtalt pris.”",
    name: "Anita R.",
    location: "Bergen",
  },
  {
    quote:
      "“Fantastisk tjeneste! Prosessen var rask, og taktekkerne vi ble koblet med var profesjonelle og ga konkurransedyktige priser. Anbefales på det sterkeste.”",
    name: "Lars H.",
    location: "Stavanger",
  },
  {
    quote:
      "“Jeg sparte mye tid på å slippe å lete etter fagfolk selv. Fikk tre solide tilbud og er veldig fornøyd med jobben som ble gjort. Enkelt og genialt!”",
    name: "Silje T.",
    location: "Kristiansand",
  },
  {
    quote:
      "“Rask respons og utmerket oppfølging fra både Tak24 og taktekkeren vi valgte. Hele prosessen fra A til Å var helt sømløs. Tommel opp!”",
    name: "Heidi N.",
    location: "Tromsø",
  },
];

// Data for the review cards
const ReviewCard = ({
  quote,
  name,
  location,
}: {
  quote: string;
  name: string;
  location: string;
}) => (
  // This is where the responsive widths are now defined
  <div className="flex flex-col justify-between flex-shrink-0 w-4/5 md:w-[calc(50%-15px)] lg:w-[calc(33.333%-20px)] snap-center p-6 rounded-[16px] border border-[#E9E9E9] bg-white shadow-[8px_8px_30px_0px_#0000000A] min-h-[270px]">
    <div className="flex flex-col gap-3">
      <Image src="/images/rating2.svg" alt="Rating" width={149} height={28} />
      <p className="font-aeonik font-bold text-[18px] leading-[28px] tracking-normal text-primary">
        {quote}
      </p>
    </div>
    <div className="flex flex-col">
      <p className="font-aeonik font-bold text-[18px] leading-[28px] tracking-normal text-primary">
        {name}
      </p>
      <p className="font-aeonik font-regular text-[14px] leading-[24px] tracking-normal text-primary">
        {location}
      </p>
    </div>
  </div>
);

const LandingPage = (): JSX.Element => {
  // --- Simplified Carousel Logic ---
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  const scroll = (direction: "left" | "right") => {
    if (scrollContainerRef.current) {
      const container = scrollContainerRef.current;
      const firstCard = container.children[0] as HTMLElement;
      if (firstCard) {
        const cardWidth = firstCard.offsetWidth;
        const gap = 30; // Matches gap-[30px]
        const scrollAmount = cardWidth + gap;

        container.scrollBy({
          left: direction === "left" ? -scrollAmount : scrollAmount,
          behavior: "smooth",
        });
      }
    }
  };

  return (
    <>
      {/* Section 1 */}
      <div className="max-w-[1440px] mx-auto text-center px-4 mt-[29px]">
        <h1 className="font-inter font-bold text-3xl md:text-[52px] md:leading-[62px] tracking-normal text-primary">
          Spar tid og penger &ndash; <br />
          få 3 tilbud fra sertifiserte taktekkere
        </h1>

        <p className="mt-4 font-outfit font-regular text-[18px] leading-6 tracking-normal text-primary block">
          Trygt, enkelt og kostnadsfritt &ndash; vi matcher deg med godkjente
          fagfolk i løpet av 24 timer.
        </p>

        {/* Changed lg: to xl: */}
        <div className="flex items-center gap-8 xl:gap-[50px] mt-[71px] justify-center flex-col xl:flex-row">
          <Image
            src="/images/hero1.svg"
            alt="Hero Section"
            width={300}
            height={300}
            className="hidden xl:block" // Changed lg: to xl:
          />
          <div className="flex flex-col items-center">
            <div className="flex flex-col sm:flex-row gap-4 sm:gap-[5px] items-start sm:items-center">
              <div className="flex items-center gap-2">
                <CheckCircleIcon className="h-[20px] w-[23px] text-primary flex-shrink-0" />
                <label className="font-outfit font-medium text-[18px] leading-[26px] tracking-normal text-start">
                  Kvalitetssikret
                </label>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircleIcon className="h-[20px] w-[23px] text-primary flex-shrink-0" />
                <label className="font-outfit font-medium text-[18px] leading-[26px] tracking-normal text-start">
                  100% uforpliktende
                </label>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircleIcon className="h-[20px] w-[23px] text-primary flex-shrink-0" />
                <label className="font-outfit font-medium text-[18px] leading-[26px] tracking-normal text-start">
                  Lokale fagfolk
                </label>
              </div>
            </div>

            {/* Changed lg: to xl: */}
            <Link href="/tilbud" className="w-full xl:w-auto">
              <button className="w-full xl:w-auto mt-[23px] px-6 py-4 rounded-lg bg-highlight hover:bg-hover text-white font-outfit font-medium text-[18px] leading-[26px] tracking-normal">
                Det tar under 1 minutt &ndash; helt gratis →
              </button>
            </Link>

            <div className="mt-[43px] flex flex-col sm:flex-row gap-2 items-center justify-center">
              <StarRating />
              <label className="font-inter font-regular text-[16px] leading-[26px] text-[#262626]">
                Anbefalt av huseiere over hele Norge
              </label>
            </div>
            <p className="mt-[23px] font-inter font-bold text-[16px] leading-[26px] text-[#262626]">
              Over 2500 fornøyde kunder har allerede brukt Tak24
            </p>
          </div>
          <Image
            src="/images/hero2.svg"
            alt="Hero Illustration"
            width={298}
            height={298}
            className="hidden xl:block" // Changed lg: to xl:
          />
        </div>
      </div>

      {/* Section 2 */}
      <div className="flex flex-col justify-center items-center mt-[64px] px-4">
        <div className="bg-[#FFDBA0] rounded-[100px] px-[35.5px] py-[2px]">
          <label className="font-aeonik font-regular leading-7 tracking-normal text-center text-[14px] text-black">
            3 enkle steg
          </label>
        </div>
        <div className="mt-5 max-w-[462px] flex flex-col gap-2">
          <p className="font-inter font-bold text-[40px] leading-[48px] tracking-normal text-center text-primary">
            Slik fungerer det
          </p>
          <p className="font-outfit font-regular text-[18px] leading-[26px] tracking-normal text-center text-primary">
            Enklere kan det ikke bli. Fyll ut, motta tilbud og velg &ndash; helt
            gratis.
          </p>
        </div>
        <div className="mt-11 w-full max-w-[1170px] flex flex-col lg:flex-row gap-6">
          <div className="px-5 py-[25px] flex flex-col justify-start gap-[26px] border border-[#F4F4F4] bg-[#FFFFFF] rounded-[16px] items-center flex-1">
            <div className="w-[79px] h-[74px] flex flex-row items-center justify-center rounded-[16px] bg-secondary">
              <label className="font-inter font-bold text-[52px] leading-[62px] tracking-normal text-white">
                1
              </label>
            </div>
            <div className="flex flex-col gap-[11px]">
              <h4 className="font-inter font-bold text-[24px] leading-[34px] tracking-normal text-center text-primary">
                Beskriv takjobben
              </h4>
              <p className="font-outfit font-regular text-[18px] leading-[26px] tracking-normal text-center text-primary">
                Fortell oss om taket ditt &ndash; type arbeid, størrelse og
                tidshorisont. Det tar under ett minutt.
              </p>
            </div>
          </div>
          <div className="px-5 py-[25px] flex flex-col justify-start gap-[26px] border border-[#F4F4F4] bg-[#FFFFFF] rounded-[16px] items-center flex-1">
            <div className="w-[79px] h-[74px] flex flex-row items-center justify-center rounded-[16px] bg-secondary">
              <label className="font-inter font-bold text-[52px] leading-[62px] tracking-normal text-white">
                2
              </label>
            </div>
            <div className="flex flex-col gap-[11px]">
              <h4 className="font-inter font-bold text-[24px] leading-[34px] tracking-normal text-center text-primary">
                Motta tilbud
              </h4>
              <p className="font-outfit font-regular text-[18px] leading-[26px] tracking-normal text-center text-primary">
                Vi kobler deg med opptil tre forsikrede og godkjente taktekkere
                i ditt område.
              </p>
            </div>
          </div>
          <div className="px-5 py-[25px] flex flex-col justify-start gap-[26px] border border-[#F4F4F4] bg-[#FFFFFF] rounded-[16px] items-center flex-1">
            <div className="w-[79px] h-[74px] flex flex-row items-center justify-center rounded-[16px] bg-secondary">
              <label className="font-inter font-bold text-[52px] leading-[62px] tracking-normal text-white">
                3
              </label>
            </div>
            <div className="flex flex-col gap-[11px]">
              <h4 className="font-inter font-bold text-[24px] leading-[34px] tracking-normal text-center text-primary">
                Sammenlign og velg
              </h4>
              <p className="font-outfit font-regular text-[18px] leading-[26px] tracking-normal text-center text-primary">
                Vurder pris, referanser og ledig kapasitet &ndash; og velg den
                taktekkeren som passer best for deg.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Section 3 */}
      <div className="flex flex-col justify-center items-center mt-[134px] px-4">
        <div className="bg-[#FFDBA0] rounded-[100px] px-[35.5px] py-[2px]">
          <label className="font-aeonik font-regular leading-7 tracking-normal text-center text-[14px] text-black">
            Kvalitetssikring
          </label>
        </div>
        <div className="mt-4 max-w-[908px] flex flex-col gap-2">
          <p className="font-inter font-bold text-[40px] leading-[48px] tracking-normal text-center text-primary">
            Forhåndsgodkjente fagfolk
          </p>
          <p className="font-outfit font-regular text-[18px] leading-[26px] tracking-normal text-center text-primary">
            Vi kvalitetssikrer alle samarbeidspartnere gjennom løpende kontroll
            av økonomi, fagbrev, referanser og godkjenninger. Du skal være trygg
            på at jobben blir gjort riktig &ndash; til avtalt tid og pris.
          </p>
        </div>
        <div className="mt-[76px] w-full max-w-[1170px] flex flex-col lg:flex-row gap-[70px]">
          <div className="flex flex-col justify-center gap-8 items-center flex-1">
            <Image src="/images/code.svg" alt="Code" width={92} height={92} />
            <div className="flex flex-col gap-[11px]">
              <p className="font-inter font-bold text-[24px] leading-[34px] tracking-normal text-center text-primary">
                Gode referanser
              </p>
              <p className="font-outfit font-regular text-[16px] leading-[24px] tracking-normal text-center text-primary">
                Vi sjekker at taktekkeren har levert godt arbeid og fornøyde
                kunder &ndash; ikke bare én gang, men gang på gang.
              </p>
            </div>
          </div>
          <div className="flex flex-col justify-center gap-8 items-center flex-1">
            <Image src="/images/chart.svg" alt="Chart" width={92} height={92} />
            <div className="flex flex-col gap-[11px]">
              <p className="font-inter font-bold text-[24px] leading-[34px] tracking-normal text-center text-primary">
                Solid økonomi
              </p>
              <p className="font-outfit font-regular text-[16px] leading-[24px] tracking-normal text-center text-primary">
                Vi samarbeider kun med selskaper som har ryddig økonomi og
                stabil drift &ndash; slik at du unngår useriøse aktører.
              </p>
            </div>
          </div>
          <div className="flex flex-col justify-center gap-8 items-center flex-1">
            <Image
              src="/images/certificate.svg"
              alt="Certificate"
              width={92}
              height={92}
            />
            <div className="flex flex-col gap-[11px]">
              <p className="font-inter font-bold text-[24px] leading-[34px] tracking-normal text-center text-primary">
                Riktige godkjenninger
              </p>
              <p className="font-outfit font-regular text-[16px] leading-[24px] tracking-normal text-center text-primary">
                Alle våre partnere har nødvendige godkjenninger og forsikringer.
                Du slipper bekymringer, vi har gjort jobben for deg.
              </p>
            </div>
          </div>
        </div>
        <Link href="/kvalitetssikring">
          <button className="mt-[77px] rounded-lg px-5 py-[6px] bg-highlight hover:bg-hover font-outfit font-medium text-[16px] leading-[20px] tracking-normal text-white">
            Les mer
          </button>
        </Link>
      </div>

      {/* Section 4 - Anmeldelser (Corrected) */}
      <div className="flex flex-col justify-center items-center mt-[54px] w-full">
        <div className="bg-[#FFDBA0] rounded-[100px] px-[35.5px] py-[2px]">
          <label className="font-aeonik font-regular leading-7 tracking-normal text-center text-[14px] text-black">
            Anmeldelser
          </label>
        </div>
        <div className="mt-7 w-full max-w-[1170px] flex flex-col gap-4 px-4">
          <h2 className="font-inter font-bold text-[40px] leading-[48px] tracking-normal text-center text-primary">
            Vi gjør takprosjekt enklere
          </h2>
          <p className="font-outfit font-regular text-[16px] leading-[24px] tracking-normal text-center text-primary">
            Mange betaler for mye, velger feil leverandør – eller ender opp med
            dårlig arbeid. Våre kunder gjør det riktig fra start.
          </p>
        </div>

        {/* This is the container for the carousel */}
        <div className="relative mt-[48px] w-full max-w-[1170px] mx-auto">
          {/* Left Arrow Button with responsive positioning */}
          <button
            onClick={() => scroll("left")}
            className="absolute top-1/2 -translate-y-1/2 z-10 hidden lg:flex items-center justify-center w-14 h-14 rounded-full transition-all left-2 xl:left-[-60px]"
            aria-label="Scroll left"
          >
            <Image
              src="/images/arrow-left.svg"
              alt="Arrow Left"
              width={56}
              height={56}
            />
          </button>

          <div
            ref={scrollContainerRef}
            className="overflow-x-auto snap-x snap-mandatory flex flex-row gap-[30px] no-scrollbar px-4 lg:px-0"
          >
            {reviews.map((review) => (
              <ReviewCard key={review.name} {...review} />
            ))}
          </div>

          {/* Right Arrow Button with responsive positioning */}
          <button
            onClick={() => scroll("right")}
            className="absolute top-1/2 -translate-y-1/2 z-10 hidden lg:flex items-center justify-center w-14 h-14 rounded-full transition-all right-2 xl:right-[-60px]"
            aria-label="Scroll right"
          >
            <Image
              src="/images/arrow-right.svg"
              alt="Arrow Right"
              width={56}
              height={56}
            />
          </button>
        </div>
      </div>

      {/* Section 5 */}
      <div className="flex flex-col lg:flex-row justify-between items-center mt-[100px] md:mt-[214px] max-w-[1170px] mx-auto mb-[97px] px-4 gap-8">
        <div className="flex flex-col gap-8 w-full lg:max-w-[500px] text-center lg:text-left">
          <div className="flex flex-col gap-3">
            <p className="font-inter font-bold text-[40px] leading-[48px] tracking-normal text-primary">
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
            <Link href="/slik-fungerer-det">
              <div className="px-4 py-[10px] rounded-lg border border-[#E9EBEB] bg-white shadow-[2px_2px_9px_0px_#0000000A]">
                <label className="font-outfit font-medium text-[16px] leading-[24px] tracking-normal text-primary pointer-events-none">
                  Slik fungerer det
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
            <Link href="/partner">
              <div className="px-4 py-[10px] rounded-lg border border-[#E9EBEB] bg-white shadow-[2px_2px_9px_0px_#0000000A]">
                <label className="font-outfit font-medium text-[16px] leading-[24px] tracking-normal text-primary pointer-events-none">
                  Samarbeid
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

      {/* CSS utility to hide scrollbars */}
      <style jsx global>{`
        .no-scrollbar::-webkit-scrollbar {
          display: none;
        }
        .no-scrollbar {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
      `}</style>
    </>
  );
};

// Assuming the original component was named Home
export default function Home() {
  return <LandingPage />;
}
