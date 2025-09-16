import React from "react";
import Image from "next/image";
import Link from "next/link";

const LandingPage = (): JSX.Element => {
  return (
    <div className="min-h-screen bg-[#F5F6F7]">
      {/* Header */}
      <header className="bg-white border-b border-['#ECECEC']">
        <div className="max-w-[1210px] mx-auto px-5 py-[18px]">
          <div className="flex items-center justify-between">
            <Image
              src="/images/logo.svg"
              alt="Logo Icon"
              width={90}
              height={40}
            />

            <nav className="hidden md:flex items-center gap-5 pr-[54px]">
              <Link
                href="#"
                className="font-outfit font-regular text-[#212427] text-base leading-6 tracking-normal"
              >
                Kvalitetssikring
              </Link>
              <Link
                href="#"
                className="font-outfit font-regular text-[#212427] text-base leading-6 tracking-normal"
              >
                Slik fungerer det
              </Link>
              <Link
                href="/partner"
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
      </header>

      {/* Section 1 */}
      <div className="max-w-[1440px] mx-auto text-center px-4 mt-[29px]">
        <h1 className="font-inter font-bold text-[52px] leading-[62px] tracking-normal text-[#212427] block">
          Spar tid og penger &ndash; <br />
          få 3 tilbud fra sertifiserte taktekkere
        </h1>

        <p className="mt-4 font-outfit font-regular text-[18px] leading-6 tracking-normal text-[#212427] block">
          Trygt, enkelt og kostnadsfritt &ndash; vi matcher deg med godkjente
          fagfolk i løpet av 24 timer.
        </p>
        <div className="flex items-start gap-[50px] mt-[71px] justify-center">
          <Image
            src="/images/hero1.svg"
            alt="Hero Section"
            width={300}
            height={300}
          />
          <div>
            <div className="flex flex-row gap-[5px]">
              <Image
                src="/images/circle-fill.svg"
                alt="Circle"
                width={20}
                height={23}
              />
              <label className="font-outfit font-medium text-[18px] leading-[26px] tracking-normal min-w-[130px] text-start">
                Kvalitetssikret
              </label>
              <Image
                src="/images/circle-fill.svg"
                alt="Circle"
                width={20}
                height={23}
              />
              <label className="font-outfit font-medium text-[18px] leading-[26px] tracking-normal min-w-[160px] text-start">
                100% uforpliktende
              </label>
              <Image
                src="/images/circle-fill.svg"
                alt="Circle"
                width={20}
                height={23}
              />
              <label className="font-outfit font-medium text-[18px] leading-[26px] tracking-normal min-w-[120px] text-start">
                Lokale fagfolk
              </label>
            </div>
            <button className="mt-[23px] px-6 py-4 rounded-lg bg-[#12B981] text-white font-outfit font-medium text-[18px] leading-[26px] tracking-normal mt-[53px]">
              Det tar under 1 minutt &ndash; helt gratis →
            </button>
            <div className="mt-[43px] flex flex-row gap-2 items-center justify-center">
              <Image
                src="/images/rating.svg"
                alt="Rating"
                width={96}
                height={20}
              />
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
            width={300}
            height={300}
            className="pt-6"
          />
        </div>
      </div>

      {/* Section 2 */}
      <div className="flex flex-col justify-center items-center mt-[64px]">
        <div className="bg-[#FFDBA0] rounded-[100px] px-[35.5px] py-[2px]">
          <label className="font-aeonik font-regular leading-7 tracking-normal text-center text-[14px] text-black">
            3 enkle steg
          </label>
        </div>
        <div className="mt-5 max-w-[462px] flex flex-col gap-2">
          <p className="font-inter font-bold text-[40px] leading-[48px] tracking-normal text-center text-[#212427]">
            Slik fungerer det
          </p>
          <p className="font-outfit font-regular text-[18px] leading-[26px] tracking-normal text-center text-[#212427]">
            Enklere kan det ikke bli. Fyll ut, motta tilbud og velg &ndash; helt
            gratis.
          </p>
        </div>
        <div className="mt-11 max-w-[1170px] flex flex-row gap-6">
          <div className="px-5 py-[25px] flex flex-col justify-center gap-[26px] border border-[#F4F4F4] bg-[#FFFFFF] rounded-[16px] gap-[26px] items-center flex-1">
            <Image
              src="/images/number1.svg"
              alt="Card Number1"
              width={79}
              height={74}
            />
            <div className="flex flex-col gap-[11px]">
              <h4 className="font-inter font-bold text-[24px] leading-[34px] tracking-normal text-center text-[#212427]">
                Beskriv takjobben
              </h4>
              <p className="font-outfit font-regular text-[18px] leading-[26px] tracking-normal text-center text-[#212427]">
                Fortell oss om taket ditt &ndash; type arbeid, størrelse og
                tidshorisont. Det tar under ett minutt.
              </p>
            </div>
          </div>
          <div className="px-5 py-[25px] flex flex-col justify-center gap-[26px] border border-[#F4F4F4] bg-[#FFFFFF] rounded-[16px] gap-[26px] items-center flex-1">
            <Image
              src="/images/number2.svg"
              alt="Card Number2"
              width={79}
              height={74}
            />
            <div className="flex flex-col gap-[11px]">
              <h4 className="font-inter font-bold text-[24px] leading-[34px] tracking-normal text-center text-[#212427]">
                Motta tilbud
              </h4>
              <p className="font-outfit font-regular text-[18px] leading-[26px] tracking-normal text-center text-[#212427]">
                Vi kobler deg med opptil tre forsikrede og godkjente taktekkere
                i ditt område.
              </p>
            </div>
          </div>
          <div className="px-5 py-[25px] flex flex-col justify-center gap-[26px] border border-[#F4F4F4] bg-[#FFFFFF] rounded-[16px] gap-[26px] items-center flex-1">
            <Image
              src="/images/number3.svg"
              alt="Card Number3"
              width={79}
              height={74}
            />
            <div className="flex flex-col gap-[11px]">
              <h4 className="font-inter font-bold text-[24px] leading-[34px] tracking-normal text-center text-[#212427]">
                Sammenlign og velg
              </h4>
              <p className="font-outfit font-regular text-[18px] leading-[26px] tracking-normal text-center text-[#212427]">
                Vurder pris, referanser og ledig kapasitet &ndash; og velg den
                taktekkeren som passer best for deg.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Section 3 */}
      <div className="flex flex-col justify-center items-center mt-[134px]">
        <div className="bg-[#FFDBA0] rounded-[100px] px-[35.5px] py-[2px]">
          <label className="font-aeonik font-regular leading-7 tracking-normal text-center text-[14px] text-black">
            Kvalitetssikring
          </label>
        </div>
        <div className="mt-4 max-w-[908px] flex flex-col gap-2">
          <p className="font-inter font-bold text-[40px] leading-[48px] tracking-normal text-center text-[#212427]">
            Forhåndsgodkjente fagfolk
          </p>
          <p className="font-outfit font-regular text-[18px] leading-[26px] tracking-normal text-center text-[#212427]">
            Vi kvalitetssikrer alle samarbeidspartnere gjennom løpende kontroll
            av økonomi, fagbrev, referanser og godkjenninger. Du skal være trygg
            på at jobben blir gjort riktig &ndash; til avtalt tid og pris.
          </p>
        </div>
        <div className="mt-[76px] max-w-[1170px] flex flex-row gap-[70px]">
          <div className="flex flex-col justify-center gap-[26px] gap-8 items-center flex-1">
            <Image src="/images/code.svg" alt="Code" width={92} height={92} />
            <div className="flex flex-col gap-[11px]">
              <p className="font-inter font-bold text-[24px] leading-[34px] tracking-normal text-center text-[#212427]">
                Gode referanser
              </p>
              <p className="font-outfit font-regular text-[16px] leading-[24px] tracking-normal text-center text-[#212427]">
                Vi sjekker at taktekkeren har levert godt arbeid og fornøyde
                kunder &ndash; ikke bare én gang, men gang på gang.
              </p>
            </div>
          </div>
          <div className="flex flex-col justify-center gap-[26px] gap-8 items-center flex-1">
            <Image src="/images/chart.svg" alt="Chart" width={92} height={92} />
            <div className="flex flex-col gap-[11px]">
              <p className="font-inter font-bold text-[24px] leading-[34px] tracking-normal text-center text-[#212427]">
                Solid økonomi
              </p>
              <p className="font-outfit font-regular text-[16px] leading-[24px] tracking-normal text-center text-[#212427]">
                Vi samarbeider kun med selskaper som har ryddig økonomi og
                stabil drift &ndash; slik at du unngår useriøse aktører.
              </p>
            </div>
          </div>
          <div className="flex flex-col justify-center gap-[26px] gap-8 items-center flex-1">
            <Image
              src="/images/certificate.svg"
              alt="Certificate"
              width={92}
              height={92}
            />
            <div className="flex flex-col gap-[11px]">
              <p className="font-inter font-bold text-[24px] leading-[34px] tracking-normal text-center text-[#212427]">
                Riktige godkjenninger
              </p>
              <p className="font-outfit font-regular text-[16px] leading-[24px] tracking-normal text-center text-[#212427]">
                Alle våre partnere har nødvendige godkjenninger og forsikringer.
                Du slipper bekymringer, vi har gjort jobben for deg.
              </p>
            </div>
          </div>
        </div>
        <button className="mt-[77px] rounded-lg px-5 py-[6px] bg-[#212427] font-outfit font-medium text-[16px] leading-[20px] tracking-normal text-white">
          Les mer
        </button>
      </div>

      {/* Section 4 */}
      <div className="flex flex-col justify-center items-center mt-[54px]">
        <div className="bg-[#FFDBA0] rounded-[100px] px-[35.5px] py-[2px]">
          <label className="font-aeonik font-regular leading-7 tracking-normal text-center text-[14px] text-black">
            Anmeldelser
          </label>
        </div>
        <div className="mt-7 max-w-[1170px] flex flex-col gap-4">
          <h2 className="font-inter font-bold text-[40px] leading-[48px] tracking-normal text-center text-[#212427]">
            Vi gjør takprosjekt enklere
          </h2>
          <p className="font-outfit font-regular text-[16px] leading-[24px] tracking-normal text-center text-[#212427]">
            Mange betaler for mye, velger feil leverandør &ndash; eller ender
            opp med dårlig arbeid. Våre kunder gjør det riktig fra start.
          </p>
        </div>
        <div className="relative mt-[48px] max-w-[1170px] flex flex-row gap-[30px] h-[270px]">
          <Image
            src="/images/arrow-left.svg"
            alt="Arrow Left"
            width={56}
            height={56}
            className="absolute left-[-47px] top-[50%]"
          />
          <div className="flex flex-col justify-between flex-1 px-5 py-6 rounded-[16px] border border-[#E9E9E9] bg-white shadow-[8px_8px_30px_0px_#0000000A]">
            <div className="flex flex-col gap-3">
              <Image
                src="/images/rating2.svg"
                alt="Rating"
                width={149}
                height={28}
              />
              <p className="font-aeonik font-bold text-[18px] leading-[28px] tracking-normal text-[#212427]">
                “Tak24 gjorde det utrolig enkelt å finne riktig taktekker. Jeg
                fikk tre tilbud på én dag og valgte et firma med god pris og
                mange gode referanser.”
              </p>
            </div>
            <div className="flex flex-col">
              <p className="font-aeonik font-bold text-[18px] leading-[28px] tracking-normal text-[#212427]">
                Karianne S.
              </p>
              <p className="font-aeonik font-regular text-[14px] leading-[24px] tracking-normal text-[#212427]">
                Oslo
              </p>
            </div>
          </div>
          <div className="flex flex-col justify-between flex-1 px-5 py-6 rounded-[16px] border border-[#E9E9E9] bg-white shadow-[8px_8px_30px_0px_#0000000A]">
            <div className="flex flex-col gap-3">
              <Image
                src="/images/rating2.svg"
                alt="Rating"
                width={149}
                height={28}
              />
              <p className="font-aeonik font-bold text-[18px] leading-[28px] tracking-normal text-[#212427]">
                “Effektivt og trygt. Jeg fikk kontakt med tre seriøse aktører og
                kunne enkelt sammenligne. Jobben ble utført som avtalt.”
              </p>
            </div>
            <div className="flex flex-col">
              <p className="font-aeonik font-bold text-[18px] leading-[28px] tracking-normal text-[#212427]">
                Jørgen M.
              </p>
              <p className="font-aeonik font-regular text-[14px] leading-[24px] tracking-normal text-[#212427]">
                Trondheim
              </p>
            </div>
          </div>
          <div className="flex flex-col justify-between flex-1 px-5 py-6 rounded-[16px] border border-[#E9E9E9] bg-white shadow-[8px_8px_30px_0px_#0000000A]">
            <div className="flex flex-col gap-3">
              <Image
                src="/images/rating2.svg"
                alt="Rating"
                width={149}
                height={28}
              />
              <p className="font-aeonik font-bold text-[18px] leading-[28px] tracking-normal text-[#212427]">
                “Veldig fornøyd med prosessen! Tydelig kommunikasjon, god
                oppfølging og gjort til avtalt pris.”
              </p>
            </div>
            <div className="flex flex-col">
              <p className="font-aeonik font-bold text-[18px] leading-[28px] tracking-normal text-[#212427]">
                Anita R.
              </p>
              <p className="font-aeonik font-regular text-[14px] leading-[24px] tracking-normal text-[#212427]">
                Bergen
              </p>
            </div>
          </div>
          <Image
            src="/images/arrow-right.svg"
            alt="Arrow Right"
            width={56}
            height={56}
            className="absolute right-[-47px] top-[50%]"
          />
        </div>
      </div>

      {/* Section 5 */}
      <div className="flex flex-row justify-between items-center mt-[214px] max-w-[1170px] mx-auto mb-[97px]">
        <div className="flex flex-col gap-8 max-w-[500px]">
          <div className="flex flex-col gap-3">
            <p className="font-inter font-bold text-[40px] leading-[48px] tracking-normal text-[#212427]">
              Alt du trenger å vite om Tak24
            </p>
            <p className="font-outfit font-regular text-[16px] leading-[24px] tracking-normal text-[#212427]">
              Lær hvordan tak24.no fungerer, hvordan vi kvalitetssikrer firmaene
              vi samarbeider med, og hvordan du kommer i gang med å finne riktig
              takfirma for ditt prosjekt.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <div className="px-4 py-[10px] rounded-lg border border-[#E9EBEB] bg-white shadow-[2px_2px_9px_0px_#0000000A]">
              <label className="font-outfit font-medium text-[16px] leading-[24px] tracking-normal text-[#212427]">
                Om tak24.no
              </label>
            </div>
            <div className="px-4 py-[10px] rounded-lg border border-[#E9EBEB] bg-white shadow-[2px_2px_9px_0px_#0000000A]">
              <label className="font-outfit font-medium text-[16px] leading-[24px] tracking-normal text-[#212427]">
                Slik fungerer det
              </label>
            </div>
            <div className="px-4 py-[10px] rounded-lg border border-[#E9EBEB] bg-white shadow-[2px_2px_9px_0px_#0000000A]">
              <label className="font-outfit font-medium text-[16px] leading-[24px] tracking-normal text-[#212427]">
                Kvalitetssikring
              </label>
            </div>
            <div className="px-4 py-[10px] rounded-lg border border-[#E9EBEB] bg-white shadow-[2px_2px_9px_0px_#0000000A]">
              <label className="font-outfit font-medium text-[16px] leading-[24px] tracking-normal text-[#212427]">
                Ofte stilte spørsmål
              </label>
            </div>
            <div className="px-4 py-[10px] rounded-lg border border-[#E9EBEB] bg-white shadow-[2px_2px_9px_0px_#0000000A]">
              <label className="font-outfit font-medium text-[16px] leading-[24px] tracking-normal text-[#212427]">
                Samarbeid
              </label>
            </div>
            <div className="px-4 py-[10px] rounded-lg border border-[#E9EBEB] bg-white shadow-[2px_2px_9px_0px_#0000000A]">
              <label className="font-outfit font-medium text-[16px] leading-[24px] tracking-normal text-[#212427]">
                Tak kalkulator
              </label>
            </div>
          </div>
        </div>
        <Image src="/images/house.png" alt="House" width={500} height={500} />
      </div>

      {/* Footer */}
      <footer className="pt-20 pb-5 bg-[#212427] border border-[#F4F4F4]">
        <div className="max-w-[1170px] mx-auto flex flex-row">
          <div className="flex-1">
            <div className="max-w-[328px] flex flex-col gap-10">
              <div className="flex flex-col gap-6">
                <p className="font-playfair font-black text-[38.54px] leading-normal tracking-[4%] text-white">
                  Tak24
                </p>
                <p className="font-outfit font-regular text-[16px] leading-[24px] tracking-normal text-white">
                  Tak24 er en gratis tjeneste for deg som skal bytte,
                  rehabilitere eller legge nytt tak. Vi matcher deg med
                  kvalitetssikrede taktekkere &ndash; helt uforpliktende. Du får
                  rask oversikt over pris, prosess og valgmuligheter.
                </p>
              </div>
              <div className="flex flex-row gap-6">
                <Image
                  src="/images/facebook.svg"
                  alt="Facebook"
                  width={24}
                  height={24}
                />
                <Image
                  src="/images/instagram.svg"
                  alt="Instagram"
                  width={24}
                  height={24}
                />
                <Image
                  src="/images/linkedin.svg"
                  alt="LinkedIn"
                  width={24}
                  height={24}
                />
              </div>
            </div>
          </div>
          <div className="flex-1 pl-[15px]">
            <div className="flex flex-row justify-between w-full">
              <div className="flex flex-col gap-6 max-w-[115px]">
                <p className="font-inter font-bold text-[20px] leading-[26px] tracking-normal text-white">
                  TAK24
                </p>
                <p className="font-outfit font-regular text-[16px] leading-[24px] tracking-normal text-white">
                  Om oss
                </p>
                <p className="font-outfit font-regular text-[16px] leading-[24px] tracking-normal text-white">
                  Eksperter
                </p>
                <p className="font-outfit font-regular text-[16px] leading-[24px] tracking-normal text-white">
                  Kvalitetssikring
                </p>
                <p className="font-outfit font-regular text-[16px] leading-[24px] tracking-normal text-white">
                  Samarbeid
                </p>
              </div>
              <div className="flex flex-col gap-6 max-w-[115px]">
                <p className="font-inter font-bold text-[20px] leading-[26px] tracking-normal text-white">
                  FINN HJELP
                </p>
                <p className="font-outfit font-regular text-[16px] leading-[24px] tracking-normal text-white">
                  Slik fungerer det
                </p>
                <p className="font-outfit font-regular text-[16px] leading-[24px] tracking-normal text-white">
                  Ofte stilte spørsmål
                </p>
                <p className="font-outfit font-regular text-[16px] leading-[24px] tracking-normal text-white">
                  Kontakt oss
                </p>
                <p className="font-outfit font-regular text-[16px] leading-[24px] tracking-normal text-white">
                  Få 3 tilbud
                </p>
              </div>
              <div className="flex flex-col gap-6 max-w-[115px]">
                <p className="font-inter font-bold text-[20px] leading-[26px] tracking-normal text-white">
                  INNHOLD
                </p>
                <p className="font-outfit font-regular text-[16px] leading-[24px] tracking-normal text-white">
                  Områder
                </p>
                <p className="font-outfit font-regular text-[16px] leading-[24px] tracking-normal text-white">
                  Prosjektguider
                </p>
                <p className="font-outfit font-regular text-[16px] leading-[24px] tracking-normal text-white">
                  Prisguider
                </p>
                <p className="font-outfit font-regular text-[16px] leading-[24px] tracking-normal text-white">
                  Alle Artikler
                </p>
              </div>
            </div>
          </div>
        </div>
        <div className="max-w-[1170px] mx-auto mt-[56px] border-t border-white/10 pt-6">
          <div className="flex flex-row items-center justify-between">
            <p className="font-outfit text-base text-white">
              © 2025 TAK24.NO | Alle rettigheter
            </p>

            <div className="flex items-center gap-x-4 text-base font-outfit text-white">
              <a href="#" className="hover:underline">
                Personvernerklæring
              </a>
              <div className="h-4 w-px bg-white/30"></div>{" "}
              {/* This is the vertical line separator */}
              <a href="#" className="hover:underline">
                Vilkår og betingelser
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default function Home() {
  return <LandingPage />;
}
