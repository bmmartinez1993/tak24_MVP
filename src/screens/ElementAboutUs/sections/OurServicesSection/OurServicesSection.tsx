import React from "react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "../../../../components/ui/accordion";
import { Badge } from "../../../../components/ui/badge";

const faqData = [
  {
    id: "item-1",
    question: "Er Tak24 gratis å bruke?",
    answer:
      "Ja, tjenesten er helt gratis og uforpliktende for deg som kunde. Det er taktekkeren som betaler for å være en del av plattformen.",
    defaultOpen: true,
  },
  {
    id: "item-2",
    question: "Hvem får jeg tilbud fra?",
    answer: "",
    defaultOpen: false,
  },
  {
    id: "item-3",
    question: "Hvordan kvalitetssikrer dere taktekkere?",
    answer: "",
    defaultOpen: false,
  },
  {
    id: "item-4",
    question: "Hvordan sikrer dere hvitt arbeid?",
    answer: "",
    defaultOpen: false,
  },
  {
    id: "item-5",
    question: "Hva skjer etter at jeg har sendt inn skjemaet?",
    answer: "",
    defaultOpen: false,
  },
];

export const OurServicesSection = (): JSX.Element => {
  return (
    <section className="flex flex-col w-full items-start gap-12 px-[132px] pt-0 pb-[120px] relative">
      <div className="flex flex-col w-[470px] items-start justify-center gap-4 relative flex-[0_0_auto]">
        <Badge className="flex w-[150px] items-center justify-center gap-2.5 px-3 py-2.5 bg-[#fedaa0] rounded-[100px] hover:bg-[#fedaa0]">
          <span className="w-[221px] mt-[-1.00px] ml-[-47.50px] mr-[-47.50px] [font-family:'Aeonik_TRIAL-Regular',Helvetica] text-[#212427] text-sm text-center leading-7 font-normal tracking-[0]">
            Om oss
          </span>
        </Badge>

        <h2 className="relative self-stretch [font-family:'Helvetica-Bold',Helvetica] font-bold text-[#212427] text-5xl tracking-[0] leading-[58px]">
          Ofte stilte
          <br />
          spørsmål &amp; svar
        </h2>

        <p className="relative w-fit mr-[-145.00px] [font-family:'Inter',Helvetica] font-normal text-[#212427] text-lg tracking-[0] leading-7 whitespace-nowrap">
          Her finner du svar på noen av de vanligste spørsmålene om vår
          tjeneste.
        </p>
      </div>

      <div className="flex items-center gap-[100px] relative self-stretch w-full flex-[0_0_auto]">
        <img
          className="relative w-[391px] h-[391px]"
          alt="Faq"
          src="/faq.svg"
        />

        <div className="flex flex-col w-[670px] items-start gap-0 relative">
          <Accordion
            type="single"
            collapsible
            defaultValue="item-1"
            className="w-full"
          >
            {faqData.map((faq) => (
              <AccordionItem
                key={faq.id}
                value={faq.id}
                className="border-b border-[#e9e9e9] pb-5"
              >
                <AccordionTrigger className="flex items-center justify-between relative w-full text-left hover:no-underline [&[data-state=open]>svg]:rotate-180">
                  <span className="relative w-fit mt-[-1.00px] [font-family:'Inter',Helvetica] font-bold text-[#212427] text-xl text-left tracking-[0] leading-8">
                    {faq.question}
                  </span>
                </AccordionTrigger>
                {faq.answer && (
                  <AccordionContent className="pt-2">
                    <div className="relative [font-family:'Inter',Helvetica] font-normal text-[#212427] text-sm tracking-[0] leading-[22px]">
                      {faq.answer}
                    </div>
                  </AccordionContent>
                )}
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </section>
  );
};
