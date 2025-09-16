import React from "react";
import Image from "next/image";
import Link from "next/link";

const TeamPage = (): JSX.Element => {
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
                Prosjektguider
              </Link>
              <div className="flex flex-row gap-[6px]">
                <Link
                  href="#"
                  className="font-outfit font-regular text-[#212427] text-base leading-6 tracking-normal"
                >
                  Byer
                </Link>
                <Image
                  src="/images/arrow-down.svg"
                  alt="Down Arrow"
                  width={24}
                  height={24}
                />
              </div>
              <div className="flex flex-row gap-[6px]">
                <Link
                  href="#"
                  className="font-outfit font-regular text-[#212427] text-base leading-6 tracking-normal"
                >
                  Prisguider
                </Link>
                <Image
                  src="/images/arrow-down.svg"
                  alt="Down Arrow"
                  width={24}
                  height={24}
                />
              </div>
              <Link
                href="#"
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
          Team
        </label>
      </div>

      {/* Section 1 */}
      <div className="max-w-[778px] mx-auto flex flex-col gap-2 items-center">
        <h1 className="font-inter font-bold text-[52px] leading-[62px] tracking-normal text-[#212427] text-center">
          Meet Our Expert Panel
        </h1>
        <p className="font-outfit font-regular text-[16px] leading-6 tracking-normal text-[#212427] text-center">
          At Klinikker.no, we take quality and trust seriously. Our team of renowned industry experts ensures that every clinic listed meets the highest standards of safety, professionalism, and expertise.
        </p>
      </div>

      {/* Section 2 */}
      <div className="mt-[75px] max-w-[765px] mx-auto flex flex-col gap-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-6 p-4 lg:p-0">
          <div className="bg-white rounded-xl overflow-hidden">
            <Image
              className="w-full h-[270px] object-cover"
              src="/images/member5.png"
              alt="Member5"
              width={400}
              height={400}
            />
            <div className="px-5 py-4">
              <h4 className="font-inter font-bold text-[24px] leading-[34px] tracking-normal text-[#212427]">
                Jan Haaverstad
              </h4>
              <p className="font-outfit font-regular text-[16px] leading-[24px] tracking-normal text-[#212427]">
                Daglig leder
              </p>
            </div>
          </div>
          <div className="bg-white rounded-xl overflow-hidden">
            <Image
              className="w-full h-[270px] object-cover"
              src="/images/member2.png"
              alt="Member2"
              width={400}
              height={400}
            />
            <div className="px-5 py-4">
              <h4 className="font-inter font-bold text-[24px] leading-[34px] tracking-normal text-[#212427]">
                Peder Ohr
              </h4>
              <p className="font-outfit font-regular text-[16px] leading-[24px] tracking-normal text-[#212427]">
                Key Account Manager
              </p>
            </div>
          </div>
          <div className="bg-white rounded-xl overflow-hidden">
            <Image
              className="w-full h-[270px] object-cover"
              src="/images/member3.png"
              alt="Member3"
              width={400}
              height={400}
            />
            <div className="px-5 py-4">
              <h4 className="font-inter font-bold text-[24px] leading-[34px] tracking-normal text-[#212427]">
                Jonas Eckhart
              </h4>
              <p className="font-outfit font-regular text-[16px] leading-[24px] tracking-normal text-[#212427]">
                Key Account Manager
              </p>
            </div>
          </div>
          <div className="bg-white rounded-xl overflow-hidden">
            <Image
              className="w-full h-[270px] object-cover"
              src="/images/member4.png"
              alt="Member4"
              width={400}
              height={400}
            />
            <div className="px-5 py-4">
              <h4 className="font-inter font-bold text-[24px] leading-[34px] tracking-normal text-[#212427]">
                Magnus Breili
              </h4>
              <p className="font-outfit font-regular text-[16px] leading-[24px] tracking-normal text-[#212427]">
                Takekspert / Skribent
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Section 3 */}
      <div className="flex flex-col justify-center items-center mt-[89px] mb-[152px]">
        <div className="max-w-[1170px] flex flex-col gap-2">
          <h2 className="font-inter font-bold text-[40px] leading-[48px] tracking-normal text-center text-[#212427]">
            Hvorfor Tak24?
          </h2>
          <p className="font-outfit font-regular text-[18px] leading-[26px] tracking-normal text-center text-[#212427]">
            Vi vet at det kan være tidkrevende og risikabelt å velge håndverker. Derfor har vi laget en tjeneste som filtrerer ut useriøse aktører &ndash; og kun slipper gjennom de som leverer på kvalitet, økonomi og godkjenninger.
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

export default function TeamHub() {
  return <TeamPage />;
}
