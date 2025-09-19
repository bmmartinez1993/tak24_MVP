import React from "react";
import Image from "next/image";
import Breadcrumb from "@/app/components/breadcrumb";

const ThankYouPage = (): JSX.Element => {
  const breadcrumbItems = [
    { label: "Tak24", href: "/" },
    { label: "Partnere", href: "/partner" },
    { label: "Bekreftelse", href: "/partner/bekreftelse" },
  ];

  return (
    <>
      {/* Breadcrumb */}
      <div className="max-w-[1250px] mx-auto px-4 sm:px-8 mt-[19px] flex flex-row gap-2">
        <Breadcrumb items={breadcrumbItems} />
      </div>

      {/* Section 1 */}
      <div className="max-w-[778px] mx-auto flex flex-col gap-2 items-center text-center px-4 mt-[60px]">
        {/* Responsive Change -> Font size */}
        <h1 className="font-inter font-bold text-4xl lg:text-[52px] lg:leading-[62px] tracking-normal text-primary">
          Takk for søknaden!
        </h1>
        <p className="font-outfit font-regular text-[18px] leading-[26px] tracking-normal text-primary">
          Vi har mottatt søknaden din og begynner vurderingen umiddelbart.
          <br />
          Dersom alt ser bra ut, vil du snart motta en samarbeidskontrakt for
          signering.
        </p>
      </div>

      {/* Section 2 */}
      <div className="flex flex-col justify-center items-center mt-[49px] px-4">
        <p className="max-w-[1170px] mx-auto font-outfit font-regular text-[18px] leading-[26px] tracking-normal text-center text-primary">
          Som partner hos Tak24 får du tilgang til kvalifiserte
          kundehenvendelser, økt synlighet og et system som lar deg bruke tiden
          på det du gjør best – selve jobben.
        </p>
        {/* Responsive Change -> Stacks cards vertically on mobile */}
        <div className="mt-11 w-full max-w-[1170px] flex flex-col lg:flex-row gap-6">
          <div className="flex flex-col justify-between flex-1 px-5 py-10 rounded-[16px] border border-[#F4F4F4] bg-white">
            <div className="flex flex-col items-center gap-8 text-center">
              <Image
                src="/images/location.svg"
                alt="Location"
                width={60}
                height={60}
              />
              <div className="flex flex-col gap-[11px]">
                <h4 className="font-inter font-bold text-[24px] leading-[34px] tracking-normal text-primary">
                  Økt synlighet
                </h4>
                <p className="font-outfit font-regular text-[16px] leading-[24px] tracking-normal text-primary">
                  Vi viser frem din bedrift der kundene allerede søker etter
                  hjelp med tak. Du får eksponering mot relevante prosjekter –
                  uten å bruke tid på irrelevante eller kalde leads.
                </p>
              </div>
            </div>
          </div>
          <div className="flex flex-col justify-between flex-1 px-5 py-10 rounded-[16px] border border-[#F4F4F4] bg-white">
            <div className="flex flex-col items-center gap-8 text-center">
              <Image src="/images/chat.svg" alt="Chat" width={60} height={60} />
              <div className="flex flex-col gap-[11px]">
                <h4 className="font-inter font-bold text-[24px] leading-[34px] tracking-normal text-primary">
                  Kundehenvendelser
                </h4>
                <p className="font-outfit font-regular text-[16px] leading-[24px] tracking-normal text-primary">
                  Du får tilgang til nye henvendelser basert på geografi og
                  tjenester du tilbyr. Vi tar oss av markedsføring og matching –
                  du fokuserer på jobben og tilbudene.
                </p>
              </div>
            </div>
          </div>
          <div className="flex flex-col justify-between flex-1 px-5 py-10 rounded-[16px] border border-[#F4F4F4] bg-white">
            <div className="flex flex-col items-center gap-8 text-center">
              <Image
                src="/images/shield.svg"
                alt="Shield"
                width={60}
                height={60}
              />
              <div className="flex flex-col gap-[11px]">
                <h4 className="font-inter font-bold text-[24px] leading-[34px] tracking-normal text-primary">
                  Tillit & troverdighet
                </h4>
                <p className="font-outfit font-regular text-[16px] leading-[24px] tracking-normal text-primary">
                  Kunder stoler på Tak24 fordi vi kun samarbeider med
                  kvalitetssikrede fagfolk. Du blir en del av vårt kontrollerte
                  nettverk med krav til økonomi, referanser og godkjenninger.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Section 3 */}
      <div className="mt-12 px-4">
        <Image
          src="/images/thankyou.svg"
          alt="Thank you customer"
          width={501}
          height={501}
          className="mx-auto w-full h-auto max-w-[501px]"
        />
      </div>

      {/* Section 4 */}
      <div className="mt-[117px] flex flex-col gap-11 max-w-[1170px] mx-auto mb-[212px] px-4">
        <div className="flex flex-col gap-2 text-center">
          <h2 className="font-inter font-bold text-3xl lg:text-[40px] lg:leading-[48px] tracking-normal text-primary">
            Trenger du hjelp?
          </h2>
          <p className="font-outfit font-regular text-[16px] leading-[24px] tracking-normal text-primary">
            Ta kontakt gjennom en av følgende måter. Vårt team er klare til å
            hjelpe!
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
                Alltid tilgjengelig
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
                Vi svarer vanligvis innen 24 timer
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
                Tilgjengelig mandag – fredag, 09.00 – 18.00
              </p>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default function ThankYou() {
  return <ThankYouPage />;
}
