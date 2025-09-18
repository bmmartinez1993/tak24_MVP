import React from "react";
import Image from "next/image";

const Quality = (): JSX.Element => {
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
          Kvalitetssikring
        </label>
      </div>

      {/* Section 1 */}
      <div className="max-w-[1440px] mx-auto text-center px-4 mt-[60px]">
        <div className="max-w-[719px] mx-auto flex flex-col gap-2 items-center">
          <h1 className="font-inter font-bold text-[52px] leading-[62px] tracking-normal text-[#212427]">
            Kvalitetssikring
          </h1>
          <h5 className="font-inter font-bold text-[20px] leading-[28px] tracking-normal text-center text-[#212427]">
            Enkel og trygg vei til riktig taktekker
          </h5>
          <p className="font-outfit font-regular text-[18px] leading-[26px] tracking-normal text-[#212427]">
            For din trygghet samarbeider vi kun med taktekkere vi har
            kontrollert. Vi sjekker økonomi, referanser og godkjenninger &ndash;
            og følger opp jevnlig. Bare de som oppfyller våre krav får levere
            tilbud via Tak24.
          </p>
        </div>
      </div>

      {/* Section 2 */}
      <Image
        src="/images/quality-assurance.png"
        alt="How it works"
        width={1070}
        height={447}
        className="mx-auto mt-10"
      />

      {/* Section 3 */}
      <div className="flex flex-col max-w-[1170px] mx-auto justify-center items-center mt-[120px]">
        <div className="mt-9 flex flex-col gap-2">
          <h2 className="font-inter font-bold text-[40px] leading-[48px] tracking-normal text-center text-[#212427]">
            Slik kvalitetssikrer vi våre taktekkere
          </h2>
          <p className="font-outfit font-regular text-[18px] leading-[26px] tracking-normal text-center text-[#212427]">
            Vi stiller strenge krav til hvem som får være med &ndash; for at du
            skal føle deg trygg hele veien.
          </p>
        </div>
        <div className="mt-[42px] flex flex-col gap-20 w-full timeline-container">
          <div className="flex flex-row items-center justify-between">
            <div className="flex flex-row items-start gap-[40px]">
              <div className="bg-[#F0F1EB] pr-[7px] timeline-number">
                <h3 className="font-inter font-bold text-[32px] leading-[40px] tracking-normal text-[#212427]">
                  01
                </h3>
              </div>
              <div className="flex flex-col gap-8 max-w-[480px]">
                <div className="flex flex-col gap-3">
                  <h3 className="font-inter font-bold text-[32px] leading-[40px] tracking-normal text-[#212427]">
                    Referanser
                  </h3>
                  <p className="font-inter font-regular text-[22px] leading-[28px] tracking-normal text-[#212427]">
                    Kontinuerlig oppfølging av kundetilfredshet
                  </p>
                  <p className="font-outfit font-regular text-[18px] leading-[26px] tracking-normal text-[#212427]">
                    Vi samler inn vurderinger fra tidligere kunder, og vurderer
                    både kommunikasjon, pålitelighet og kvalitet på utført
                    arbeid.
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
                    <p className="font-outfit font-semibold text-[16px] leading-[24px] tracking-normal text-[#212427]">
                      Kvalitetskontroll etter prosjekt
                    </p>
                  </div>
                  <div className="flex flex-row gap-2 items-start">
                    <Image
                      src="/images/circle-fill.svg"
                      alt="Circle"
                      width={20}
                      height={23}
                    />
                    <p className="font-outfit font-semibold text-[16px] leading-[24px] tracking-normal text-[#212427]">
                      Kundevurderinger lagres og analyseres
                    </p>
                  </div>
                  <div className="flex flex-row gap-2 items-start">
                    <Image
                      src="/images/circle-fill.svg"
                      alt="Circle"
                      width={20}
                      height={23}
                    />
                    <p className="font-outfit font-semibold text-[16px] leading-[24px] tracking-normal text-[#212427]">
                      Ingen betalt fortrinn &ndash; kun pålitelighet avgjør
                    </p>
                  </div>
                </div>
                <div className="h-[24px]"></div>
                <button className="w-fit rounded-lg border border-[#F4F4F4] px-5 py-4 bg-white">
                  Få 3 tilbud
                </button>
              </div>
            </div>
            <Image
              src="/images/quality1.svg"
              alt="Quality 1"
              width={400}
              height={400}
            />
          </div>
          <div className="flex flex-row items-center justify-between">
            <div className="flex flex-row items-start gap-[40px]">
              <div className="bg-[#F0F1EB] pr-[7px] timeline-number">
                <h3 className="font-inter font-bold text-[32px] leading-[40px] tracking-normal text-[#212427]">
                  02
                </h3>
              </div>
              <div className="flex flex-col gap-8 max-w-[480px]">
                <div className="flex flex-col gap-3">
                  <h3 className="font-inter font-bold text-[32px] leading-[40px] tracking-normal text-[#212427]">
                    Økonomi
                  </h3>
                  <p className="font-inter font-regular text-[22px] leading-[28px] tracking-normal text-[#212427]">
                    Solid drift gir trygghet for deg
                  </p>
                  <p className="font-outfit font-regular text-[18px] leading-[26px] tracking-normal text-[#212427]">
                    Vi kredittsjekker alle samarbeidspartnere via AAA-registeret (Dun & Bradstreet).<br/>Bare selskaper med B-rating eller bedre får levere tilbud gjennom Tak24.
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
                    <p className="font-outfit font-semibold text-[16px] leading-[24px] tracking-normal text-[#212427]">
                      Løpende vurdering av soliditet og risiko
                    </p>
                  </div>
                  <div className="flex flex-row gap-2 items-start">
                    <Image
                      src="/images/circle-fill.svg"
                      alt="Circle"
                      width={20}
                      height={23}
                    />
                    <p className="font-outfit font-semibold text-[16px] leading-[24px] tracking-normal text-[#212427]">
                      Ingen selskaper med betalingsanmerkninger
                    </p>
                  </div>
                  <div className="flex flex-row gap-2 items-start">
                    <Image
                      src="/images/circle-fill.svg"
                      alt="Circle"
                      width={20}
                      height={23}
                    />
                    <p className="font-outfit font-semibold text-[16px] leading-[24px] tracking-normal text-[#212427]">
                      Full transparens og trygghet for deg som kunde
                    </p>
                  </div>
                </div>
                <div className="h-[24px]"></div>
                <button className="w-fit rounded-lg border border-[#F4F4F4] px-5 py-4 bg-white">
                  Få 3 tilbud
                </button>
              </div>
            </div>
            <Image
              src="/images/quality2.svg"
              alt="Quality 2"
              width={400}
              height={400}
            />
          </div>
          <div className="flex flex-row items-center justify-between">
            <div className="flex flex-row items-start gap-[40px]">
              <div className="bg-[#F0F1EB] pr-[7px] timeline-number">
                <h3 className="font-inter font-bold text-[32px] leading-[40px] tracking-normal text-[#212427]">
                  03
                </h3>
              </div>
              <div className="flex flex-col gap-8 max-w-[480px]">
                <div className="flex flex-col gap-3">
                  <h3 className="font-inter font-bold text-[32px] leading-[40px] tracking-normal text-[#212427]">
                    Godkjenninger
                  </h3>
                  <p className="font-inter font-regular text-[22px] leading-[28px] tracking-normal text-[#212427]">
                    Vi sjekker fagbrev og sertifiseringer
                  </p>
                  <p className="font-outfit font-regular text-[18px] leading-[26px] tracking-normal text-[#212427]">
                    Alle samarbeidspartnere må dokumentere relevante godkjenninger.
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
                    <p className="font-outfit font-semibold max-w-[411px] text-[16px] leading-[24px] tracking-normal text-[#212427]">
                      Fagbrev / Mesterbrev i taktekking eller blikkenslager
                    </p>
                  </div>
                  <div className="flex flex-row gap-2 items-start">
                    <Image
                      src="/images/circle-fill.svg"
                      alt="Circle"
                      width={20}
                      height={23}
                    />
                    <p className="font-outfit font-semibold text-[16px] leading-[24px] tracking-normal text-[#212427]">
                      Forsikringer (ansvar og yrkesskade)
                    </p>
                  </div>
                  <div className="flex flex-row gap-2 items-start">
                    <Image
                      src="/images/circle-fill.svg"
                      alt="Circle"
                      width={20}
                      height={23}
                    />
                    <p className="font-outfit font-semibold text-[16px] leading-[24px] tracking-normal text-[#212427]">
                      Sentral Godkjenning
                    </p>
                  </div>
                </div>
                <div className="h-[24px]"></div>
                <button className="w-fit rounded-lg border border-[#F4F4F4] px-5 py-4 bg-white">
                  Få 3 tilbud
                </button>
              </div>
            </div>
            <Image
              src="/images/how3.svg"
              alt="How it works 3"
              width={400}
              height={400}
            />
          </div>
        </div>
      </div>

      {/* Section 4 */}
      <div className="max-w-[1170px] mx-auto flex flex-col justify-center mt-[148px] mb-[93px]">
        <div className="w-fit bg-[#FFDBA0] rounded-[100px] px-[46px] py-[2px]">
          <label className="font-aeonik font-regular leading-7 tracking-normal text-center text-[14px] text-black">
            Kvalitetssikring
          </label>
        </div>
        <div className="mt-4 max-w-[440px] flex flex-col gap-2">
          <p className="font-helvetica font-bold text-[48px] leading-[58px] tracking-normal text-[#212427]">
            Ofte stilte spørsmål & svar
          </p>
        </div>
        <p className="mt-4 font-inter font-regular text-[18px] leading-[28px] tracking-normal text-[#262626]">
          Her finner du svar på de vanligste spørsmålene knyttet til kvalitetssikring.
        </p>
        <div className="mt-12 max-w-[1170px] flex flex-row justify-between items-center">
          <Image src="/images/faq.svg" alt="FAQ" width={391} height={391} />
          <div className="flex flex-col max-w-[670px] w-full gap-5">
            <div className="pb-5 border-b border-[#E9E9E9] flex flex-col gap-2">
              <div className="flex flex-row justify-between items-center">
                <p className="font-inter font-bold text-[20px] leading-[32px] tracking-normal text-[#212427]">
                  Hvordan velger Tak24 hvilke taktekkere som får være med?
                </p>
                <Image
                  src="/images/minus.svg"
                  alt="Minus"
                  width={24}
                  height={24}
                />
              </div>
              <p className="font-inter font-regular text-[14px] leading-[22px] tracking-normal text-[#212427]">
                Vi gjør en grundig sjekk av hver enkelt bedrift før samarbeid. Det inkluderer referanser, økonomi, fagbrev, godkjenninger og forsikringer.
              </p>
            </div>
            <div className="max-w-[670px] w-full pb-5 border-b border-[#E9E9E9] flex flex-col gap-2">
              <div className="flex flex-row justify-between items-center">
                <p className="font-inter font-bold text-[20px] leading-[32px] tracking-normal text-[#212427]">
                  Hva betyr det at en taktekker er &quot;forhåndsgodkjent&quot;?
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
                  Kan en taktekker miste godkjenningen hos dere?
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
                  Hvilke godkjenninger ser dere etter?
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
                  Er det trygt å bruke taktekkere via Tak24?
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
    </>
  );
};

export default function QualityAssurance() {
  return <Quality />;
}
