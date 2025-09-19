// Make sure this is a client component to use state and router
"use client";

import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";

// This interface defines the methods on the 'enterprise' object
interface GReCaptchaEnterpriseMethods {
  ready: (callback: () => void) => void;
  execute: (siteKey: string, options: { action: string }) => Promise<string>;
}

// This declares the global 'grecaptcha' object on the window
declare global {
  interface Window {
    grecaptcha: {
      enterprise: GReCaptchaEnterpriseMethods;
    };
  }
}

const QuotePage = (): JSX.Element => {
  const router = useRouter();
  const [step, setStep] = useState(1);
  const [isSubmitting, setIsSubmitting] = useState(false); // To prevent double clicks

  const [formData, setFormData] = useState({
    description: "",
    address: "",
    code: "",
    name: "",
    email: "",
    phone: "",
    company_website: "", // Honeypot field
  });

  const [errors, setErrors] = useState<Partial<typeof formData>>({});
  const [touched, setTouched] = useState<Partial<Record<keyof typeof formData, boolean>>>({});

  // --- Real-time Validation Logic ---
  useEffect(() => {
    const validate = () => {
      const newErrors: Partial<typeof formData> = {};
      if (touched.description && formData.description.length < 30) {
        newErrors.description = "Beskrivelsen må inneholde minst 30 tegn.";
      }
      if (touched.address && formData.address.length < 5) {
        newErrors.address = "Vennligst skriv inn en gyldig gateadresse.";
      }
      if (touched.code && !/^\d{4}$/.test(formData.code)) {
        newErrors.code = "Postnummer må bestå av 4 siffer.";
      }
      if (touched.name && formData.name.trim().split(/\s+/).length < 2) {
        newErrors.name = "Vennligst oppgi fullt navn.";
      }
      if (touched.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
        newErrors.email = "Vennligst oppgi en gyldig e-postadresse.";
      }
      if (touched.phone && !/^\d{8}$/.test(formData.phone)) {
        newErrors.phone = "Telefonnummer må bestå av 8 siffer.";
      }
      setErrors(newErrors);
    };
    validate();
  }, [formData, touched]);

  // --- Event Handlers ---
  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };
  const handleBlur = (e: React.FocusEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name } = e.target;
    setTouched((prev) => ({ ...prev, [name]: true }));
  };
  const handleNext = () => setStep((prev) => prev + 1);
  const handleBack = () => setStep((prev) => prev - 1);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isSubmitting) return; // Prevent multiple submissions
    setIsSubmitting(true);

    if (typeof window.grecaptcha === 'undefined' || typeof window.grecaptcha.enterprise === 'undefined') {
      console.error("reCAPTCHA script not loaded");
      setIsSubmitting(false);
      return;
    }

    window.grecaptcha.enterprise.ready(async () => {
      try {
        const token = await window.grecaptcha.enterprise.execute(
          process.env.NEXT_PUBLIC_RECAPTCHA_SITE_KEY!, 
          { action: 'QUOTE_SUBMIT' } // Use a specific action name
        );
        
        const submissionData = { ...formData, recaptchaToken: token };

        // --- IMPORTANT: This now goes to YOUR backend API ---
        const response = await fetch('/api/submit-quote', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(submissionData),
        });

        if (!response.ok) {
          // Handle API errors (e.g., reCAPTCHA failed, validation failed)
          const errorResult = await response.json();
          console.error("Submission failed:", errorResult.message);
          alert("An error occurred. Please try again."); // Replace with a better notification
        } else {
          // On successful API response, redirect
          router.push("/bekreftelse");
        }
      } catch (error) {
        console.error("reCAPTCHA execution or API call failed:", error);
      } finally {
        setIsSubmitting(false);
      }
    });
  };

  // --- Step Validity Checks ---
  const isStep1Valid = formData.description.length >= 30;
  const isStep2Valid = formData.address.length >= 5 && /^\d{4}$/.test(formData.code);
  const isStep3Valid =
    formData.name.trim().split(/\s+/).length >= 2 &&
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email) &&
    /^\d{8}$/.test(formData.phone);

  // --- Dynamic Input Styling ---
  const getInputClasses = (fieldName: keyof typeof formData, originalClasses: string) => {
    const baseClasses = originalClasses.replace(/border-\[\#F4F4F4\]/g, '').replace(/focus:border-\[\#212427\]/g, '');
    const hasError = touched[fieldName] && errors[fieldName];
    return `${baseClasses} ${hasError ? 'border-[#E53935]' : 'border-[#F4F4F4]'} focus:border-secondary`;
  };

  return (
    <>
      {/* Section 1: Header */}
      <div className="max-w-[1440px] mx-auto text-center mt-[93px] px-4">
        <div className="max-w-[605px] mx-auto flex flex-col gap-2 items-center">
          {/* Responsive Change -> Adjusted font size */}
          <h1 className="font-inter font-bold text-4xl lg:text-[52px] lg:leading-[62px] tracking-normal text-primary">
            Få 3 tilbud
          </h1>
          {step === 1 ? (
            <p className="font-outfit font-regular text-[16px] leading-[24px] tracking-normal text-center text-primary">
              Beskriv prosjektet kort &ndash; vi matcher deg med opptil 3 forhåndskvalifiserte taktekkere som gir deg tilbud uten forpliktelser.
            </p>
          ) : step === 2 ? (
            <p className="font-outfit font-regular text-[16px] leading-[24px] tracking-normal text-center text-primary">
              Legg inn adressen til eiendommen. Vi bruker den kun for å finne riktige taktekkere i ditt område.
            </p>
          ) : (
            <p className="font-outfit font-regular text-[16px] leading-[24px] tracking-normal text-center text-primary">
              Oppgi navn, e-post og telefon. Informasjonen deles kun med de utvalgte taktekkerne som sender deg tilbud.
            </p>
          )}
        </div>
      </div>

      <form onSubmit={handleSubmit} noValidate>
        <input type="text" name="company_website" value={formData.company_website} onChange={handleChange} className="hidden" tabIndex={-1} autoComplete="off" />

        {/* Step 1: Description */}
        {step === 1 && (
          // Responsive Change -> Added padding
          <div className="flex flex-col max-w-[612px] mx-auto justify-center mt-11 gap-[7px] px-4">
            <label htmlFor="description" className="font-outfit font-regular text-[18px] leading-[26px] tracking-normal text-primary">Beskrivelse</label>
            <textarea
              name="description"
              rows={4}
              placeholder="Kort beskrivelse av prosjektet..."
              className={getInputClasses("description", "block w-full px-4 py-[14px] border border-[#F4F4F4] rounded-lg")}
              value={formData.description}
              onChange={handleChange}
              onBlur={handleBlur}
            />
            {touched.description && errors.description && <p className="text-sm text-red-600 text-left">{errors.description}</p>}
            <p className="font-outfit font-regular text-[14px] leading-[22px] tracking-normal text-[#999999]">Trykk neste for å gå videre</p>
            <button type="button" onClick={handleNext} disabled={!isStep1Valid} className="py-4 max-w-[152px] rounded-lg bg-highlight hover:bg-hover text-white disabled:opacity-50 disabled:cursor-not-allowed">
              Neste
            </button>
          </div>
        )}

        {/* Step 2: Address */}
        {step === 2 && (
          // Responsive Change -> Added padding
          <div className="flex flex-col max-w-[612px] mx-auto justify-center mt-11 gap-[10px] px-4">
            <div className="flex flex-col gap-6">
              <div className="flex flex-col gap-[6px]">
                <label htmlFor="address" className="font-outfit font-regular text-[18px] leading-[26px] tracking-normal text-primary">Adresse</label>
                <input name="address" placeholder="Gate" className={getInputClasses("address", "block w-full px-4 py-[14px] border border-[#F4F4F4] rounded-lg")} value={formData.address} onChange={handleChange} onBlur={handleBlur} />
                {touched.address && errors.address && <p className="text-sm text-red-600 text-left">{errors.address}</p>}
              </div>
              <div>
                <input name="code" placeholder="Postnummer" className={getInputClasses("code", "block w-full px-4 py-[14px] border border-[#F4F4F4] rounded-lg")} value={formData.code} onChange={handleChange} onBlur={handleBlur} />
                {touched.code && errors.code && <p className="text-sm text-red-600 text-left">{errors.code}</p>}
              </div>
            </div>
            <p className="font-outfit font-regular text-[14px] leading-[22px] tracking-normal text-[#999999]">Trykk neste for å gå videre</p>
            <div className="flex flex-row justify-between gap-4">
              <button type="button" onClick={handleBack} className="py-4 w-full sm:w-[152px] rounded-lg bg-[#212427] hover:bg-[#424548] text-white">Tilbake</button>
              <button type="button" onClick={handleNext} disabled={!isStep2Valid} className="py-4 w-full sm:w-[152px] rounded-lg bg-highlight hover:bg-hover text-white disabled:opacity-50 disabled:cursor-not-allowed">Neste</button>
            </div>
          </div>
        )}
        
        {/* Step 3: Contact Information */}
        {step === 3 && (
          // Responsive Change -> Added padding
          <div className="flex flex-col max-w-[612px] mx-auto justify-center mt-11 gap-[7px] px-4 pb-20">
            <div className="flex flex-col gap-6">
              <div className="flex flex-col gap-[6px]">
                <label className="font-outfit font-regular text-[18px] leading-[26px] tracking-normal text-primary">Din kontaktinformasjon</label>
                <input name="name" placeholder="Fult navn" className={getInputClasses("name", "block w-full px-4 py-[14px] border border-[#F4F4F4] rounded-lg")} value={formData.name} onChange={handleChange} onBlur={handleBlur} />
                {touched.name && errors.name && <p className="text-sm text-red-600 text-left">{errors.name}</p>}
              </div>
              <div>
                <input name="email" placeholder="Epost" className={getInputClasses("email", "block w-full px-4 py-[14px] border border-[#F4F4F4] rounded-lg")} value={formData.email} onChange={handleChange} onBlur={handleBlur} />
                {touched.email && errors.email && <p className="text-sm text-red-600 text-left">{errors.email}</p>}
              </div>
              <div>
                <input name="phone" placeholder="Telefonnummer" className={getInputClasses("phone", "block w-full px-4 py-[14px] border border-[#F4F4F4] rounded-lg")} value={formData.phone} onChange={handleChange} onBlur={handleBlur} />
                {touched.phone && errors.phone && <p className="text-sm text-red-600 text-left">{errors.phone}</p>}
              </div>
            </div>
            <p className="font-outfit font-regular text-[14px] leading-[22px] tracking-normal text-primary">
              Gå videre for å godta <Link href="/vilkar-personvern" target="_blank" rel="noopener noreferrer" className="underline">vilkår og personvern</Link>
            </p>
            <div className="flex flex-row gap-4 justify-between">
              <button type="submit" disabled={!isStep3Valid} className="py-4 w-full rounded-lg bg-highlight hover:bg-hover text-white disabled:opacity-50 disabled:cursor-not-allowed">
                Kom i gang →
              </button>
            </div>
          </div>
        )}
      </form>
    </>
  );
};

export default QuotePage;