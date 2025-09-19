"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import Breadcrumb from "@/app/components/breadcrumb";
import CheckCircleIcon from "@/app/components/icons/CheckCircleIcon";

const aboutFaqData = [
  {
    question: "Er Tak24 gratis å bruke?",
    answer:
      "Ja, tjenesten er helt gratis og uforpliktende for deg som kunde. Det er taktekkeren som betaler for å være en del av plattformen.",
  },
  {
    question: "Hvem får jeg tilbud fra?",
    answer:
      "Du får tilbud fra opptil tre forhåndsgodkjente taktekkere i ditt område. Alle er valgt ut basert på erfaring, kapasitet og geografisk dekning.",
  },
  {
    question: "Hvordan kvalitetssikrer dere taktekkere?",
    answer:
      "Vi sjekker referanser, fagbrev, økonomi, nødvendige godkjenninger og gyldige forsikringer. Kun seriøse aktører får være med i nettverket vårt.",
  },
  {
    question: "Hvordan sikrer dere hvitt arbeid?",
    answer:
      "Alle samarbeidende taktekkere må dokumentere at de driver lovlig virksomhet med registrert firma og nødvendige forsikringer. Dermed kan du være trygg på at jobben utføres hvitt.",
  },
  {
    question: "Hva skjer etter at jeg har sendt inn skjemaet?",
    answer:
      "Når du sender inn skjemaet, kobler vi deg opp mot opptil tre taktekkere som passer ditt prosjekt. Kort tid etter mottar du tilbud du kan sammenligne og vurdere i ro og mak.",
  },
];

