import React from "react";
import Image from "next/image";
import Link from "next/link";

const PartnerPage = (): JSX.Element => {
  return (
    <div className="min-h-screen bg-[#F5F6F7]">
      {/* Header */}
      <header className="bg-white border-b border-['#ECECEC']">
        <div className="max-w-[1250px] mx-auto px-10 py-[18px]">
          <div className="flex items-center justify-between">
            <Image
              src="/images/logo.svg"
              alt="Logo Icon"
              width={90}
              height={40}
            />

            <nav className="hidden md:flex items-center gap-5">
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
                Prisguider
              </Link>
              <Link
                href="#"
                className="font-outfit font-regular text-[#212427] text-base leading-6 tracking-normal"
              >
                Prosjektguider
              </Link>
              <Link
                href="#"
                className="font-outfit font-regular text-[#212427] text-base leading-6 tracking-normal"
              >
                Byer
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

      {/* Breadcucumber */}
      <div className="max-w-[1250px] mx-auto px-8 mt-[19px] flex flex-row gap-2">
        <div className="flex flex-row gap-1">
          <Image
            src="/images/home_nav.svg"
            alt="Home Navigator"
            width={24}
            height={24}
          />
          <label className="font-outfit font-regular text-[16px] leading-[24px] tracking-normal text-[#212427]">
            Tak24
          </label>
        </div>
        <Image
          src="/images/right_nav.svg"
          alt="Right Navigator"
          width={24}
          height={24}
        />
        <label className="font-outfit font-regular text-[16px] leading-[24px] tracking-normal text-[#212427]">
          Partnere
        </label>
      </div>

      {/* Section 1 */}
      <div className="max-w-[1440px] mx-auto text-center px-4 mt-[17px]">
        <div className="max-w-[838px] mx-auto flex flex-col gap-5 items-center">
          <h1 className="font-inter font-bold text-[52px] leading-[62px] tracking-normal text-[#212427]">
            Få flere takprosjekter med Tak24
          </h1>
          <p className="font-outfit font-regular text-[18px] leading-6 tracking-normal text-[#212427]">
            Vi kobler deg med huseiere som allerede har fått beregnet pris på
            nytt tak. Ferdig kvalifiserte leads &ndash; rett inn i innboksen
            din.
          </p>
          <div className="flex flex-row gap-[10px] mt-[53px]">
            <Image
              src="/images/circle-fill.svg"
              alt="Circle"
              width={20}
              height={23}
            />
            <label className="font-outfit font-medium text-[18px] leading-[26px] tracking-normal min-w-[185px] text-start">
              Kvalitetssikrede leads
            </label>
            <Image
              src="/images/circle-fill.svg"
              alt="Circle"
              width={20}
              height={23}
            />
            <label className="font-outfit font-medium text-[18px] leading-[26px] tracking-normal min-w-[178px] text-start">
              Maks 3 konkurrenter
            </label>
            <Image
              src="/images/circle-fill.svg"
              alt="Circle"
              width={20}
              height={23}
            />
            <label className="font-outfit font-medium text-[18px] leading-[26px] tracking-normal min-w-[150px] text-start">
              Lokale jobber
            </label>
          </div>
        </div>
        <div className="max-w-[1118px] mx-auto flex items-center gap-[50px] mt-[10px] justify-between">
          <Image
            src="/images/partner.svg"
            alt="Partner Section"
            width={300}
            height={300}
          />
          <button className="pt-[20px] px-[97px] py-4 rounded-lg bg-[#12B981] text-white font-outfit font-medium text-[18px] leading-[26px] tracking-normal">
            Bli partner i dag →
          </button>

          <Image
            src="/images/hero2.svg"
            alt="Partner Illustration"
            width={273}
            height={273}
          />
        </div>
      </div>

      {/* Section 2 */}
      <div className="flex flex-col justify-center items-center mt-[57px]">
        <div className="bg-[#FFDBA0] rounded-[100px] px-[35.5px] py-[2px]">
          <label className="font-aeonik font-regular leading-7 tracking-normal text-center text-[14px] text-black">
            3 enkle steg
          </label>
        </div>
        <div className="mt-[11px] flex flex-col gap-2">
          <p className="font-inter font-bold text-[40px] leading-[48px] tracking-normal text-center text-[#212427]">
            Slik fungerer det for partnere
          </p>
          <p className="max-w-[462px] mx-auto font-outfit font-regular text-[18px] leading-[26px] tracking-normal text-center text-[#212427]">
            Få flere oppdrag &ndash; uten faste kostnader. Du betaler kun når du
            faktisk vinner et prosjekt.
          </p>
        </div>
        <div className="mt-11 max-w-[1170px] flex flex-row gap-6">
          <div className="px-5 py-[26px] flex flex-col justify-center border border-[#F4F4F4] bg-[#FFFFFF] rounded-[16px] gap-8 items-center flex-1">
            <Image
              src="/images/number1.svg"
              alt="Card Number1"
              width={79}
              height={74}
            />
            <div className="flex flex-col gap-[11px]">
              <h4 className="font-inter font-bold text-[24px] leading-[34px] tracking-normal text-center text-[#212427]">
                Registrer deg som partner
              </h4>
              <p className="font-outfit font-regular text-[18px] leading-[26px] tracking-normal text-center text-[#212427]">
                Fortell oss hvilke områder og typer oppdrag du ønsker å motta.
                Ingen binding.
              </p>
            </div>
          </div>
          <div className="px-5 py-[26px] flex flex-col justify-center border border-[#F4F4F4] bg-[#FFFFFF] rounded-[16px] gap-8 items-center flex-1">
            <Image
              src="/images/number2.svg"
              alt="Card Number2"
              width={79}
              height={74}
            />
            <div className="flex flex-col gap-[11px]">
              <h4 className="font-inter font-bold text-[24px] leading-[34px] tracking-normal text-center text-[#212427]">
                Motta forespørsler
              </h4>
              <p className="font-outfit font-regular text-[18px] leading-[26px] tracking-normal text-center text-[#212427]">
                Når en kunde sender inn en forespørsel som matcher, får du
                varsel på SMS og e-post.
              </p>
            </div>
          </div>
          <div className="px-5 py-[26px] flex flex-col justify-center border border-[#F4F4F4] bg-[#FFFFFF] rounded-[16px] gap-8 items-center flex-1">
            <Image
              src="/images/number3.svg"
              alt="Card Number3"
              width={79}
              height={74}
            />
            <div className="flex flex-col gap-[11px]">
              <h4 className="font-inter font-bold text-[24px] leading-[34px] tracking-normal text-center text-[#212427]">
                Svar og sikre oppdraget
              </h4>
              <p className="font-outfit font-regular text-[18px] leading-[26px] tracking-normal text-center text-[#212427]">
                De første partnerne som svarer får mulighet til å gi tilbud.
                Vinner du kunden – da betaler du.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Section 3 */}
      <div className="flex flex-col justify-center items-center mt-[90px]">
        <div className="bg-[#FFDBA0] rounded-[100px] px-[35.5px] py-[2px]">
          <label className="font-aeonik font-regular leading-7 tracking-normal text-center text-[14px] text-black">
            Oppdrag
          </label>
        </div>
        <div className="mt-[18px] max-w-[908px] flex flex-col gap-2">
          <p className="font-inter font-bold text-[40px] leading-[48px] tracking-normal text-center text-[#212427]">
            Hvilke typer jobber får du?
          </p>
          <p className="font-outfit font-regular text-[18px] leading-[26px] tracking-normal text-center text-[#212427]">
            Som partner i Tak24 får du tilgang til hele spekteret av takoppdrag
            &ndash; fra små reparasjoner til store prosjekter.
          </p>
        </div>
        <div className="mt-[94px] max-w-[1170px] flex flex-row gap-[70px]">
          <div className="flex flex-col justify-center gap-8 items-center flex-1">
            <Image src="/images/task.svg" alt="Task" width={92} height={91} />
            <div className="flex flex-col gap-[11px]">
              <p className="font-inter font-bold text-[24px] leading-[34px] tracking-normal text-center text-[#212427]">
                Nytt tak
              </p>
              <p className="font-outfit font-regular text-[16px] leading-[24px] tracking-normal text-center text-[#212427]">
                Komplette utskiftninger for boliger, næringsbygg og borettslag
                &ndash; store prosjekter med høy verdi.
              </p>
            </div>
          </div>
          <div className="flex flex-col justify-center gap-8 items-center flex-1">
            <Image src="/images/task.svg" alt="Task" width={92} height={91} />
            <div className="flex flex-col gap-[11px]">
              <p className="font-inter font-bold text-[24px] leading-[34px] tracking-normal text-center text-[#212427]">
                Rehabilitering og takbytte
              </p>
              <p className="font-outfit font-regular text-[16px] leading-[24px] tracking-normal text-center text-[#212427]">
                Oppgraderinger og omtekking av eksisterende tak &ndash; typisk
                større og mer komplekse jobber.
              </p>
            </div>
          </div>
          <div className="flex flex-col justify-center gap-8 items-center flex-1">
            <Image src="/images/task.svg" alt="Task" width={92} height={91} />
            <div className="flex flex-col gap-[11px]">
              <p className="font-inter font-bold text-[24px] leading-[34px] tracking-normal text-center text-[#212427]">
                Reparasjoner
              </p>
              <p className="font-outfit font-regular text-[16px] leading-[24px] tracking-normal text-center text-[#212427]">
                Små og mellomstore skader som lekkasjer, stormskader og akutte
                behov.
              </p>
            </div>
          </div>
        </div>
        <div className="mt-[64px] max-w-[1170px] flex flex-row gap-[70px]">
          <div className="flex flex-col justify-center gap-8 items-center flex-1">
            <Image src="/images/task.svg" alt="Task" width={92} height={91} />
            <div className="flex flex-col gap-[11px]">
              <p className="font-inter font-bold text-[24px] leading-[34px] tracking-normal text-center text-[#212427]">
                Takfornying
              </p>
              <p className="font-outfit font-regular text-[16px] leading-[24px] tracking-normal text-center text-[#212427]">
                Forlenger levetiden på eksisterende tak med rimeligere tiltak.
              </p>
            </div>
          </div>
          <div className="flex flex-col justify-center gap-8 items-center flex-1">
            <Image src="/images/task.svg" alt="Task" width={92} height={91} />
            <div className="flex flex-col gap-[11px]">
              <p className="font-inter font-bold text-[24px] leading-[34px] tracking-normal text-center text-[#212427]">
                Etterisolering
              </p>
              <p className="font-outfit font-regular text-[16px] leading-[24px] tracking-normal text-center text-[#212427]">
                Tiltak som reduserer varmetap og gir bedre energieffektivitet.
              </p>
            </div>
          </div>
          <div className="flex flex-col justify-center gap-8 items-center flex-1">
            <Image src="/images/task.svg" alt="Task" width={92} height={91} />
            <div className="flex flex-col gap-[11px]">
              <p className="font-inter font-bold text-[24px] leading-[34px] tracking-normal text-center text-[#212427]">
                Blikkenslagerarbeid
              </p>
              <p className="font-outfit font-regular text-[16px] leading-[24px] tracking-normal text-center text-[#212427]">
                Beslag, renner, nedløp og andre spesialtilpasninger i metall
                &ndash; ofte kombinert med takprosjekter.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Section 4 */}
      <div className="flex flex-col justify-center items-center mt-11">
        <div className="bg-[#FFDBA0] rounded-[100px] px-[56px] py-[2px]">
          <label className="font-aeonik font-regular leading-7 tracking-normal text-center text-[14px] text-black">
            Tak24
          </label>
        </div>
        <div className="mt-9 max-w-[1170px] flex flex-col gap-2">
          <h2 className="font-inter font-bold text-[40px] leading-[48px] tracking-normal text-center text-[#212427]">
            Hvorfor Tak24?
          </h2>
          <p className="font-outfit font-regular text-[18px] leading-[26px] tracking-normal text-center text-[#212427]">
            Vi hjelper deg med å få flere lønnsomme oppdrag &ndash; uten binding
            eller unødvendig risiko.
          </p>
        </div>
        <div className="mt-11 max-w-[1170px] flex flex-row gap-6">
          <div className="flex flex-col justify-between flex-1 px-5 py-10 rounded-[16px] border border-[#F4F4F4] bg-white">
            <div className="flex flex-col items-center gap-8">
              <Image
                src="/images/check_shape.svg"
                alt="Check"
                width={60}
                height={60}
              />
              <div className="flex flex-col gap-[11px]">
                <h4 className="font-inter font-bold text-[24px] leading-[34px] tracking-normal text-center text-[#212427]">
                  Flere prosjekter
                </h4>
                <p className="font-outfit font-regular text-[16px] leading-[24px] tracking-normal text-center text-[#212427]">
                  Vi leverer kvalifiserte henvendelser fra kunder som allerede
                  er i beslutningsprosess.
                </p>
              </div>
            </div>
          </div>
          <div className="flex flex-col justify-between flex-1 px-5 py-10 rounded-[16px] border border-[#F4F4F4] bg-white">
            <div className="flex flex-col items-center gap-8">
              <Image
                src="/images/home_plus.svg"
                alt="Home Plus"
                width={60}
                height={60}
              />
              <div className="flex flex-col gap-[11px]">
                <h4 className="font-inter font-bold text-[24px] leading-[34px] tracking-normal text-center text-[#212427]">
                  Rettferdig fordeling
                </h4>
                <p className="font-outfit font-regular text-[16px] leading-[24px] tracking-normal text-center text-[#212427]">
                  Alle partnere har like sjanser &ndash; systemet sørger for
                  transparent og rettferdig lead-fordeling.
                </p>
              </div>
            </div>
          </div>
          <div className="flex flex-col justify-between flex-1 px-5 py-10 rounded-[16px] border border-[#F4F4F4] bg-white">
            <div className="flex flex-col items-center gap-8">
              <Image
                src="/images/controller.svg"
                alt="Controller"
                width={60}
                height={60}
              />
              <div className="flex flex-col gap-[11px]">
                <h4 className="font-inter font-bold text-[24px] leading-[34px] tracking-normal text-center text-[#212427]">
                  Kvalitetssikring
                </h4>
                <p className="font-outfit font-regular text-[16px] leading-[24px] tracking-normal text-center text-[#212427]">
                  Større prosjekter går gjennom manuell QA før de sendes ut,
                  slik at du får bedre leadkvalitet.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Section 5 */}
      <div className="flex flex-row justify-between items-center mt-[121px] max-w-[1170px] mx-auto mb-[97px]">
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
                Tak kalkulator
              </label>
            </div>
          </div>
        </div>
        <Image src="/images/house.png" alt="House" width={500} height={500} />
      </div>

      {/* Section 6 */}
      <div className="max-w-[1170px] mx-auto flex flex-col justify-center mt-11 mb-[131px]">
        <div className="w-fit bg-[#FFDBA0] rounded-[100px] px-[46px] py-[2px]">
          <label className="font-aeonik font-regular leading-7 tracking-normal text-center text-[14px] text-black">
            Partnere
          </label>
        </div>
        <div className="mt-4 max-w-[440px] flex flex-col gap-2">
          <p className="font-helvetica font-bold text-[48px] leading-[58px] tracking-normal text-[#212427]">
            Ofte stilte spørsmål & svar
          </p>
        </div>
        <p className="mt-4 font-inter font-regular text-[18px] leading-[28px] tracking-normal text-[#262626]">
          Her finner du svar på noen av de vanligste spørsmålene om vår
          tjeneste.
        </p>
        <div className="mt-12 max-w-[1170px] flex flex-row justify-between items-center">
          <Image src="/images/faq.svg" alt="FAQ" width={391} height={391} />
          <div className="flex flex-col max-w-[670px] w-full gap-5">
            <div className="pb-5 border-b border-[#E9E9E9] flex flex-col gap-2">
              <div className="flex flex-row justify-between items-center">
                <p className="font-inter font-bold text-[20px] leading-[32px] tracking-normal text-[#212427]">
                  Hvilke typer jobber får jeg?
                </p>
                <Image
                  src="/images/minus.svg"
                  alt="Minus"
                  width={24}
                  height={24}
                />
              </div>
              <p>Alt fra små reparasjoner til komplette takprosjekter.</p>
            </div>
            <div className="max-w-[670px] w-full pb-5 border-b border-[#E9E9E9] flex flex-col gap-2">
              <div className="flex flex-row justify-between items-center">
                <p className="font-inter font-bold text-[20px] leading-[32px] tracking-normal text-[#212427]">
                  Hvordan fordeles leads?
                </p>
                <Image
                  src="/images/plus.svg"
                  alt="Plus"
                  width={24}
                  height={24}
                />
              </div>
            </div>
            <div className="max-w-[670px] w-full pb-5 border-b border-[#E9E9E9] flex flex-col gap-2">
              <div className="flex flex-row justify-between items-center">
                <p className="font-inter font-bold text-[20px] leading-[32px] tracking-normal text-[#212427]">
                  Hvor mange leads kan jeg få?
                </p>
                <Image
                  src="/images/plus.svg"
                  alt="Plus"
                  width={24}
                  height={24}
                />
              </div>
            </div> 
            <div className="max-w-[670px] w-full pb-5 border-b border-[#E9E9E9] flex flex-col gap-2">
              <div className="flex flex-row justify-between items-center">
                <p className="font-inter font-bold text-[20px] leading-[32px] tracking-normal text-[#212427]">
                  Hvordan betaler jeg?
                </p>
                <Image
                  src="/images/plus.svg"
                  alt="Plus"
                  width={24}
                  height={24}
                />
              </div>
            </div>
            <div className="max-w-[670px] w-full pb-5 border-b border-[#E9E9E9] flex flex-col gap-2">
              <div className="flex flex-row justify-between items-center">
                <p className="font-inter font-bold text-[20px] leading-[32px] tracking-normal text-[#212427]">
                  Kan jeg pause eller stoppe samarbeidet?
                </p>
                <Image
                  src="/images/plus.svg"
                  alt="Plus"
                  width={24}
                  height={24}
                />
              </div>
            </div>                                   
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="pt-[121px] pb-5 bg-[#212427] border border-[#F4F4F4]">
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
                <p className="font-outfit font-regular text-[16px] leading-[24px] tracking-normal text-white">
                  Anmeldelser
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

export default function Partner() {
  return <PartnerPage />;
}
