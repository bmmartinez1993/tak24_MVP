import React from "react";
import Image from "next/image";
import Breadcrumb from "@/app/components/breadcrumb";

const Faq = (): JSX.Element => {
  const breadcrumbItems = [
    { label: "Tak24", href: "/" },
    { label: "FAQs", href: "/faq" },
  ];

  return (
    <>
      {/* Breadcucumber */}
      <div className="max-w-[1250px] mx-auto px-8 mt-[19px] flex flex-row gap-2">
        <Breadcrumb items={breadcrumbItems} />
      </div>

      {/* Section 1 */}
      <div className="max-w-[1440px] mx-auto text-center px-4 mt-[60px]">
        <div className="max-w-[612px] mx-auto flex flex-col gap-[34px] items-center">
          <h1 className="font-inter font-bold text-[52px] leading-[62px] tracking-normal text-primary">
            Ofte stilte spørsmål
          </h1>
          <p className="font-outfit font-regular text-[16px] leading-[24px] tracking-normal text-primary text-center">
            Finn svar på de mest vanlige spørsmålene om Tak24 og om hvordan
            tjenesten fungerer
          </p>
        </div>
      </div>

      {/* Section 2 */}
      <div className="max-w-[1170px] mx-auto flex flex-col justify-center mt-[84px] mb-[84px]">
        <div className="flex flex-row justify-between items-start pb-[60px] border-b border-[#21242733]">
          <h3 className="font-inter font-bold text-[32px] leading-[40px] tracking-normal text-primary">
            Om Tak24
          </h3>
          <div className="flex flex-col max-w-[656px] gap-6">
            <div className="pb-6 border-b-[2px] border-[#212427] flex flex-col gap-3">
              <div className="flex flex-row justify-between items-center">
                <h5 className="font-inter font-bold text-[20px] leading-[28px] tracking-normal text-primary">
                  Hvordan fungerer Tak24?
                </h5>
                <Image
                  src="/images/minus.svg"
                  alt="Minus"
                  width={24}
                  height={24}
                />
              </div>
              <p className="font-outfit font-regular text-[16px] leading-[24px] tracking-normal text-primary">
                Du beskriver takjobben din, og vi kobler deg med opptil tre
                godkjente taktekkere i ditt område. De tar kontakt med deg for
                befaring og sender deg tilbud &ndash; helt gratis og
                uforpliktende.
              </p>
            </div>
            <div className="pb-6 border-b border-[#DCDCD8] flex flex-row justify-between items-center">
              <h5 className="font-inter font-bold text-[20px] leading-[28px] tracking-normal text-primary">
                Er det gratis å bruke Tak24?
              </h5>
              <Image
                src="/images/plus.svg"
                alt="Minus"
                width={24}
                height={24}
              />
            </div>
            <div className="pb-6 border-b border-[#DCDCD8] flex flex-row justify-between items-center">
              <h5 className="font-inter font-bold text-[20px] leading-[28px] tracking-normal text-primary">
                Hvem får jeg tilbud fra?
              </h5>
              <Image
                src="/images/plus.svg"
                alt="Minus"
                width={24}
                height={24}
              />
            </div>
            <div className="pb-6 border-b border-[#DCDCD8] flex flex-row justify-between items-center">
              <h5 className="font-inter font-bold text-[20px] leading-[28px] tracking-normal text-primary">
                Hvordan kvalitetssikrer dere taktekkere?
              </h5>
              <Image
                src="/images/plus.svg"
                alt="Minus"
                width={24}
                height={24}
              />
            </div>
            <div className="pb-6 border-b border-[#DCDCD8] flex flex-row justify-between items-center">
              <h5 className="font-inter font-bold text-[20px] leading-[28px] tracking-normal text-primary">
                Hvordan vet jeg om en klinikk er pålitelig?
              </h5>
              <Image
                src="/images/plus.svg"
                alt="Minus"
                width={24}
                height={24}
              />
            </div>
          </div>
        </div>
        <div className="flex flex-row justify-between items-start py-[60px] border-b border-[#21242733]">
          <h3 className="font-inter font-bold text-[32px] leading-[40px] tracking-normal text-primary">
            Takprosjekt og tjenester
          </h3>
          <div className="flex flex-col max-w-[656px] gap-6">
            <div className="pb-6 border-b-[2px] border-[#212427] flex flex-col gap-3">
              <div className="flex flex-row justify-between items-center">
                <h5 className="font-inter font-bold text-[20px] leading-[28px] tracking-normal text-primary">
                  Hva slags takarbeid kan jeg få hjelp med?
                </h5>
                <Image
                  src="/images/minus.svg"
                  alt="Minus"
                  width={24}
                  height={24}
                />
              </div>
              <p className="font-outfit font-regular text-[16px] leading-[24px] tracking-normal text-primary">
                Vi formidler alt fra nytt tak og rehabilitering til
                etterisolering, takfornying, beslag, taksikring og
                blikkenslagerarbeid. Ingenting er for stort eller lite.
              </p>
            </div>
            <div className="pb-6 border-b border-[#DCDCD8] flex flex-row justify-between items-center">
              <h5 className="font-inter font-bold text-[20px] leading-[28px] tracking-normal text-primary">
                Kan jeg bruke Tak24 for næringsbygg eller borettslag?
              </h5>
              <Image
                src="/images/plus.svg"
                alt="Minus"
                width={24}
                height={24}
              />
            </div>
            <div className="pb-6 border-b border-[#DCDCD8] flex flex-row justify-between items-center">
              <h5 className="font-inter font-bold text-[20px] leading-[28px] tracking-normal text-primary">
                Hvor raskt får jeg svar?
              </h5>
              <Image
                src="/images/plus.svg"
                alt="Minus"
                width={24}
                height={24}
              />
            </div>
            <div className="pb-6 border-b border-[#DCDCD8] flex flex-row justify-between items-center">
              <h5 className="font-inter font-bold text-[20px] leading-[28px] tracking-normal text-primary">
                Må jeg ta imot alle tilbudene?
              </h5>
              <Image
                src="/images/plus.svg"
                alt="Minus"
                width={24}
                height={24}
              />
            </div>
          </div>
        </div>
        <div className="flex flex-row justify-between items-start py-[60px] border-b border-[#21242733]">
          <h3 className="font-inter font-bold text-[32px] leading-[40px] tracking-normal text-primary">
            Befaring og oppfølging
          </h3>
          <div className="flex flex-col max-w-[656px] gap-6">
            <div className="pb-6 border-b-[2px] border-[#212427] flex flex-col gap-3">
              <div className="flex flex-row justify-between items-center">
                <h5 className="font-inter font-bold text-[20px] leading-[28px] tracking-normal text-primary">
                  Er befaring inkludert?
                </h5>
                <Image
                  src="/images/minus.svg"
                  alt="Minus"
                  width={24}
                  height={24}
                />
              </div>
              <p className="font-outfit font-regular text-[16px] leading-[24px] tracking-normal text-primary">
                Ja, taktekkere som gir tilbud avtaler som regel en gratis
                befaring før pristilbud gis.
              </p>
            </div>
            <div className="pb-6 border-b border-[#DCDCD8] flex flex-row justify-between items-center">
              <h5 className="font-inter font-bold text-[20px] leading-[28px] tracking-normal text-primary">
                Hvordan vet jeg at taktekkeren er seriøs?
              </h5>
              <Image
                src="/images/plus.svg"
                alt="Minus"
                width={24}
                height={24}
              />
            </div>
            <div className="pb-6 border-b border-[#DCDCD8] flex flex-row justify-between items-center">
              <h5 className="font-inter font-bold text-[20px] leading-[28px] tracking-normal text-primary">
                Hva skjer etter jeg har valgt taktekker?
              </h5>
              <Image
                src="/images/plus.svg"
                alt="Minus"
                width={24}
                height={24}
              />
            </div>
          </div>
        </div>
        <div className="flex flex-row justify-between items-start py-[60px] border-b border-[#21242733]">
          <h3 className="font-inter font-bold text-[32px] leading-[40px] tracking-normal text-primary">
            Trygghet og garanti
          </h3>
          <div className="flex flex-col max-w-[656px] gap-6">
            <div className="pb-6 border-b-[2px] border-[#212427] flex flex-col gap-3">
              <div className="flex flex-row justify-between items-center">
                <h5 className="font-inter font-bold text-[20px] leading-[28px] tracking-normal text-primary">
                  Hvordan fungerer Tak24?
                </h5>
                <Image
                  src="/images/minus.svg"
                  alt="Minus"
                  width={24}
                  height={24}
                />
              </div>
              <p className="font-outfit font-regular text-[16px] leading-[24px] tracking-normal text-primary">
                Ja, Klinikker.no er helt gratis for brukere som ønsker å finne
                informasjon om behandlinger og klinikker. Enkelte klinikker kan
                kreve betaling for konsultasjoner og tjenester.
              </p>
            </div>
            <div className="pb-6 border-b border-[#DCDCD8] flex flex-row justify-between items-center">
              <h5 className="font-inter font-bold text-[20px] leading-[28px] tracking-normal text-primary">
                Er alle taktekkere forsikret?
              </h5>
              <Image
                src="/images/plus.svg"
                alt="Minus"
                width={24}
                height={24}
              />
            </div>
            <div className="pb-6 border-b border-[#DCDCD8] flex flex-row justify-between items-center">
              <h5 className="font-inter font-bold text-[20px] leading-[28px] tracking-normal text-primary">
                Tilbyr Tak24 garanti?
              </h5>
              <Image
                src="/images/plus.svg"
                alt="Minus"
                width={24}
                height={24}
              />
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default function Faqs() {
  return <Faq />;
}
