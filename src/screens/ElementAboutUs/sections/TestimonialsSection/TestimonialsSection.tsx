import { CheckIcon } from "lucide-react";
import React from "react";

const values = [
  {
    title: "Kvalitet først",
    description:
      "Vi samarbeider kun med taktekkere vi har kontrollert for fagbrev, referanser og økonomi. Du får kun tilbud fra aktører som faktisk holder mål – hver gang.",
  },
  {
    title: "Uavhengighet",
    description:
      "Tak24 er nøytral og uavhengig. Vi løfter frem de beste alternativene – men lar deg velge selv, basert på fakta og vurderinger.",
  },
  {
    title: "Forenkling:",
    description:
      "Takprosjekter kan virke komplekse. Vi gjør dem enklere – med klare forklaringer på materialvalg, pris og prosess. Gjennom artikler og guider hjelper vi deg å forstå hva du kjøper, og hvorfor det koster det det gjør.",
  },
  {
    title: "Effektivitet:",
    description:
      "Vi sparer deg for tid. I stedet for å lete blant tilfeldige firmaer, får du relevante taktekkere som er klare for jobben – og tilbudene rett i innboksen.",
  },
];

export const TestimonialsSection = (): JSX.Element => {
  return (
    <section className="flex w-full items-center gap-[71px] relative">
      <div className="flex w-[566px] items-start relative">
        <div className="relative self-stretch w-[45px] h-10 bg-bgbg-gray-1" />

        <div className="flex flex-col items-start justify-center gap-8 relative flex-1 grow">
          <div className="flex flex-col items-start gap-3 relative self-stretch w-full flex-[0_0_auto]">
            <h2 className="relative self-stretch mt-[-1.00px] font-header-h3 font-[number:var(--header-h3-font-weight)] text-[#212427] text-[length:var(--header-h3-font-size)] tracking-[var(--header-h3-letter-spacing)] leading-[var(--header-h3-line-height)] [font-style:var(--header-h3-font-style)]">
              Våre verdier
            </h2>

            <p className="relative self-stretch font-medium-regular font-[number:var(--medium-regular-font-weight)] text-[#212427] text-[length:var(--medium-regular-font-size)] tracking-[var(--medium-regular-letter-spacing)] leading-[var(--medium-regular-line-height)] [font-style:var(--medium-regular-font-style)]">
              Hos Tak24 jobber vi for å gjøre tak enklere å forstå – og tryggere
              å gjennomføre.
            </p>
          </div>

          <div className="flex flex-col items-start gap-3 relative self-stretch w-full flex-[0_0_auto]">
            {values.map((value, index) => (
              <div
                key={index}
                className="flex items-start gap-2 relative self-stretch w-full flex-[0_0_auto]"
              >
                <div className="inline-flex items-center gap-2.5 pt-[3px] pb-0 px-0 relative flex-[0_0_auto]">
                  <CheckIcon className="relative w-5 h-5 text-green-500" />
                </div>

                <div className="relative flex-1 mt-[-1.00px] [font-family:'Outfit',Helvetica] font-normal text-[#212427] text-lg tracking-[0] leading-[18px]">
                  <span className="font-[number:var(--medium-semi-bold-font-weight)] leading-[var(--medium-semi-bold-line-height)] font-medium-semi-bold [font-style:var(--medium-semi-bold-font-style)] tracking-[var(--medium-semi-bold-letter-spacing)] text-[length:var(--medium-semi-bold-font-size)]">
                    {value.title}
                    {!value.title.endsWith(":") && <br />}
                  </span>

                  <span className="leading-[var(--medium-regular-line-height)] font-medium-regular [font-style:var(--medium-regular-font-style)] font-[number:var(--medium-regular-font-weight)] tracking-[var(--medium-regular-letter-spacing)] text-[length:var(--medium-regular-font-size)]">
                    {value.title.endsWith(":") && <br />}
                    {value.description}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="relative w-[470px] h-[496px] bg-bgbg-gray-2 rounded-2xl overflow-hidden">
        <img
          className="absolute w-[470px] h-[496px] top-0 left-0 object-cover"
          alt="Image"
          src="/image-117-1.png"
        />
      </div>
    </section>
  );
};
