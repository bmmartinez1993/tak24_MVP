import React from "react";
import Image from "next/image";

const ThankYouPage = (): JSX.Element => {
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
          Partnere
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
      <div className="max-w-[778px] mx-auto flex flex-col gap-2 items-center">
        <h1 className="font-inter font-bold text-[52px] leading-[62px] tracking-normal text-[#212427] text-center">
          Takk for søknaden!
        </h1>
        <p className="font-outfit font-regular text-[18px] leading-[26px] tracking-normal text-[#212427] text-center">
          Vi har mottatt søknaden din og begynner vurderingen umiddelbart.
          <br />
          Dersom alt ser bra ut, vil du snart motta en samarbeidskontrakt for
          signering.
        </p>
      </div>

      {/* Section 2 */}
      <div className="flex flex-col justify-center items-center mt-[49px]">
        <p className="max-w-[1170px] mx-auto font-outfit font-regular text-[18px] leading-[26px] tracking-normal text-center text-[#212427]">
          Som partner hos Tak24 får du tilgang til kvalifiserte
          kundehenvendelser, økt synlighet og et system som lar deg bruke tiden
          på det du gjør best &ndash; selve jobben.
        </p>
        <div className="mt-11 max-w-[1170px] flex flex-row gap-6">
          <div className="flex flex-col justify-between flex-1 px-5 py-10 rounded-[16px] border border-[#F4F4F4] bg-white">
            <div className="flex flex-col items-center gap-8">
              <Image
                src="/images/location.svg"
                alt="Location"
                width={60}
                height={60}
              />
              <div className="flex flex-col gap-[11px]">
                <h4 className="font-inter font-bold text-[24px] leading-[34px] tracking-normal text-center text-[#212427]">
                  Økt synlighet
                </h4>
                <p className="font-outfit font-regular text-[16px] leading-[24px] tracking-normal text-center text-[#212427]">
                  Vi viser frem din bedrift der kundene allerede søker etter
                  hjelp med tak. Du får eksponering mot relevante prosjekter
                  &ndash; uten å bruke tid på irrelevante eller kalde leads.
                </p>
              </div>
            </div>
          </div>
          <div className="flex flex-col justify-between flex-1 px-5 py-10 rounded-[16px] border border-[#F4F4F4] bg-white">
            <div className="flex flex-col items-center gap-8">
              <Image src="/images/chat.svg" alt="Chat" width={60} height={60} />
              <div className="flex flex-col gap-[11px]">
                <h4 className="font-inter font-bold text-[24px] leading-[34px] tracking-normal text-center text-[#212427]">
                  Kundehenvendelser
                </h4>
                <p className="font-outfit font-regular text-[16px] leading-[24px] tracking-normal text-center text-[#212427]">
                  Du får tilgang til nye henvendelser basert på geografi og
                  tjenester du tilbyr. Vi tar oss av markedsføring og matching
                  &ndash; du fokuserer på jobben og tilbudene.
                </p>
              </div>
            </div>
          </div>
          <div className="flex flex-col justify-between flex-1 px-5 py-10 rounded-[16px] border border-[#F4F4F4] bg-white">
            <div className="flex flex-col items-center gap-8">
              <Image
                src="/images/shield.svg"
                alt="Shield"
                width={60}
                height={60}
              />
              <div className="flex flex-col gap-[11px]">
                <h4 className="font-inter font-bold text-[24px] leading-[34px] tracking-normal text-center text-[#212427]">
                  Tillit & troverdighet
                </h4>
                <p className="font-outfit font-regular text-[16px] leading-[24px] tracking-normal text-center text-[#212427]">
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
      <Image
        src="/images/thankyou.svg"
        alt="Thank you customer"
        width={501}
        height={501}
        className="mx-auto mt-12"
      />

      {/* Section 4 */}
      <div className="mt-[117px] flex flex-col gap-11 max-w-[1170px] mx-auto mb-[212px]">
        <div className="flex flex-col gap-2">
          <h2 className="font-inter font-bold text-[40px] leading-[48px] tracking-normal text-center text-[#212427]">Trenger du hjelp?</h2>
          <p className="font-outfit font-regular text-[16px] leading-[24p] tracking-normal text-center text-[#212427]">Ta kontakt gjennom en av følgende måter. Vårt team er klare til å hjelpe!</p>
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
                Alltid tilgjengelig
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
                Vi svarer vanligvis innen 24 timer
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
                Tilgjengelig mandag &ndash; fredag, 09.00 &ndash; 18.00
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
