import React from "react";
import { Badge } from "../../../../components/ui/badge";
import { Card, CardContent } from "../../../../components/ui/card";

export const ServiceOverviewSection = (): JSX.Element => {
  return (
    <Card className="w-full max-w-[374px] bg-bgbg-gray-2 rounded-2xl overflow-hidden">
      <div className="relative w-full h-[200px] bg-bgbg-gray-2 overflow-hidden">
        <img
          className="w-full h-full object-cover"
          alt="Image"
          src="/image-71.png"
        />

        <Badge className="absolute top-4 left-4 bg-bgwhite text-[#212427] border border-solid border-[#f4f4f4] font-button-14px font-[number:var(--button-14px-font-weight)] text-[length:var(--button-14px-font-size)] tracking-[var(--button-14px-letter-spacing)] leading-[var(--button-14px-line-height)] [font-style:var(--button-14px-font-style)]">
          Laser Treatment
        </Badge>
      </div>

      <CardContent className="flex flex-col items-start gap-5 pt-5 pb-6 px-5">
        <div className="flex flex-col items-start gap-2 w-full">
          <div className="flex flex-col items-start gap-1 w-full">
            <h3 className="w-full mt-[-1.00px] font-header-h4 font-[number:var(--header-h4-font-weight)] text-[#212427] text-[length:var(--header-h4-font-size)] tracking-[var(--header-h4-letter-spacing)] leading-[var(--header-h4-line-height)] [font-style:var(--header-h4-font-style)]">
              The Ultimate Guide to Laser Hair Removal
            </h3>

            <p className="w-full font-normal-regular font-[number:var(--normal-regular-font-weight)] text-[#212427] text-[length:var(--normal-regular-font-size)] tracking-[var(--normal-regular-letter-spacing)] leading-[var(--normal-regular-line-height)] [font-style:var(--normal-regular-font-style)]">
              24 Aug, 2024&nbsp;&nbsp;I&nbsp;&nbsp;Daniald Donald
            </p>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};
