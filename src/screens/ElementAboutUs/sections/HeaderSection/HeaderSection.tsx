import React from "react";
import { Button } from "../../../../components/ui/button";

export const HeaderSection = (): JSX.Element => {
  return (
    <header className="flex w-full items-center justify-between px-[135px] py-[18px] relative bg-bgwhite border-b border-[#f4f4f4]">
      <div className="inline-flex items-center gap-[5.81px] relative flex-[0_0_auto]">
        <div className="relative w-fit mt-[-0.20px] [font-family:'Playfair_Display',Helvetica] font-extrabold text-[#212427] text-[29.6px] tracking-[1.19px] leading-[normal]">
          Tak24
        </div>
      </div>

      <Button className="inline-flex items-center justify-center gap-2.5 px-5 py-3 relative flex-[0_0_auto] bg-[#212427] rounded-lg h-auto hover:bg-[#212427]/90">
        <div className="relative w-fit mt-[-1.00px] font-button-16px font-[number:var(--button-16px-font-weight)] text-bgwhite text-[length:var(--button-16px-font-size)] tracking-[var(--button-16px-letter-spacing)] leading-[var(--button-16px-line-height)] whitespace-nowrap [font-style:var(--button-16px-font-style)]">
          Få 3 tilbud
        </div>
      </Button>
    </header>
  );
};
