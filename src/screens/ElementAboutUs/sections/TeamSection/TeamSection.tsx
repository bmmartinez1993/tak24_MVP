import React from "react";
import { Button } from "../../../../components/ui/button";

export const TeamSection = (): JSX.Element => {
  return (
    <section className="flex flex-col w-full items-center gap-8 relative">
      <div className="flex flex-col items-center justify-center gap-2 relative w-full">
        <h1 className="relative w-full mt-[-1.00px] font-header-h1 font-[number:var(--header-h1-font-weight)] text-[#212427] text-[length:var(--header-h1-font-size)] text-center tracking-[var(--header-h1-letter-spacing)] leading-[var(--header-h1-line-height)] [font-style:var(--header-h1-font-style)]">
          Din trygghet – vårt ansvar
        </h1>

        <p className="relative w-full font-medium-regular font-[number:var(--medium-regular-font-weight)] text-[#212427] text-[length:var(--medium-regular-font-size)] text-center tracking-[var(--medium-regular-letter-spacing)] leading-[var(--medium-regular-line-height)] [font-style:var(--medium-regular-font-style)]">
          Tak24 er en uavhengig plattform som gjør det enkelt å finne seriøse og
          kvalitetssikrede taktekkere i hele Norge. Vi kobler huseiere,
          borettslag og bedrifter med profesjonelle aktører – raskt, trygt og
          helt uforpliktende.
        </p>
      </div>

      <Button className="inline-flex items-center justify-center gap-2.5 px-5 py-4 bg-[#212427] rounded-lg h-auto hover:bg-[#212427]/90">
        <span className="relative w-fit mt-[-1.00px] font-button-16px font-[number:var(--button-16px-font-weight)] text-bgwhite text-[length:var(--button-16px-font-size)] tracking-[var(--button-16px-letter-spacing)] leading-[var(--button-16px-line-height)] whitespace-nowrap [font-style:var(--button-16px-font-style)]">
          Start her
        </span>
      </Button>
    </section>
  );
};
