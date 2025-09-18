import React from "react";
import Image from "next/image";

const ThankYouClientPage = (): JSX.Element => {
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
          Skjema
        </label>
        <Image
          src="/images/right_nav.svg"
          alt="Right Navigator"
          width={24}
          height={24}
        />
        <label className="font-outfit font-regular text-[16px] leading-[24px] tracking-normal text-[#212427]">
          Bekreftelse
        </label>
      </div>

      {/* Section 1 */}
      <div className="max-w-[740px] mx-auto flex flex-col gap-2 items-center mt-[43px]">
        <h1 className="font-inter font-bold text-[52px] leading-[62px] tracking-normal text-[#212427] text-center">
          Vi har mottatt din henvendelse
        </h1>
        <p className="font-outfit font-regular text-[18px] leading-[26px] tracking-normal text-[#212427] text-center">
          Vi har mottatt skjemaet ditt! Nå setter vi i gang med å finne de beste
          taktekkerne for ditt prosjekt.
        </p>
      </div>

      {/* Section 2 */}
      <div className="max-w-[1170px] mx-auto flex flex-col gap-2 items-center mt-[69px]">
        <h2 className="font-inter font-bold text-[40px] leading-[48px] tracking-normal text-[#212427] text-center">
          Hva skjer nå?
        </h2>
        <p className="font-outfit font-regular text-[18px] leading-[26px] tracking-normal text-[#212427] text-center">
          Som bruker hos Tak24 får du tilgang til profesjonelle
          taktekkerbedrifter som er grundig sjekket for kvalitet og
          pålitelighet. <br />
          <br />
          I løpet av kort tid &ndash; ofte innen 24 timer &ndash; vil opptil tre
          kvalitetssikrede taktekkere ta kontakt med deg direkte. <br />
          Enten du skal legge nytt tak, utføre en reparasjon eller trenger
          rådgivning, sørger vi for at du får trygge og konkurransedyktige
          tilbud å velge mellom.
        </p>
      </div>

      {/* Section 3 */}
      <div className="max-w-[1170px] mx-auto flex flex-row gap-6 mt-11">
        <div className="flex flex-col justify-between flex-1 px-5 py-10 rounded-[16px] border border-[#F4F4F4] bg-white">
          <div className="flex flex-col items-center gap-8">
            <Image
              src="/images/matching.svg"
              alt="Matching"
              width={60}
              height={60}
            />
            <div className="flex flex-col gap-[11px]">
              <h4 className="font-inter font-bold text-[24px] leading-[34px] tracking-normal text-center text-[#212427]">
                Matching
              </h4>
              <p className="font-outfit font-regular text-[16px] leading-[24px] tracking-normal text-center text-[#212427]">
                Vi gjennomgår forespørselen din og matcher deg med taktekkere i ditt nærområde.
              </p>
            </div>
          </div>
        </div>
        <div className="flex flex-col justify-between flex-1 px-5 py-10 rounded-[16px] border border-[#F4F4F4] bg-white">
          <div className="flex flex-col items-center gap-8">
            <Image src="/images/calendar.svg" alt="Calendar" width={60} height={60} />
            <div className="flex flex-col gap-[11px]">
              <h4 className="font-inter font-bold text-[24px] leading-[34px] tracking-normal text-center text-[#212427]">
                Befaring
              </h4>
              <p className="font-outfit font-regular text-[16px] leading-[24px] tracking-normal text-center text-[#212427]">
                Du blir kontaktet for en kort samtale og eventuelt avtale om gratis befaring.
              </p>
            </div>
          </div>
        </div>
        <div className="flex flex-col justify-between flex-1 px-5 py-10 rounded-[16px] border border-[#F4F4F4] bg-white">
          <div className="flex flex-col items-center gap-8">
            <Image
              src="/images/offer.svg"
              alt="Offer"
              width={60}
              height={60}
            />
            <div className="flex flex-col gap-[11px]">
              <h4 className="font-inter font-bold text-[24px] leading-[34px] tracking-normal text-center text-[#212427]">
                Tilbud
              </h4>
              <p className="font-outfit font-regular text-[16px] leading-[24px] tracking-normal text-center text-[#212427]">
                Etter befaringen mottar du skreddersydde tilbud &ndash; helt gratis og uforpliktende.
              </p>
            </div>
          </div>
        </div>
        <div className="flex flex-col justify-between flex-1 px-5 py-10 rounded-[16px] border border-[#F4F4F4] bg-white">
          <div className="flex flex-col items-center gap-8">
            <Image
              src="/images/choose.svg"
              alt="Choose"
              width={60}
              height={60}
            />
            <div className="flex flex-col gap-[11px]">
              <h4 className="font-inter font-bold text-[24px] leading-[34px] tracking-normal text-center text-[#212427]">
                Velg den beste
              </h4>
              <p className="font-outfit font-regular text-[16px] leading-[24px] tracking-normal text-center text-[#212427]">
                Du sammenligner tilbudene og velger den løsningen som passer deg best.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Section 3 */}
      <Image
        src="/images/thankyou.svg"
        alt="Thank you client"
        width={501}
        height={501}
        className="mx-auto mt-12"
      />

      {/* Section 4 */}
      <div className="mt-[113px] flex flex-col gap-11 max-w-[1170px] mx-auto mb-[194px]">
        <div className="flex flex-col gap-2">
          <h2 className="font-inter font-bold text-[40px] leading-[48px] tracking-normal text-center text-[#212427]">
            Trenger du hjelp?
          </h2>
          <p className="font-outfit font-regular text-[16px] leading-[24p] tracking-normal text-center text-[#212427]">
            Vi er her for å hjelpe deg! Ta kontakt med oss dersom du lurer på noe eller har behov for veiledning.
          </p>
        </div>
        <div className="flex flex-row w-full gap-6">
          <div className="flex flex-col flex-1 gap-6 px-5 py-[42.5px] rounded-[16px] border border-[#F4F4F4] bg-white">
            <h4 className="font-inter font-bold text-[24px] leading-[34px] tracking-normal text-[#212427]">
              Telefon
            </h4>
            <div className="flex flex-col gap-3">
              <p className="font-outfit font-semibold text-[18px] leading-[26px] tracking-normal text-[#212427]">
                +47 926 00 626
              </p>
              <p className="font-outfit font-regular text-[16px] leading-[24px] tracking-normal text-[#212427]">
                Mandag&ndash;fredag, kl. 09&ndash;16
              </p>
            </div>
          </div>
          <div className="flex flex-col flex-1 gap-6 px-5 py-[42.5px] rounded-[16px] border border-[#F4F4F4] bg-white">
            <h4 className="font-inter font-bold text-[24px] leading-[34px] tracking-normal text-[#212427]">
              Epost
            </h4>
            <div className="flex flex-col gap-3">
              <p className="font-outfit font-semibold text-[18px] leading-[26px] tracking-normal text-[#212427]">
                post@tak24.no
              </p>
              <p className="font-outfit font-regular text-[16px] leading-[24px] tracking-normal text-[#212427]">
                Vi tar sikte på å svare innen 24 timer
              </p>
            </div>
          </div>
          <div className="flex flex-col flex-1 gap-6 px-5 py-[42.5px] rounded-[16px] border border-[#F4F4F4] bg-white">
            <h4 className="font-inter font-bold text-[24px] leading-[34px] tracking-normal text-[#212427]">
              Kontor
            </h4>
            <div className="flex flex-col gap-3">
              <p className="font-outfit font-semibold text-[18px] leading-[26px] tracking-normal text-[#212427]">
                Bygdøy Allé 111, Oslo
              </p>
              <p className="font-outfit font-regular text-[16px] leading-[24px] tracking-normal text-[#212427]">
                Åpent mandag&ndash;fredag, kl. 09&ndash;16
              </p>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default function ThankYouClient() {
  return <ThankYouClientPage />;
}
