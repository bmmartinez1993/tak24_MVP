// Make sure this is a client component to use state and router
"use client";

import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { GoogleReCaptchaProvider, useGoogleReCaptcha } from "react-google-recaptcha-v3";

// --- Main Component Wrapped in reCAPTCHA Provider ---
// The final export is at the bottom of the file
const QuotePageWithRecaptcha = () => (
  // You must add your reCAPTCHA site key to your .env.local file
  <GoogleReCaptchaProvider reCaptchaKey={process.env.NEXT_PUBLIC_RECAPTCHA_SITE_KEY!}>
    <QuotePage />
  </GoogleReCaptchaProvider>
);

const QuotePage = (): JSX.Element => {
  const router = useRouter();
  const { executeRecaptcha } = useGoogleReCaptcha();
  const [step, setStep] = useState(1);

  const [formData, setFormData] = useState({
    description: "",
    address: "",
    code: "",
    name: "",
    email: "",
    phone: "",
    company_website: "", // Honeypot field for anti-spam
  });

  const [errors, setErrors] = useState<Partial<typeof formData>>({});
  const [touched, setTouched] = useState<Partial<Record<keyof typeof formData, boolean>>>({});

  // --- Real-time Validation Logic ---
  useEffect(() => {
    const validate = () => {
      const newErrors: Partial<typeof formData> = {};

      // Step 1 Validation
      if (touched.description && formData.description.length < 30) {
        newErrors.description = "Beskrivelsen må inneholde minst 30 tegn.";
      }

      // Step 2 Validation
      if (touched.address && formData.address.length < 5) {
        newErrors.address = "Vennligst skriv inn en gyldig gateadresse.";
      }
      if (touched.code && !/^\d{4}$/.test(formData.code)) {
        newErrors.code = "Postnummer må bestå av 4 siffer.";
      }

      // Step 3 Validation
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
    if (!executeRecaptcha) {
      console.error("reCAPTCHA not ready");
      return;
    }

    const token = await executeRecaptcha("quote_form_submit");
    
    // Your API will handle all the advanced anti-spam checks
    const submissionData = { ...formData, recaptchaToken: token };
    
    console.log("Form Data Submitted for API processing:", submissionData);
    // TODO: Send 'submissionData' to your API.
    // The API should verify the honeypot, token, and other anti-spam rules.
    
    // On successful API response:
    router.push("/bekreftelse");
  };

  // --- Step Validity & Button States ---
  const isStep1Valid = formData.description.length >= 30;
  const isStep2Valid = formData.address.length >= 5 && /^\d{4}$/.test(formData.code);
  const isStep3Valid =
    formData.name.trim().split(/\s+/).length >= 2 &&
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email) &&
    /^\d{8}$/.test(formData.phone);
    
  // --- Helper for Dynamic Input Styling ---
  const getInputClasses = (fieldName: keyof typeof formData, originalClasses: string) => {
    // Remove original focus and border classes to replace them
    const baseClasses = originalClasses
      .replace(/border-\[\#F4F4F4\]/g, '')
      .replace(/focus:border-\[\#212427\]/g, '');

    const hasError = touched[fieldName] && errors[fieldName];
    const errorClasses = "border-[#E53935]";
    const normalClasses = "border-[#F4F4F4]";
    const focusClasses = "focus:border-[#00C389]";

    return `${baseClasses} ${hasError ? errorClasses : normalClasses} ${focusClasses}`;
  };

  return (
    <>
      {/* Section 1: Always visible (Original styles preserved) */}
      <div className="max-w-[1440px] mx-auto text-center mt-[93px]">
        {/* ... (Header content is unchanged, as per your original file) ... */}
      </div>
      
      <form onSubmit={handleSubmit} noValidate>
        {/* HONEYPOT FIELD (for anti-spam) */}
        <input
          type="text"
          name="company_website"
          value={formData.company_website}
          onChange={handleChange}
          className="hidden"
          tabIndex={-1}
          autoComplete="off"
        />

        {/* Step 1: Description */}
        {step === 1 && (
          <div className="flex flex-col max-w-[612px] mx-auto justify-center mt-11 gap-[7px]">
            <label htmlFor="description" className="font-outfit font-regular text-[18px] leading-[26px] tracking-normal text-primary">
              Beskrivelse
            </label>
            <textarea
              name="description"
              rows={4}
              placeholder="Kort beskrivelse av prosjektet..."
              className={getInputClasses("description", "block w-full px-4 py-[14px] border border-[#F4F4F4] rounded-lg placeholder-[#21242780] focus:outline-none focus:border-[#212427] transition-colors")}
              value={formData.description}
              onChange={handleChange}
              onBlur={handleBlur}
            />
            {/* Error message appears here */}
            {touched.description && errors.description && <p className="text-sm text-red-600">{errors.description}</p>}
            <p className="font-outfit font-regular text-[14px] leading-[22px] tracking-normal text-[#999999]">Trykk neste for å gå videre</p>
            <button type="button" onClick={handleNext} disabled={!isStep1Valid} className="py-4 max-w-[152px] rounded-lg bg-highlight hover:bg-hover text-white disabled:opacity-50 disabled:cursor-not-allowed">
              Neste
            </button>
          </div>
        )}

        {/* Step 2: Address */}
        {step === 2 && (
          <div className="flex flex-col max-w-[612px] mx-auto justify-center mt-11 gap-[10px]">
            <div className="flex flex-col gap-6">
              <div className="flex flex-col gap-[6px]">
                <label htmlFor="address" className="font-outfit font-regular text-[18px] leading-[26px] tracking-normal text-primary">
                  Adresse
                </label>
                <input name="address" placeholder="Gate" className={getInputClasses("address", "block w-full px-4 py-[14px] border border-[#F4F4F4] rounded-lg")} value={formData.address} onChange={handleChange} onBlur={handleBlur} />
                {touched.address && errors.address && <p className="text-sm text-red-600">{errors.address}</p>}
              </div>
              <div>
                <input name="code" placeholder="Postnummer" className={getInputClasses("code", "block w-full px-4 py-[14px] border border-[#F4F4F4] rounded-lg")} value={formData.code} onChange={handleChange} onBlur={handleBlur} />
                {touched.code && errors.code && <p className="text-sm text-red-600">{errors.code}</p>}
              </div>
            </div>
            <p className="font-outfit font-regular text-[14px] leading-[22px] tracking-normal text-[#999999]">Trykk neste for å gå videre</p>
            <div className="flex flex-row justify-between">
              <button type="button" onClick={handleBack} className="py-4 w-[152px] rounded-lg bg-[#212427] hover:bg-[#424548] text-white">
                Tilbake
              </button>
              <button type="button" onClick={handleNext} disabled={!isStep2Valid} className="py-4 w-[152px] rounded-lg bg-highlight hover:bg-hover text-white disabled:opacity-50 disabled:cursor-not-allowed">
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
                <label className="font-outfit font-regular text-[18px] leading-[26px] tracking-normal text-primary">
                  Din kontaktinformasjon
                </label>
                <input name="name" placeholder="Fult navn" className={getInputClasses("name", "block w-full px-4 py-[14px] border border-[#F4F4F4] rounded-lg")} value={formData.name} onChange={handleChange} onBlur={handleBlur} />
                {touched.name && errors.name && <p className="text-sm text-red-600">{errors.name}</p>}
              </div>
              <input name="email" placeholder="Epost" className={getInputClasses("email", "block w-full px-4 py-[14px] border border-[#F4F4F4] rounded-lg")} value={formData.email} onChange={handleChange} onBlur={handleBlur} />
              {touched.email && errors.email && <p className="text-sm text-red-600">{errors.email}</p>}
              <input name="phone" placeholder="Telefonnummer" className={getInputClasses("phone", "block w-full px-4 py-[14px] border border-[#F4F4F4] rounded-lg")} value={formData.phone} onChange={handleChange} onBlur={handleBlur} />
              {touched.phone && errors.phone && <p className="text-sm text-red-600">{errors.phone}</p>}
            </div>
            <p className="font-outfit font-regular text-[14px] leading-[22px] tracking-normal text-primary">
              Gå videre for å godta <Link href="https://tak24.vercel.app/policy" target="_blank" rel="noopener noreferrer" className="underline">vilkår og personvern</Link>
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


// The final component exported is the one wrapped in the provider
export default QuotePageWithRecaptcha;