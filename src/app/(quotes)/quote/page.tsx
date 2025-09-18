// Make sure this is a client component to use state and router
"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";

const QuotePage = (): JSX.Element => {
  const router = useRouter();
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    description: "",
    address: "",
    code: "",
    name: "",
    email: "",
    phone: "",
  });

  // Handle input changes
  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  // Go to the next step
  const handleNext = () => setStep((prev) => prev + 1);

  // Go to the previous step
  const handleBack = () => setStep((prev) => prev - 1);

  // Handle final submission and redirect
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Here you would typically send the formData to your API
    console.log("Form Data Submitted:", formData);
    router.push("/thankyou-client");
  };

  return (
    <>
      {/* Section 1: Always visible */}
      <div className="max-w-[1440px] mx-auto text-center mt-[93px]">
        <div className="max-w-[605px] mx-auto flex flex-col gap-2 items-center">
          <h1 className="font-inter font-bold text-[52px] leading-[62px] tracking-normal text-[#212427]">
            Få 3 tilbud
          </h1>
          {
            step === 1 ? (          
            <p className="font-outfit font-regular text-[16px] leading-[24px] tracking-normal text-center text-[#212427]">
              Beskriv prosjektet kort &ndash; vi matcher deg med opptil 3 forhåndskvalifiserte taktekkere som gir deg tilbud uten forpliktelser.
            </p>) : 
            step === 2 ? (
            <p className="font-outfit font-regular text-[16px] leading-[24px] tracking-normal text-center text-[#212427]">
              Legg inn adressen til eiendommen. Vi bruker den kun for å finne riktige taktekkere i ditt område.
            </p>) :
            <p className="font-outfit font-regular text-[16px] leading-[24px] tracking-normal text-center text-[#212427]">
              Oppgi navn, e-post og telefon. Informasjonen deles kun med de utvalgte taktekkerne som sender deg tilbud.
            </p>
          }
        </div>
      </div>
      
      <form onSubmit={handleSubmit}>
        {/* Step 1: Description */}
        {step === 1 && (
          <div className="flex flex-col max-w-[612px] mx-auto justify-center mt-11 gap-[7px]">
            <label htmlFor="description" className="font-outfit font-regular text-[18px] leading-[26px] tracking-normal text-[#212427]">
              Beskrivelse
            </label>
            <textarea
              name="description"
              rows={4}
              placeholder="Kort beskrivelse av prosjektet..."
              className="block w-full px-4 py-[14px] border border-[#F4F4F4] rounded-lg placeholder-[#21242780] focus:outline-none focus:border-[#212427] transition-colors"
              value={formData.description}
              onChange={handleChange}
            />
            <p className="font-outfit font-regular text-[14px] leading-[22px] tracking-normal text-[#999999]">Trykk neste for å gå videre</p>
            <button type="button" onClick={handleNext} className="py-4 max-w-[152px] rounded-lg bg-[#12B981] text-white">
              Neste
            </button>
          </div>
        )}

        {/* Step 2: Address */}
        {step === 2 && (
          <div className="flex flex-col max-w-[612px] mx-auto justify-center mt-11 gap-[10px]">
            <div className="flex flex-col gap-6">
              <div className="flex flex-col gap-[6px]">
                <label htmlFor="address" className="font-outfit font-regular text-[18px] leading-[26px] tracking-normal text-[#212427]">
                  Adresse
                </label>
                <input name="address" placeholder="Gate" className="block w-full px-4 py-[14px] border border-[#F4F4F4] rounded-lg" value={formData.address} onChange={handleChange} />
              </div>
              <input name="code" placeholder="Postnummer" className="block w-full px-4 py-[14px] border border-[#F4F4F4] rounded-lg" value={formData.code} onChange={handleChange} />
            </div>
            <p className="font-outfit font-regular text-[14px] leading-[22px] tracking-normal text-[#999999]">Trykk neste for å gå videre</p>
            <div className="flex flex-row justify-between">
              <button type="button" onClick={handleBack} className="py-4 w-[152px] rounded-lg bg-[#212427] text-white">
                Tilbake
              </button>
              <button type="button" onClick={handleNext} className="py-4 w-[152px] rounded-lg bg-[#12B981] text-white">
                Neste
              </button>
            </div>
          </div>
        )}

        {/* Step 3: Contact Information */}
        {step === 3 && (
          <div className="flex flex-col max-w-[612px] mx-auto justify-center mt-11 gap-[7px]">
            <div className="flex flex-col gap-6">
              <div className="flex flex-col gap-[6px]">
                <label className="font-outfit font-regular text-[18px] leading-[26px] tracking-normal text-[#212427]">
                  Din kontaktinformasjon
                </label>
                <input name="name" placeholder="Fult navn" className="block w-full px-4 py-[14px] border border-[#F4F4F4] rounded-lg" value={formData.name} onChange={handleChange} />
              </div>
              <input name="email" placeholder="Epost" className="block w-full px-4 py-[14px] border border-[#F4F4F4] rounded-lg" value={formData.email} onChange={handleChange} />
              <input name="phone" placeholder="Telefonnummer" className="block w-full px-4 py-[14px] border border-[#F4F4F4] rounded-lg" value={formData.phone} onChange={handleChange} />
            </div>
            <p className="font-outfit font-regular text-[14px] leading-[22px] tracking-normal text-[#212427]">Gå videre for å godta <span className="underline">vilkår og personvern</span></p>
            <div className="flex flex-row gap-4 justify-between">
               <button type="button" onClick={handleBack} className="py-4 w-[152px] rounded-lg bg-[#212427] text-white">
                Tilbake
              </button>
              <button type="submit" className="py-4 w-full rounded-lg bg-[#12B981] text-white">
                Kom i gang →
              </button>
            </div>
          </div>
        )}
      </form>
    </>
  );
};

export default function Quotes() {
  return <QuotePage />;
}