import React from "react";
import { Button } from "../../../../components/ui/button";

export const WhyChooseUsSection = (): JSX.Element => {
  return (
    <section className="flex w-full items-center justify-between gap-8 relative">
      <div className="relative w-full max-w-[470px] h-[496px] bg-bgbg-gray-2 rounded-2xl overflow-hidden">
        <img
          className="w-full h-full object-cover"
          alt="Image"
          src="/image-117-1.png"
        />
      </div>

      <div className="flex flex-col w-full max-w-[598px] items-start justify-center gap-8 relative">
        <div className="flex flex-col items-start gap-3 relative w-full">
          <h2 className="w-full font-header-h2 font-[number:var(--header-h2-font-weight)] text-[#212427] text-[length:var(--header-h2-font-size)] tracking-[var(--header-h2-letter-spacing)] leading-[var(--header-h2-line-height)] [font-style:var(--header-h2-font-style)]">
            Vår løsning
          </h2>

          <p className="w-full font-medium-regular font-[number:var(--medium-regular-font-weight)] text-[#212427] text-[length:var(--medium-regular-font-size)] tracking-[var(--medium-regular-letter-spacing)] leading-[var(--medium-regular-line-height)] [font-style:var(--medium-regular-font-style)]">
            Via Tak24 blir du matchet med opptil tre forhåndsgodkjente
            taktekkere – basert på ditt prosjekt, geografisk område og type
            arbeid. Du slipper å lete, kontakte og følge opp – vi gjør det for
            deg.
            <br />
            <br />
            Vi bistår privatpersoner, borettslag, sameier og næringskunder med å
            finne riktig taktekker til både små og store oppdrag. Enten det er
            nytt tak, etterisolering, membran, beslag eller taksikring – vi har
            kvalifiserte partnere i store deler av Norge.
          </p>
        </div>

        <Button className="h-auto px-5 py-4 bg-[#212427] text-bgwhite rounded-lg font-button-16px font-[number:var(--button-16px-font-weight)] text-[length:var(--button-16px-font-size)] tracking-[var(--button-16px-letter-spacing)] leading-[var(--button-16px-line-height)] [font-style:var(--button-16px-font-style)] hover:bg-[#212427]/90">
          Les mer
        </Button>
      </div>
    </section>
  );
};
