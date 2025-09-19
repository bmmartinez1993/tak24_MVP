import React from "react";
import Image from "next/image";
import Breadcrumb from "@/app/components/breadcrumb";

const Contact = (): JSX.Element => {
  const breadcrumbItems = [
    { label: "Tak24", href: "/" },
    { label: "Kontakt", href: "/kontakt" },
  ];

  return (
    <>
      {/* Breadcrumb */}
      <div className="max-w-[1250px] mx-auto px-4 sm:px-8 mt-[19px] flex flex-row gap-2">
        <Breadcrumb items={breadcrumbItems} />
      </div>

      {/* Section 1 */}
      <div className="max-w-[1440px] mx-auto text-center px-4 mt-[60px]">
        <div className="max-w-[605px] mx-auto flex flex-col gap-2 items-center">
          <h1 className="font-inter font-bold text-4xl lg:text-[52px] lg:leading-[62px] tracking-normal text-primary">
            Kontakt oss
          </h1>
          <p className="font-outfit font-regular text-[16px] leading-[24px] tracking-normal text-center text-primary">
            Trenger du mer informasjon eller ønsker du å komme i dialog med oss?
            Kontakt oss – vi hjelper både kunder og samarbeidspartnere.
          </p>
        </div>
      </div>

      {/* Section 2 - Form */}
      <div className="flex flex-col max-w-[604px] mx-auto justify-center mt-11 gap-7 px-4">
        <div className="flex flex-col gap-6">
          <div className="flex flex-col gap-[6px]">
            <label
              htmlFor="full-name"
              className="font-outfit font-regular text-[18px] leading-[26px] tracking-normal text-primary"
            >
              Fullt navn
            </label>
            <input
              name="full-name"
              placeholder="Skriv inn fullt navn"
              className="block w-full px-4 py-[14px] border border-[#F4F4F4] rounded-lg placeholder-[#21242780]
                       focus:outline-none focus:border-[#212427] transition-colors font-outfit font-regular text-[16px] leading-[24px] tracking-normal text-primary"
            />
          </div>
          <div className="flex flex-col gap-[6px]">
            <label
              htmlFor="email"
              className="font-outfit font-regular text-[18px] leading-[26px] tracking-normal text-primary"
            >
              E-post
            </label>
            <input
              name="email"
              placeholder="Skriv inn e-postadresse"
              className="block w-full px-4 py-[14px] border border-[#F4F4F4] rounded-lg placeholder-[#21242780]
                       focus:outline-none focus:border-[#212427] transition-colors font-outfit font-regular text-[16px] leading-[24px] tracking-normal text-primary"
            />
          </div>
          <div className="flex flex-col gap-[6px]">
            <label
              htmlFor="reason"
              className="font-outfit font-regular text-[18px] leading-[26px] tracking-normal text-primary"
            >
              Velg årsak
            </label>
            <div className="relative">
              <select
                name="reason"
                className="block w-full px-4 py-[14px] border border-[#F4F4F4] rounded-lg
                       focus:outline-none focus:border-[#212427] transition-colors font-outfit font-regular text-[16px] leading-[24px] tracking-normal text-primary appearance-none pr-10"
              >
                <option value="">Velg en</option>
                <option value="issue">Problemet oppsto</option>
                <option value="question">Har et spørsmål</option>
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
              className="font-outfit font-regular text-[18px] leading-[26px] tracking-normal text-primary"
            >
              Melding
            </label>
            <textarea
              name="message"
              rows={4}
              placeholder="Fortell oss om dine behov, f.eks. be om et møte …"
              className="block w-full px-4 py-[14px] border border-[#F4F4F4] rounded-lg placeholder-[#21242780]
                       focus:outline-none focus:border-[#212427] transition-colors font-outfit font-regular text-[16px] leading-[24px] tracking-normal text-primary"
            />
          </div>
          <div className="flex items-start gap-3">
            <input
              name="checkbox"
              type="checkbox"
              className="h-6 w-6 border-[#212427] rounded-[2px] mt-1 flex-shrink-0"
            />
            <label
              htmlFor="checkbox"
              className="block font-outfit font-regular text-[16px] leading-[24px] tracking-normal text-primary text-left"
            >
              Vi respekterer ditt personvern. Din informasjon vil kun bli brukt
              for å bistå med din henvendelse. Vi deler aldri dine opplysninger
              med tredjeparter.
            </label>
          </div>
        </div>
        <button className="py-4 rounded-lg bg-highlight hover:bg-hover w-full font-outfit font-regular text-[16px] leading-[20px] tracking-normal text-white">
          Send melding
        </button>
      </div>

      {/* Section 3 */}
      <div className="max-w-[1170px] mx-auto flex flex-col justify-center mt-[120px] mb-[171px] gap-11 px-4">
        <div className="flex flex-col gap-2 justify-center items-center">
          <h2 className="font-inter font-bold text-3xl lg:text-[40px] lg:leading-[48px] tracking-normal text-center text-primary">
            Trenger du hjelp?
          </h2>
          <p className="font-outfit font-regular text-[16px] leading-[24px] tracking-normal text-center text-primary">
            Ta kontakt gjennom en av følgende måter. Vårt team er klare til å
            hjelpe!
          </p>
        </div>
        {/* Responsive Change -> Stacks cards vertically on mobile, row on desktop */}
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

export default function ContactUs() {
  return <Contact />;
}