const AboutPage = (): JSX.Element => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const handleToggle = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  const breadcrumbItems = [
    { label: "Tak24", href: "/" },
    { label: "Om oss", href: "/om-oss" },
  ];

  return (
    <>
      {/* Breadcrumb */}
      <div className="max-w-[1250px] mx-auto px-4 sm:px-8 mt-[19px] flex flex-row gap-2">
        <Breadcrumb items={breadcrumbItems} />
      </div>

      {/* Section 1 */}
      <div className="max-w-[1440px] mx-auto text-center px-4 mt-[60px]">
        <div className="max-w-[752px] mx-auto flex flex-col gap-2 items-center">
          <h1 className="font-inter font-bold text-4xl lg:text-[52px] lg:leading-[62px] tracking-normal text-primary">
            Din trygghet – vårt ansvar
          </h1>
          <p className="font-outfit font-regular text-[18px] leading-6 tracking-normal text-primary">
            Tak24 er en uavhengig plattform som gjør det enkelt å finne seriøse
            og kvalitetssikrede taktekkere i hele Norge. Vi kobler huseiere,
            borettslag og bedrifter med profesjonelle aktører – raskt, trygt og
            helt uforpliktende.
          </p>
        </div>
        <Link href="/tilbud">
          <button className="mt-8 rounded-lg px-5 py-4 bg-highlight hover:bg-hover font-outfit font-regular text-[16px] leading-[20px] tracking-normal text-white">
            Start her
          </button>
        </Link>
      </div>

      {/* Section 2 */}
      <div className="max-w-[1070px] mx-auto mt-[92px] px-4">
        <Image
          src="/images/about.png"
          alt="About Us"
          width={1070}
          height={447}
          className="w-full h-auto"
        />
      </div>

      {/* Section 3 */}
      <div className="flex flex-col justify-center items-center mt-[103px] px-4">
        <div className="mt-9 max-w-[1170px] flex flex-col gap-2">
          <h2 className="font-inter font-bold text-3xl lg:text-[40px] lg:leading-[48px] tracking-normal text-center text-primary">
            Hvorfor Tak24?
          </h2>
          <p className="font-outfit font-regular text-[18px] leading-[26px] tracking-normal text-center text-primary">
            Vi vet at det kan være tidkrevende og risikabelt å velge håndverker.
            Derfor har vi laget en tjeneste som filtrerer ut useriøse aktører –
            og kun slipper gjennom de som leverer på kvalitet, økonomi og
            godkjenninger.
          </p>
        </div>
        <div className="mt-11 max-w-[1170px] flex flex-col lg:flex-row gap-6">
          <div className="flex flex-col justify-between flex-1 px-5 py-10 rounded-[16px] border border-[#F4F4F4] bg-white">
            <div className="flex flex-col items-center gap-8">
              <Image
                src="/images/medal.svg"
                alt="Medal"
                width={60}
                height={60}
              />
              <div className="flex flex-col gap-[11px]">
                <h4 className="font-inter font-bold text-[24px] leading-[34px] tracking-normal text-center text-secondary">
                  Kvalitetssikrede taktekkere
                </h4>
                <p className="font-outfit font-regular text-[16px] leading-[24px] tracking-normal text-center text-secondary">
                  Vi sjekker fagbrev, økonomi, referanser og godkjenninger – kun
                  seriøse aktører får være med.
                </p>
              </div>
            </div>
          </div>
          <div className="flex flex-col justify-between flex-1 px-5 py-10 rounded-[16px] border border-[#F4F4F4] bg-white">
            <div className="flex flex-col items-center gap-8">
              <Image
                src="/images/choose.svg"
                alt="Choose the best"
                width={60}
                height={60}
              />
              <div className="flex flex-col gap-[11px]">
                <h4 className="font-inter font-bold text-[24px] leading-[34px] tracking-normal text-center text-secondary">
                  Trygg konkurranse
                </h4>
                <p className="font-outfit font-regular text-[16px] leading-[24px] tracking-normal text-center text-secondary">
                  Opptil 3 taktekkere konkurrerer om oppdraget ditt. Du får
                  bedre pris – uten å gå på kompromiss med kvalitet.
                </p>
              </div>
            </div>
          </div>
          <div className="flex flex-col justify-between flex-1 px-5 py-10 rounded-[16px] border border-[#F4F4F4] bg-white">
            <div className="flex flex-col items-center gap-8">
              <Image
                src="/images/search.svg"
                alt="Search"
                width={60}
                height={60}
              />
              <div className="flex flex-col gap-[11px]">
                <h4 className="font-inter font-bold text-[24px] leading-[34px] tracking-normal text-center text-secondary">
                  Full oversikt
                </h4>
                <p className="font-outfit font-regular text-[16px] leading-[24px] tracking-normal text-center text-secondary">
                  Du mottar konkrete tilbud og kan sammenligne pris, erfaring og
                  tilgjengelighet – helt uforpliktende.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Section 4 */}
      <div className="max-w-[1170px] mx-auto flex flex-col lg:flex-row justify-between mt-32 px-4 gap-8">
        <div className="w-full lg:max-w-[400px]">
          <h2 className="font-inter font-bold text-3xl lg:text-[40px] lg:leading-[48px] tracking-normal text-primary">
            En enklere vei til pålitelige taktekkere – over hele Norge
          </h2>
        </div>
        <div className="w-full lg:max-w-[622px]">
          <p className="font-outfit font-regular text-[18px] leading-[26px] tracking-normal text-primary">
            <span className="font-semibold">
              Tak24 ble etablert med ett mål:
            </span>{" "}
            Å gjøre det trygt og oversiktlig å finne dyktige taktekkere –
            uansett om du skal bytte tak på enebolig, renovere et borettslag
            eller etterisolere et næringsbygg. <br />
            <br />
            Mange opplever det som krevende å finne seriøse aktører i jungelen
            av håndverkere. Derfor har vi utviklet en løsning der vi gjør
            kvalitetssikringen for deg – og kobler deg med fagfolk som faktisk
            passer til jobben
          </p>
        </div>
      </div>

      {/* Section 5 */}
      <div className="flex flex-col-reverse lg:flex-row justify-between items-center mt-[166px] max-w-[1170px] mx-auto px-4 gap-12">
        <Image
          src="/images/about2.png"
          alt="House"
          width={470}
          height={496}
          className="w-full h-auto max-w-md lg:max-w-none lg:w-[470px]"
        />
        <div className="flex flex-col w-full lg:max-w-[598px] gap-8">
          <div className="flex flex-col gap-3">
            <h2 className="font-inter font-bold text-3xl lg:text-[40px] lg:leading-[48px] tracking-normal text-primary">
              Vår løsning
            </h2>
            <p className="font-outfit font-regular text-[18px] leading-[26px] tracking-normal text-primary">
              Via Tak24 blir du matchet med opptil tre forhåndsgodkjente
              taktekkere – basert på ditt prosjekt, geografisk område og type
              arbeid. Du slipper å lete, kontakte og følge opp – vi gjør det for
              deg. <br />
              <br />
              Vi bistår privatpersoner, borettslag, sameier og næringskunder med
              å finne riktig taktekker til både små og store oppdrag. Enten det
              er nytt tak, etterisolering, membran, beslag eller taksikring – vi
              har kvalifiserte partnere i store deler av Norge.
            </p>
          </div>
          <Link href="/slik-fungerer-det">
            <button className="w-fit bg-highlight hover:bg-hover rounded-lg px-5 py-4 font-outfit font-regular text-[16px] leading-[20px] tracking-normal text-white">
              Les mer
            </button>
          </Link>
        </div>
      </div>

      {/* Section 6 */}
      <div className="flex flex-col lg:flex-row justify-between items-center mt-[128px] max-w-[1170px] mx-auto px-4 gap-12">
        <div className="flex flex-col w-full lg:max-w-[598px] gap-8">
          <div className="flex flex-col gap-3">
            <h3 className="font-inter font-bold text-3xl lg:text-[32px] lg:leading-[40px] tracking-normal text-primary">
              Våre verdier
            </h3>
            <p className="font-outfit font-regular text-[18px] leading-[26px] tracking-normal text-primary">
              Hos Tak24 jobber vi for å gjøre tak enklere å forstå – og tryggere
              å gjennomføre.
            </p>
          </div>
          <div className="flex flex-col gap-3">
            <div className="flex flex-row gap-2 items-start">
              <CheckCircleIcon className="h-[20px] w-[23px] text-primary flex-shrink-0 mt-1" />
              <p className="font-outfit font-regular text-[18px] leading-[26px] tracking-normal text-primary">
                <span className="font-semibold">Kvalitet først</span>
                <br />
                Vi samarbeider kun med taktekkere vi har kontrollert for
                fagbrev, referanser og økonomi. Du får kun tilbud fra aktører
                som faktisk holder mål – hver gang.
              </p>
            </div>
            <div className="flex flex-row gap-2 items-start">
              <CheckCircleIcon className="h-[20px] w-[23px] text-primary flex-shrink-0 mt-1" />
              <p className="font-outfit font-regular text-[18px] leading-[26px] tracking-normal text-primary">
                <span className="font-semibold">Uavhengighet</span>
                <br />
                Tak24 er nøytral og uavhengig. Vi løfter frem de beste
                alternativene – men lar deg velge selv, basert på fakta og
                vurderinger.
              </p>
            </div>
            <div className="flex flex-row gap-2 items-start">
              <CheckCircleIcon className="h-[20px] w-[23px] text-primary flex-shrink-0 mt-1" />
              <p className="font-outfit font-regular text-[18px] leading-[26px] tracking-normal text-primary">
                <span className="font-semibold">Forenkling:</span>
                <br />
                Takprosjekter kan virke komplekse. Vi gjør dem enklere – med
                klare forklaringer på materialvalg, pris og prosess. Gjennom
                artikler og guider hjelper vi deg å forstå hva du kjøper, og
                hvorfor det koster det det gjør.
              </p>
            </div>
            <div className="flex flex-row gap-2 items-start">
              <CheckCircleIcon className="h-[20px] w-[23px] text-primary flex-shrink-0 mt-1" />
              <p className="font-outfit font-regular text-[18px] leading-[26px] tracking-normal text-primary">
                <span className="font-semibold">Effektivitet:</span>
                <br />
                Vi sparer deg for tid. I stedet for å lete blant tilfeldige
                firmaer, får du relevante taktekkere som er klare for jobben –
                og tilbudene rett i innboksen.
              </p>
            </div>
          </div>
        </div>
        <Image
          src="/images/about2.png"
          alt="About Us"
          width={470}
          height={496}
          className="w-full h-auto max-w-md lg:max-w-none lg:w-[470px]"
        />
      </div>

      {/* Section 7 */}
      <div className="max-w-[1170px] mx-auto flex flex-col justify-center mt-[152px] mb-[36px] px-4">
        <div className="w-fit bg-[#FFDBA0] rounded-[100px] px-[46px] py-[2px] self-center lg:self-start">
          <label className="font-aeonik font-regular leading-7 tracking-normal text-center text-[14px] text-black">
            Om oss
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
            {aboutFaqData.map((item, index) => (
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

      <div className="flex flex-row justify-center items-center mb-[42px]">
        <Link href="/faq">
          <button className="rounded-lg px-5 py-4 bg-highlight hover:bg-hover font-outfit font-regular text-[16px] leading-[20px] tracking-normal text-white">
            Se alle
          </button>
        </Link>
      </div>
    </>
  );
};

export default function AboutUs() {
  return <AboutPage />;
}
