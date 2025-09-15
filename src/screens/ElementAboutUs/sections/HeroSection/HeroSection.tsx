import React from "react";
import { Card, CardContent } from "../../../../components/ui/card";

const featureCards = [
  {
    icon: "/fi-5258506.svg",
    title: "Kvalitetssikrede taktekkere",
    description:
      "Vi sjekker fagbrev, økonomi, referanser og godkjenninger – kun seriøse aktører får være med.",
  },
  {
    icon: "/fi-822586.svg",
    title: "Trygg konkurranse",
    description:
      "Opptil 3 taktekkere konkurrerer om oppdraget ditt. Du får bedre pris – uten å gå på kompromiss med kvalitet.",
  },
  {
    icon: "/fi-17693174.svg",
    title: "Full oversikt",
    description:
      "Du mottar konkrete tilbud og kan sammenligne pris, erfaring og tilgjengelighet – helt uforpliktende.",
  },
];

export const HeroSection = (): JSX.Element => {
  return (
    <section className="flex flex-col w-full items-center gap-11 px-[135px] py-0 relative">
      <div className="flex flex-col items-center gap-2 relative self-stretch w-full flex-[0_0_auto]">
        <h2 className="relative w-fit mt-[-1.00px] font-header-h2 font-[number:var(--header-h2-font-weight)] text-[#212427] text-[length:var(--header-h2-font-size)] text-center tracking-[var(--header-h2-letter-spacing)] leading-[var(--header-h2-line-height)] whitespace-nowrap [font-style:var(--header-h2-font-style)]">
          Hvorfor Tak24?
        </h2>

        <p className="relative self-stretch font-medium-regular font-[number:var(--medium-regular-font-weight)] text-[#212427] text-[length:var(--medium-regular-font-size)] text-center tracking-[var(--medium-regular-letter-spacing)] leading-[var(--medium-regular-line-height)] [font-style:var(--medium-regular-font-style)]">
          Vi vet at det kan være tidkrevende og risikabelt å velge håndverker.
          Derfor har vi laget en tjeneste som filtrerer ut useriøse aktører – og
          kun slipper gjennom de som leverer på kvalitet, økonomi og
          godkjenninger.
        </p>
      </div>

      <div className="flex items-start justify-center gap-6 relative self-stretch w-full flex-[0_0_auto]">
        {featureCards.map((card, index) => (
          <Card
            key={index}
            className="flex-1 grow bg-bgbg-gray-2 rounded-2xl border border-solid border-[#f4f4f4]"
          >
            <CardContent className="flex flex-col items-center gap-8 px-5 py-10">
              <img
                className="relative w-[60px] h-[60px]"
                alt="Feature icon"
                src={card.icon}
              />

              <div className="flex flex-col items-start gap-[11px] relative self-stretch w-full flex-[0_0_auto]">
                <h3 className="relative self-stretch mt-[-1.00px] [font-family:'Inter',Helvetica] font-bold text-[#212427] text-2xl text-center tracking-[0] leading-[34px]">
                  {card.title}
                </h3>

                <p className="relative self-stretch font-normal-regular font-[number:var(--normal-regular-font-weight)] text-[#212427] text-[length:var(--normal-regular-font-size)] text-center tracking-[var(--normal-regular-letter-spacing)] leading-[var(--normal-regular-line-height)] [font-style:var(--normal-regular-font-style)]">
                  {card.description}
                </p>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </section>
  );
};
