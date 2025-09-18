import React from "react";
import Image from "next/image";

const Contact = (): JSX.Element => {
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
          Kontakt
        </label>
      </div>

      {/* Section 1 */}
      <div className="max-w-[1440px] mx-auto text-center px-4 mt-[60px]">
        <div className="max-w-[605px] mx-auto flex flex-col gap-2 items-center">
          <h1 className="font-inter font-bold text-[52px] leading-[62px] tracking-normal text-[#212427]">
            Kontakt oss
          </h1>
          <p className="font-outfit font-regular text-[16px] leading-[24px] tracking-normal text-center text-[#212427]">
            Trenger du mer informasjon eller ønsker du å komme i dialog med oss?
            Kontakt oss &ndash; vi hjelper både kunder og samarbeidspartnere.
          </p>
        </div>
      </div>

      {/* Section 2 */}
      <div className="flex flex-col max-w-[604px] mx-auto justify-center mt-11 gap-7">
        <div className="flex flex-col gap-6">
          <div className="flex flex-col gap-[6px]">
            <label
              htmlFor="full-name"
              className="font-outfit font-regular text-[18px] leading-[26px] tracking-normal text-[#212427]"
            >
              Fullt navn
            </label>
            <input
              name="full-name"
              placeholder="Skriv inn fullt navn"
              className="block w-full px-4 py-[14px] border border-[#F4F4F4] rounded-lg placeholder-[#21242780]
                   focus:outline-none focus:border-[#212427] transition-colors font-outfit font-regular text-[16px] leading-[24px] tracking-normal text-[#212427]"
            />
          </div>
          <div className="flex flex-col gap-[6px]">
            <label
              htmlFor="email"
              className="font-outfit font-regular text-[18px] leading-[26px] tracking-normal text-[#212427]"
            >
              E-post
            </label>
            <input
              name="email"
              placeholder="Skriv inn e-postadresse"
              className="block w-full px-4 py-[14px] border border-[#F4F4F4] rounded-lg placeholder-[#21242780]
                   focus:outline-none focus:border-[#212427] transition-colors font-outfit font-regular text-[16px] leading-[24px] tracking-normal text-[#212427]"
            />
          </div>
          <div className="flex flex-col gap-[6px]">
            <label
              htmlFor="reason"
              className="font-outfit font-regular text-[18px] leading-[26px] tracking-normal text-[#212427]"
            >
              Velg årsak
            </label>
            <div className="relative">
              <select
                name="reason"
                className="block w-full px-4 py-[14px] border border-[#F4F4F4] rounded-lg
                   focus:outline-none focus:border-[#212427] transition-colors font-outfit font-regular text-[16px] leading-[24px] tracking-normal text-[#212427] appearance-none pr-10"
              >
                <option key="" value="">
                  Velg en
                </option>
                <option key="issue" value="issue">
                  Problemet oppsto
                </option>
                <option key="question" value="question">
                  Har et spørsmål
                </option>
              </select>
              <div className="pointer-events-none absolute inset-y-0 right-4 flex items-center text-gray-700">
                <Image
                  src="/images/dropdown.svg"
                  alt="Dropdown Arrow"
                  width={20}
                  height={20}
                />
              </div>
            </div>
          </div>
          <div className="flex flex-col gap-[6px]">
            <label
              htmlFor="message"
              className="font-outfit font-regular text-[18px] leading-[26px] tracking-normal text-[#212427]"
            >
              Melding
            </label>
            <textarea
              name="message"
              rows={4}
              placeholder="Fortell oss om dine behov, f.eks. be om et møte …"
              className="block w-full px-4 py-[14px] border border-[#F4F4F4] rounded-lg placeholder-[#21242780]
                   focus:outline-none focus:border-[#212427] transition-colors font-outfit font-regular text-[16px] leading-[24px] tracking-normal text-[#212427]"
            />
          </div>
          <div className="flex items-center">
            <input
              name="checkbox"
              type="checkbox"
              className="h-6 w-6 border-[#212427] rounded-[2px]"
            />
            <label
              htmlFor="checkbox"
              className="ml-3 block font-outfit font-regular text-[16px] leading-[24px] tracking-normal text-[#212427]"
            >
              Vi respekterer ditt personvern. Din informasjon vil kun bli brukt
              for å bistå med din henvendelse. Vi deler aldri dine opplysninger
              med tredjeparter.
            </label>
          </div>
        </div>
        <button className="py-4 rounded-lg bg-[#12B981] w-full font-outfit font-regular text-[16px] leading-[20px] tracking-normal text-white">
          Send melding
        </button>
      </div>

      {/* Section 3 */}
      <div className="max-w-[1170px] mx-auto flex flex-col justify-center mt-[120px] mb-[171px] gap-11">
        <div className="flex flex-col gap-2 justify-center items-center">
          <h2 className="font-inter font-bold text-[40px] leading-[48px] tracking-normal text-center text-[#212427]">
            Trenger du hjelp?
          </h2>
          <p className="font-outfit font-regular text-[16px] leading-[24px] tracking-normal text-center text-[#212427]">
            Ta kontakt gjennom en av følgende måter. Vårt team er klare til å
            hjelpe!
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

export default function ContactUs() {
  return <Contact />;
}
