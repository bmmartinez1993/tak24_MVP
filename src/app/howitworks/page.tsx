import React from "react";
import Image from "next/image";

const HowItWorks = (): JSX.Element => {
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
          Slik fungerer det
        </label>
      </div>

      {/* Section 1 */}
      <div className="max-w-[1440px] mx-auto text-center px-4 mt-[60px]">
        <div className="max-w-[719px] mx-auto flex flex-col gap-2 items-center">
          <h1 className="font-inter font-bold text-[52px] leading-[62px] tracking-normal text-[#212427]">
            Slik fungerer Tak24
          </h1>
          <h5 className="font-inter font-bold text-[20px] leading-[28px] tracking-normal text-center text-[#212427]">
            Enkel, trygg og gratis vei til riktig taktekker
          </h5>
          <p className="font-outfit font-regular text-[18px] leading-[26px] tracking-normal text-[#212427]">
            Vi gjør det lett å få hjelp med taket. Du beskriver jobben &ndash;
            vi kobler deg med opptil tre kvalitetssikrede taktekkere som
            konkurrerer om å gi deg det beste tilbudet.
          </p>
        </div>
      </div>

      {/* Section 2 */}
      <Image
        src="/images/how-it-works.png"
        alt="How it works"
        width={1070}
        height={447}
        className="mx-auto mt-[92px]"
      />

      {/* Section 3 */}
      <div className="flex flex-col max-w-[1170px] mx-auto justify-center items-center mt-[120px]">
        <div className="mt-9 flex flex-col gap-2">
          <h2 className="font-inter font-bold text-[40px] leading-[48px] tracking-normal text-center text-[#212427]">
            Tre steg til et nytt tak
          </h2>
          <p className="font-outfit font-regular text-[18px] leading-[26px] tracking-normal text-center text-[#212427]">
            Beskriv jobben &ndash; få tilbud &ndash; velg selv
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
                  <h3 className="font-inter font-bold text-[32px] leading-[40px] tracking-normale text-[#212427]">
                    Beskriv takjobben du trenger hjelp til
                  </h3>
                  <p className="font-outfit font-regular text-[18px] leading-[26px] tracking-normal text-[#212427]">
                    Fyll ut et enkelt skjema med informasjon om taket ditt
                    &ndash; det tar under 1 minutt.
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
                    <p className="font-outfit font-regular max-w-[411px] text-[16px] leading-[24px] tracking-normal text-[#212427]">
                      <span className="font-semibold">
                        Forklar behovet ditt:
                      </span>{" "}
                      nytt tak, lekkasje, renovering eller annet
                    </p>
                  </div>
                  <div className="flex flex-row gap-2 items-start">
                    <Image
                      src="/images/circle-fill.svg"
                      alt="Circle"
                      width={20}
                      height={23}
                    />
                    <p className="font-outfit font-regular text-[16px] leading-[24px] tracking-normal text-[#212427]">
                      <span className="font-semibold">
                        Brukervennlig skjema:
                      </span>{" "}
                      ingen teknisk kunnskap nødvendig
                    </p>
                  </div>
                  <div className="flex flex-row gap-2 items-start">
                    <Image
                      src="/images/circle-fill.svg"
                      alt="Circle"
                      width={20}
                      height={23}
                    />
                    <p className="font-outfit font-regular text-[16px] leading-[24px] tracking-normal text-[#212427]">
                      <span className="font-semibold">
                        Gratis og uforpliktende:
                      </span>{" "}
                      ingen kostnad eller binding
                    </p>
                  </div>
                </div>
                <button className="w-fit rounded-lg border border-[#F4F4F4] px-5 py-4 bg-white">
                  Få 3 tilbud
                </button>
              </div>
            </div>
            <Image
              src="/images/how1.svg"
              alt="How it works 1"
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
                  <h3 className="font-inter font-bold text-[32px] leading-[40px] tracking-normale text-[#212427]">
                    Bli kontaktet av opptil 3 godkjente taktekkere
                  </h3>
                  <p className="font-outfit font-regular text-[18px] leading-[26px] tracking-normal text-[#212427]">
                    Vi matcher deg med taktekkere som har riktig erfaring og kapasitet i ditt område. De kontakter deg direkte for befaring.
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
                    <p className="font-outfit font-regular max-w-[411px] text-[16px] leading-[24px] tracking-normal text-[#212427]">
                      <span className="font-semibold">
                        Kun forhåndsgodkjente taktekkere:
                      </span>{" "}
                      vi sjekker erfaring, referanser og godkjenninger
                    </p>
                  </div>
                  <div className="flex flex-row gap-2 items-start">
                    <Image
                      src="/images/circle-fill.svg"
                      alt="Circle"
                      width={20}
                      height={23}
                    />
                    <p className="font-outfit font-regular text-[16px] leading-[24px] tracking-normal text-[#212427]">
                      <span className="font-semibold">
                        Direkte kontakt for befaring:
                      </span>{" "}
                      rask oppfølging og personlig kommunikasjon
                    </p>
                  </div>
                  <div className="flex flex-row gap-2 items-start">
                    <Image
                      src="/images/circle-fill.svg"
                      alt="Circle"
                      width={20}
                      height={23}
                    />
                    <p className="font-outfit font-regular text-[16px] leading-[24px] tracking-normal text-[#212427]">
                      <span className="font-semibold">
                        Du slipper å lete selv:
                      </span>{" "}
                      vi gjør jobben for deg
                    </p>
                  </div>
                </div>
                <button className="w-fit rounded-lg border border-[#F4F4F4] px-5 py-4 bg-white">
                  Få 3 tilbud
                </button>
              </div>
            </div>
            <Image
              src="/images/how2.svg"
              alt="How it works 2"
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
                  <h3 className="font-inter font-bold text-[32px] leading-[40px] tracking-normale text-[#212427]">
                    Sammenlign tilbud &ndash; og velg det som passer best
                  </h3>
                  <p className="font-outfit font-regular text-[18px] leading-[26px] tracking-normal text-[#212427]">
                    Taktekkere konkurrerer om å vinne deg som kunde. Du sammenligner pris, erfaring og tilgjengelighet &ndash; og velger når du er klar.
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
                    <p className="font-outfit font-regular max-w-[411px] text-[16px] leading-[24px] tracking-normal text-[#212427]">
                      <span className="font-semibold">
                        Sammenlign pris og kvalitet:
                      </span>{" "}
                      få full oversikt før du bestemmer deg
                    </p>
                  </div>
                  <div className="flex flex-row gap-2 items-start">
                    <Image
                      src="/images/circle-fill.svg"
                      alt="Circle"
                      width={20}
                      height={23}
                    />
                    <p className="font-outfit font-regular text-[16px] leading-[24px] tracking-normal text-[#212427]">
                      <span className="font-semibold">
                        Velg det beste tilbudet:
                      </span>{" "}
                      Velg den du liker best – eller takke nei til alle
                    </p>
                  </div>
                  <div className="flex flex-row gap-2 items-start">
                    <Image
                      src="/images/circle-fill.svg"
                      alt="Circle"
                      width={20}
                      height={23}
                    />
                    <p className="font-outfit font-regular text-[16px] leading-[24px] tracking-normal text-[#212427]">
                      <span className="font-semibold">
                        Trygt og enkelt:
                      </span>{" "}
                      du beholder full kontroll hele veien
                    </p>
                  </div>
                </div>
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
            Slik fungerer det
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
                  Hva koster det å bruke Tak24?
                </p>
                <Image
                  src="/images/minus.svg"
                  alt="Minus"
                  width={24}
                  height={24}
                />
              </div>
              <p className="font-inter font-regular text-[14px] leading-[22px] tracking-normal text-[#212427]">
                Det er helt gratis og uforpliktende å bruke Tak24. Du betaler
                ingenting for å motta tilbud fra godkjente taktekkere.
              </p>
            </div>
            <div className="max-w-[670px] w-full pb-5 border-b border-[#E9E9E9] flex flex-col gap-2">
              <div className="flex flex-row justify-between items-center">
                <p className="font-inter font-bold text-[20px] leading-[32px] tracking-normal text-[#212427]">
                  Hvordan velger dere hvilke taktekkere jeg får tilbud fra?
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
                  Er taktekkerne kvalitetssikret?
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
            <div className="max-w-[670px] w-full pb-5 border-b border-[#E9E9E9] flex flex-col gap-2">
              <div className="flex flex-row justify-between items-center">
                <p className="font-inter font-bold text-[20px] leading-[32px] tracking-normal text-[#212427]">
                  Er jeg forpliktet til å takke ja til et tilbud?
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

export default function HowItWork() {
  return <HowItWorks />;
}
