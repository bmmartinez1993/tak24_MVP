import React from "react";
import Image from "next/image";
import Link from "next/link";

const AboutPage = (): JSX.Element => {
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

            <nav className="hidden md:flex items-center gap-[18px]">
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
                href="#"
                className="font-outfit font-regular text-[#212427] text-base leading-6 tracking-normal"
              >
                Kvalitetssikring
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
          Om oss
        </label>
      </div>

      {/* Section 1 */}
      <div className="max-w-[1440px] mx-auto text-center px-4 mt-[60px]">
        <div className="max-w-[752px] mx-auto flex flex-col gap-2 items-center">
          <h1 className="font-inter font-bold text-[52px] leading-[62px] tracking-normal text-[#212427]">
            Din trygghet &ndash; vårt ansvar
          </h1>
          <p className="font-outfit font-regular text-[18px] leading-6 tracking-normal text-[#212427]">
            Tak24 er en uavhengig plattform som gjør det enkelt å finne seriøse
            og kvalitetssikrede taktekkere i hele Norge. Vi kobler huseiere,
            borettslag og bedrifter med profesjonelle aktører &ndash; raskt,
            trygt og helt uforpliktende.
          </p>
        </div>
        <button className="mt-8 rounded-lg px-5 py-4 bg-[#212427] font-outfit font-regular text-[16px] leading-[20px] tracking-normal text-white">
          Start her
        </button>
      </div>

      {/* Section 2 */}
      <Image
        src="/images/about.png"
        alt="About Us"
        width={1070}
        height={447}
        className="mx-auto mt-[92px]"
      />

      {/* Section 3 */}
      <div className="flex flex-col justify-center items-center mt-[103px]">
        <div className="mt-9 max-w-[1170px] flex flex-col gap-2">
          <h2 className="font-inter font-bold text-[40px] leading-[48px] tracking-normal text-center text-[#212427]">
            Hvorfor Tak24?
          </h2>
          <p className="font-outfit font-regular text-[18px] leading-[26px] tracking-normal text-center text-[#212427]">
            Vi vet at det kan være tidkrevende og risikabelt å velge håndverker.
            Derfor har vi laget en tjeneste som filtrerer ut useriøse aktører
            &ndash; og kun slipper gjennom de som leverer på kvalitet, økonomi
            og godkjenninger.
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
                  Kvalitetssikrede taktekkere
                </h4>
                <p className="font-outfit font-regular text-[16px] leading-[24px] tracking-normal text-center text-[#212427]">
                  Vi sjekker fagbrev, økonomi, referanser og godkjenninger
                  &ndash; kun seriøse aktører får være med.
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
                  Trygg konkurranse
                </h4>
                <p className="font-outfit font-regular text-[16px] leading-[24px] tracking-normal text-center text-[#212427]">
                  Opptil 3 taktekkere konkurrerer om oppdraget ditt. Du får
                  bedre pris &ndash; uten å gå på kompromiss med kvalitet.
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
                  Full oversikt
                </h4>
                <p className="font-outfit font-regular text-[16px] leading-[24px] tracking-normal text-center text-[#212427]">
                  Du mottar konkrete tilbud og kan sammenligne pris, erfaring og
                  tilgjengelighet &ndash; helt uforpliktende.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Section 4 */}
      <div className="max-w-[1170px] mx-auto flex flex-row justify-between mt-32">
        <div className="max-w-[400px]">
          <h2 className="font-inter font-bold text-[40px] leading-[48px] tracking-normal text-[#212427]">
            En enklere vei til pålitelige taktekkere &ndash; over hele Norge
          </h2>
        </div>
        <div className="max-w-[622px]">
          <p className="font-outfit font-regular text-[18px] leading-[26px] tracking-normal text-[#212427]">
            <span className="font-semibold">
              Tak24 ble etablert med ett mål:
            </span>{" "}
            Å gjøre det trygt og oversiktlig å finne dyktige taktekkere &ndash;
            uansett om du skal bytte tak på enebolig, renovere et borettslag
            eller etterisolere et næringsbygg. <br />
            <br />
            Mange opplever det som krevende å finne seriøse aktører i jungelen
            av håndverkere. Derfor har vi utviklet en løsning der vi gjør
            kvalitetssikringen for deg &ndash; og kobler deg med fagfolk som
            faktisk passer til jobben
          </p>
        </div>
      </div>

      {/* Section 5 */}
      <div className="flex flex-row justify-between items-center mt-[166px] max-w-[1170px] mx-auto">
        <Image src="/images/about2.png" alt="House" width={470} height={496} />
        <div className="flex flex-col max-w-[598px] gap-8">
          <div className="flex flex-col gap-3">
            <h2 className="font-inter font-bold text-[40px] leading-[48px] tracking-normal text-[#212427]">
              Vår løsning
            </h2>
            <p className="font-outfit font-regular text-[18px] leading-[26px] tracking-normal text-[#212427]">
              Via Tak24 blir du matchet med opptil tre forhåndsgodkjente
              taktekkere &ndash; basert på ditt prosjekt, geografisk område og
              type arbeid. Du slipper å lete, kontakte og følge opp &ndash; vi
              gjør det for deg. <br />
              <br />
              Vi bistår privatpersoner, borettslag, sameier og næringskunder med
              å finne riktig taktekker til både små og store oppdrag. Enten det
              er nytt tak, etterisolering, membran, beslag eller taksikring
              &ndash; vi har kvalifiserte partnere i store deler av Norge.
            </p>
          </div>
          <button className="w-fit bg-[#212427] rounded-lg px-5 py-4 font-outfit font-regular text-[16px] leading-[20px] tracking-normal text-white">
            Les mer
          </button>
        </div>
      </div>

      {/* Section 6 */}
      <div className="flex flex-row justify-between items-center mt-[128px] max-w-[1170px] mx-auto">
        <div className="flex flex-col max-w-[598px] gap-8">
          <div className="flex flex-col gap-3">
            <h3 className="font-inter font-bold text-[32px] leading-[40px] tracking-normal text-[#212427]">
              Våre verdier
            </h3>
            <p className="font-outfit font-regular text-[18px] leading-[26px] tracking-normal text-[#212427]">
              Hos Tak24 jobber vi for å gjøre tak enklere å forstå &ndash; og
              tryggere å gjennomføre.
            </p>
          </div>
          <div className="flex flex-col gap-3">
            <div className="flex flex-row gap-2 items-start">
              <Image
                src="/images/circle-fill.svg"
                alt="Circle"
                width={20}
                height={23}
              />
              <p className="font-outfit font-regular text-[18px] leading-[26px] tracking-normal text-[#212427] max-w-[400px]">
                <span className="font-semibold">Kvalitet først</span>
                <br />
                Vi samarbeider kun med taktekkere vi har kontrollert for
                fagbrev, referanser og økonomi. Du får kun tilbud fra aktører
                som faktisk holder mål &ndash; hver gang.
              </p>
            </div>
            <div className="flex flex-row gap-2 items-start">
              <Image
                src="/images/circle-fill.svg"
                alt="Circle"
                width={20}
                height={23}
              />
              <p className="font-outfit font-regular text-[18px] leading-[26px] tracking-normal text-[#212427] max-w-[520px]">
                <span className="font-semibold">Uavhengighet</span>
                <br />
                Tak24 er nøytral og uavhengig. Vi løfter frem de beste
                alternativene &ndash; men lar deg velge selv, basert på fakta og
                vurderinger.
              </p>
            </div>
            <div className="flex flex-row gap-2 items-start">
              <Image
                src="/images/circle-fill.svg"
                alt="Circle"
                width={20}
                height={23}
              />
              <p className="font-outfit font-regular text-[18px] leading-[26px] tracking-normal text-[#212427]">
                <span className="font-semibold">Forenkling:</span>
                <br />
                Takprosjekter kan virke komplekse. Vi gjør dem enklere &ndash;
                med klare forklaringer på materialvalg, pris og prosess. Gjennom
                artikler og guider hjelper vi deg å forstå hva du kjøper, og
                hvorfor det koster det det gjør.
              </p>
            </div>
            <div className="flex flex-row gap-2 items-start">
              <Image
                src="/images/circle-fill.svg"
                alt="Circle"
                width={20}
                height={23}
              />
              <p className="font-outfit font-regular text-[18px] leading-[26px] tracking-normal text-[#212427] max-w-[520px]">
                <span className="font-semibold">Effektivitet:</span>
                <br />
                Vi sparer deg for tid. I stedet for å lete blant tilfeldige
                firmaer, får du relevante taktekkere som er klare for jobben
                &ndash; og tilbudene rett i innboksen.
              </p>
            </div>
          </div>
        </div>
        <Image
          src="/images/about2.png"
          alt="About Us"
          width={470}
          height={496}
          className="mr-[63px]"
        />
      </div>

      {/* Section 7 */}
      <div className="max-w-[1170px] mx-auto flex flex-col justify-center mt-[152px] mb-[131px]">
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
                  Er Tak24 gratis å bruke?
                </p>
                <Image
                  src="/images/minus.svg"
                  alt="Minus"
                  width={24}
                  height={24}
                />
              </div>
              <p className="font-inter font-regular text-[14px] leading-[22px] tracking-normal text-[#212427]">
                Ja, tjenesten er helt gratis og uforpliktende for deg som kunde.
                Det er taktekkeren som betaler for å være en del av plattformen.
              </p>
            </div>
            <div className="max-w-[670px] w-full pb-5 border-b border-[#E9E9E9] flex flex-col gap-2">
              <div className="flex flex-row justify-between items-center">
                <p className="font-inter font-bold text-[20px] leading-[32px] tracking-normal text-[#212427]">
                  Hvem får jeg tilbud fra?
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
                  Hvordan kvalitetssikrer dere taktekkere?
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
                  Hvordan sikrer dere hvitt arbeid?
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
                  Hva skjer etter at jeg har sendt inn skjemaet?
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

      {/* Section 8 */}
      <div className="mt-[170px] max-w-[1170px] mx-auto flex flex-col gap-10 mb-[184px]">
        <div className="max-w-[531px] mx-auto flex flex-col gap-2">
          <h2 className="font-inter font-bold text-[40px] leading-[48px] tracking-normal text-center text-[#212427]">
            Meet Our Team
          </h2>
          <p className="font-outfit font-regular text-[16px] leading-[24px] tracking-normal text-center text-[#212427]">
            Our team is dedicated to empowering individuals by providing the
            best beauty and wellness connections in Norway!
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 p-4 lg:p-0">
          <div className="bg-white rounded-xl overflow-hidden">
            <Image
              className="w-full h-[214px] object-cover"
              src="/images/member1.png"
              alt="Member1"
              width={400}
              height={400}
            />
            <div className="px-5 py-4">
              <h4 className="font-inter font-bold text-[24px] leading-[34px] tracking-normal text-[#212427]">
                Jan Haaverstad
              </h4>
              <p className="font-outfit font-regular text-[16px] leading-[24px] tracking-normal text-[#212427]">CEO</p>
            </div>
          </div>
          <div className="bg-white rounded-xl overflow-hidden">
            <Image
              className="w-full h-[214px] object-cover"
              src="/images/member2.png"
              alt="Member2"
              width={400}
              height={400}
            />
            <div className="px-5 py-4">
              <h4 className="font-inter font-bold text-[24px] leading-[34px] tracking-normal text-[#212427]">
                Peder Ohr
              </h4>
              <p className="font-outfit font-regular text-[16px] leading-[24px] tracking-normal text-[#212427]">CEO</p>
            </div>
          </div>
          <div className="bg-white rounded-xl overflow-hidden">
            <Image
              className="w-full h-[214px] object-cover"
              src="/images/member3.png"
              alt="Member3"
              width={400}
              height={400}
            />
            <div className="px-5 py-4">
              <h4 className="font-inter font-bold text-[24px] leading-[34px] tracking-normal text-[#212427]">
                Jonas Eckhart
              </h4>
              <p className="font-outfit font-regular text-[16px] leading-[24px] tracking-normal text-[#212427]">CEO</p>
            </div>
          </div>
          <div className="bg-white rounded-xl overflow-hidden">
            <Image
              className="w-full h-[214px] object-cover"
              src="/images/member4.png"
              alt="Member4"
              width={400}
              height={400}
            />
            <div className="px-5 py-4">
              <h4 className="font-inter font-bold text-[24px] leading-[34px] tracking-normal text-[#212427]">
                Magnus Breili
              </h4>
              <p className="font-outfit font-regular text-[16px] leading-[24px] tracking-normal text-[#212427]">CEO</p>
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

export default function AboutUs() {
  return <AboutPage />;
}
