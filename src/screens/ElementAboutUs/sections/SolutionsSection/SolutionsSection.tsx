import React from "react";

export const SolutionsSection = (): JSX.Element => {
  return (
    <section className="flex flex-col w-full items-start gap-11 relative">
      <div className="flex items-start justify-between relative w-full">
        <div className="w-[420px] font-header-h2 font-[number:var(--header-h2-font-weight)] text-[#212427] text-[length:var(--header-h2-font-size)] tracking-[var(--header-h2-letter-spacing)] leading-[var(--header-h2-line-height)] [font-style:var(--header-h2-font-style)]">
          En enklere vei til pålitelige taktekkere – over hele Norge
        </div>

        <div className="w-[622px] [font-family:'Outfit',Helvetica] font-normal text-[#212427] text-lg tracking-[0] leading-[18px]">
          <span className="font-[number:var(--medium-semi-bold-font-weight)] leading-[var(--medium-semi-bold-line-height)] font-medium-semi-bold [font-style:var(--medium-semi-bold-font-style)] tracking-[var(--medium-semi-bold-letter-spacing)] text-[length:var(--medium-semi-bold-font-size)]">
            Tak24 ble etablert med ett mål:{" "}
          </span>

          <span className="leading-[26px]">
            Å gjøre det trygt og oversiktlig å finne dyktige taktekkere –
            uansett om du skal bytte tak på enebolig, renovere et borettslag
            eller etterisolere et næringsbygg.
            <br />
            <br />
            Mange opplever det som krevende å finne seriøse aktører i jungelen
            av håndverkere. Derfor har vi utviklet en løsning der vi gjør
            kvalitetssikringen for deg – og kobler deg med fagfolk som faktisk
            passer til jobben
          </span>
        </div>
      </div>
    </section>
  );
};
