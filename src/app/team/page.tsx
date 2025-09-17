import React from "react";
import Image from "next/image";
import Link from "next/link";

const TeamPage = (): JSX.Element => {
  return (
    <>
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
          Møt teamet bak Tak24
        </h1>
        <p className="font-outfit font-regular text-[16px] leading-6 tracking-normal text-[#212427] text-center">
          Vårt team kombinerer solid erfaring fra takfaget med moderne teknologi og datadrevne prosesser. På den måten kan vi gi deg presise anbefalinger, sammenligne leverandører og sikre at hvert prosjekt møter de høyeste standardene for sikkerhet, profesjonalitet og fagkunnskap.
        </p>
      </div>

      {/* Section 2 */}
      <div className="mt-[63px] max-w-[765px] mx-auto flex flex-col gap-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-6 p-4 lg:p-0">
          <Link href="/team/Jan Haaverstad">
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
          </Link>
          <Link href="/team/Peder Ohr">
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
          </Link>
          <Link href="/team/Jonas Eckhart">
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
          </Link>
          <Link href="/team/Magnus Breili">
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
          </Link>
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
                src="/images/medal.svg"
                alt="Medal"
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
                src="/images/choose.svg"
                alt="Choose the best"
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
                src="/images/search.svg"
                alt="Search"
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
    </>
  );
};

export default function TeamHub() {
  return <TeamPage />;
}
