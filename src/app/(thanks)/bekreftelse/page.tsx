import React from "react";
import Image from "next/image";
import Breadcrumb from "@/app/components/breadcrumb";

const ThankYouClientPage = (): JSX.Element => {
  const breadcrumbItems = [
    { label: "Tak24", href: "/" },
    { label: "Skjema", href: "/tilbud" },
    { label: "Bekreftelse", href: "/bekreftelse" },
  ];

  return (
    <>
      {/* Breadcrumb */}
      <div className="max-w-[1250px] mx-auto px-4 sm:px-8 mt-[19px] flex flex-row gap-2">
        <Breadcrumb items={breadcrumbItems} />
      </div>

      {/* Section 1 */}
      <div className="max-w-[740px] mx-auto flex flex-col gap-2 items-center mt-[43px] text-center px-4">
        {/* Responsive Change -> Adjusted font size */}
        <h1 className="font-inter font-bold text-4xl lg:text-[52px] lg:leading-[62px] tracking-normal text-primary">
          Vi har mottatt din henvendelse
        </h1>
        <p className="font-outfit font-regular text-[18px] leading-[26px] tracking-normal text-primary">
          Vi har mottatt skjemaet ditt! Nå setter vi i gang med å finne de beste
          taktekkerne for ditt prosjekt.
        </p>
      </div>

      {/* Section 2 */}
      <div className="max-w-[1170px] mx-auto flex flex-col gap-2 items-center mt-[69px] text-center px-4">
        <h2 className="font-inter font-bold text-3xl lg:text-[40px] lg:leading-[48px] tracking-normal text-primary">
          Hva skjer nå?
        </h2>
        <p className="font-outfit font-regular text-[18px] leading-[26px] tracking-normal text-primary">
          Som bruker hos Tak24 får du tilgang til profesjonelle
          taktekkerbedrifter som er grundig sjekket for kvalitet og
          pålitelighet. <br />
          <br />
          I løpet av kort tid – ofte innen 24 timer – vil opptil tre
          kvalitetssikrede taktekkere ta kontakt med deg direkte. <br />
          Enten du skal legge nytt tak, utføre en reparasjon eller trenger
          rådgivning, sørger vi for at du får trygge og konkurransedyktige
          tilbud å velge mellom.
        </p>
      </div>

      {/* Section 3 - Process Cards */}
      {/* Responsive Change -> Switched to a responsive grid */}
      <div className="max-w-[1170px] mx-auto grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-6 mt-11 px-4">
        <div className="flex flex-col justify-start flex-1 px-5 py-10 rounded-[16px] border border-[#F4F4F4] bg-white">
          <div className="flex flex-col items-center gap-8">
            <Image
              src="/images/matching.svg"
              alt="Matching"
              width={60}
              height={60}
            />
            <div className="flex flex-col gap-[11px] text-center">
              <h4 className="font-inter font-bold text-[24px] leading-[34px] tracking-normal text-primary">
                Matching
              </h4>
              <p className="font-outfit font-regular text-[16px] leading-[24px] tracking-normal text-primary">
                Vi gjennomgår forespørselen din og matcher deg med taktekkere i
                ditt nærområde.
              </p>
            </div>
          </div>
        </div>
        <div className="flex flex-col justify-start flex-1 px-5 py-10 rounded-[16px] border border-[#F4F4F4] bg-white">
          <div className="flex flex-col items-center gap-8">
            <Image
              src="/images/calendar.svg"
              alt="Calendar"
              width={60}
              height={60}
            />
            <div className="flex flex-col gap-[11px] text-center">
              <h4 className="font-inter font-bold text-[24px] leading-[34px] tracking-normal text-primary">
                Befaring
              </h4>
              <p className="font-outfit font-regular text-[16px] leading-[24px] tracking-normal text-primary">
                Du blir kontaktet for en kort samtale og eventuelt avtale om
                gratis befaring.
              </p>
            </div>
          </div>
        </div>
        <div className="flex flex-col justify-start flex-1 px-5 py-10 rounded-[16px] border border-[#F4F4F4] bg-white">
          <div className="flex flex-col items-center gap-8">
            <Image src="/images/offer.svg" alt="Offer" width={60} height={60} />
            <div className="flex flex-col gap-[11px] text-center">
              <h4 className="font-inter font-bold text-[24px] leading-[34px] tracking-normal text-primary">
                Tilbud
              </h4>
              <p className="font-outfit font-regular text-[16px] leading-[24px] tracking-normal text-primary">
                Etter befaringen mottar du skreddersydde tilbud – helt gratis og
                uforpliktende.
              </p>
            </div>
          </div>
        </div>
        <div className="flex flex-col justify-start flex-1 px-5 py-10 rounded-[16px] border border-[#F4F4F4] bg-white">
          <div className="flex flex-col items-center gap-8">
            <Image
              src="/images/choose.svg"
              alt="Choose"
              width={60}
              height={60}
            />
            <div className="flex flex-col gap-[11px] text-center">
              <h4 className="font-inter font-bold text-[24px] leading-[34px] tracking-normal text-primary">
                Velg den beste
              </h4>
              <p className="font-outfit font-regular text-[16px] leading-[24px] tracking-normal text-primary">
                Du sammenligner tilbudene og velger den løsningen som passer deg
                best.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Section 4 - Image */}
      <div className="mt-12 px-4">
        <Image
          src="/images/thankyou.svg"
          alt="Thank you client"
          width={501}
          height={501}
          className="mx-auto w-full h-auto max-w-[501px]"
        />
      </div>

      {/* Section 5 - Contact Info */}
      <div className="mt-[113px] flex flex-col gap-11 max-w-[1170px] mx-auto mb-[194px] px-4">
        <div className="flex flex-col gap-2 text-center">
          <h2 className="font-inter font-bold text-3xl lg:text-[40px] lg:leading-[48px] tracking-normal text-primary">
            Trenger du hjelp?
          </h2>
          <p className="font-outfit font-regular text-[16px] leading-[24px] tracking-normal text-primary">
            Vi er her for å hjelpe deg! Ta kontakt med oss dersom du lurer på
            noe eller har behov for veiledning.
          </p>
        </div>
        <div className="flex flex-col lg:flex-row w-full gap-6">
          <div className="flex flex-col flex-1 gap-6 px-5 py-[42.5px] rounded-[16px] border border-[#F4F4F4] bg-white">
            <h4 className="font-inter font-bold text-[24px] leading-[34px] tracking-normal text-primary">
              Telefon
            </h4>
            <div className="flex flex-col gap-3">
              <p className="font-outfit font-semibold text-[18px] leading-[26px] tracking-normal text-primary">
                +47 926 00 626
              </p>
              <p className="font-outfit font-regular text-[16px] leading-[24px] tracking-normal text-primary">
                Mandag–fredag, kl. 09–16
              </p>
            </div>
          </div>
          <div className="flex flex-col flex-1 gap-6 px-5 py-[42.5px] rounded-[16px] border border-[#F4F4F4] bg-white">
            <h4 className="font-inter font-bold text-[24px] leading-[34px] tracking-normal text-primary">
              Epost
            </h4>
            <div className="flex flex-col gap-3">
              <p className="font-outfit font-semibold text-[18px] leading-[26px] tracking-normal text-primary">
                post@tak24.no
              </p>
              <p className="font-outfit font-regular text-[16px] leading-[24px] tracking-normal text-primary">
                Vi tar sikte på å svare innen 24 timer
              </p>
            </div>
          </div>
          <div className="flex flex-col flex-1 gap-6 px-5 py-[42.5px] rounded-[16px] border border-[#F4F4F4] bg-white">
            <h4 className="font-inter font-bold text-[24px] leading-[34px] tracking-normal text-primary">
              Kontor
            </h4>
            <div className="flex flex-col gap-3">
              <p className="font-outfit font-semibold text-[18px] leading-[26px] tracking-normal text-primary">
                Bygdøy Allé 111, Oslo
              </p>
              <p className="font-outfit font-regular text-[16px] leading-[24px] tracking-normal text-primary">
                Åpent mandag–fredag, kl. 09–16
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
