export const dynamic = "force-dynamic";

import React from "react";
import Image from "next/image";

export default async function TeamBioPage({
  params,
}: {
  params: Promise<{ name: string }>;
}) {
  const { name } = await params;
  const decodedName = decodeURIComponent(name);

  return (
    <>
      {/* SubHeader */}
      <div className="h-[291px] bg-[#EDF0F3] pt-[19px]">
        {/* Breadcucumber */}
        <div className="max-w-[1250px] mx-auto px-8 flex flex-row gap-2">
          <div className="flex flex-row gap-1">
            <Image
              src="/images/home_nav.svg"
              alt="Home Navigator"
              width={24}
              height={24}
            />
            <label className="font-outfit font-regular text-[16px] leading-[24px] tracking-normal text-[#212427]">
              Tak24
            </label>
          </div>
          <Image
            src="/images/right_nav.svg"
            alt="Right Navigator"
            width={24}
            height={24}
          />
          <label className="font-outfit font-regular text-[16px] leading-[24px] tracking-normal text-[#212427]">
            Team
          </label>
          <Image
            src="/images/right_nav.svg"
            alt="Right Navigator"
            width={24}
            height={24}
          />
          <label className="font-outfit font-regular text-[16px] leading-[24px] tracking-normal text-[#212427]">
            {decodedName}
          </label>
        </div>
        {/* Bio */}
        <div className="max-w-[1170px] mx-auto mt-[119px] z-1">
          <div className="flex flex-row gap-5 items-center">
            <Image
              src="/images/bio.png"
              alt="Team Bio"
              width={259}
              height={259}
            />
            <div className="flex flex-col gap-[61px]">
              <div className="flex flex-col gap-[2px]">
                <div className="flex flex-row gap-1">
                  <h3 className="font-inter font-bold text-[32px] leading-[40px] tracking-normal text-[#212427]">
                    {decodedName}
                  </h3>
                  <Image
                    src="/images/verified.svg"
                    alt="Verified Badge"
                    width={24}
                    height={24}
                  />
                </div>
                <p className="font-outfit font-regular text-[16px] leading-[24px] tracking-normal text-[#212427]">
                  Eier / Daglig leder
                </p>
              </div>
              <div className="flex flex-row gap-[52px]">
                <p className="font-outfit font-regular text-[16px] leading-[24px] tracking-normal text-[#212427] max-w-[647px]">
                  Daglig leder i Tak24, med bakgrunn fra digital markedsføring og teknologidrevne løsninger. Jobber med å utvikle systemer som gjør takmarkedet mer effektivt, oversiktlig og trygt for både kunder og partnere.
                </p>
                <div className="flex flex-row gap-6">
                  <Image
                    src="/images/facebook-circle.svg"
                    alt="Facebook"
                    width={48}
                    height={48}
                  />
                  <Image
                    src="/images/linkedin-circle.svg"
                    alt="linkedIn"
                    width={48}
                    height={48}
                  />
                  <Image
                    src="/images/instagram-circle.svg"
                    alt="Instagram"
                    width={48}
                    height={48}
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-[#F5F6F7] pt-[187px] pb-[171px] max-w-[1170px] mx-auto flex flex-col gap-[60px]">
        <div className="flex flex-col gap-4">
          <h3 className="font-inter font-bold text-[32px] leading-[40px] tracking-normal text-[#212427]">
            Om
          </h3>
          <div>
            <p className="font-outfit font-regular text-[16px] leading-[24px] tracking-normal text-[#212427]">
              Med over 10 års erfaring innen digital markedsføring har han utviklet og ledet prosjekter som spenner fra strategisk merkevarebygging til automatiserte løsninger for leadgenerering og forretningsdrift. Han er kjent for å være teknologidrevet, analytisk og opptatt av å skape systemer som ikke bare fungerer &ndash; men som gir varige resultater. <br /> <br />
              @I rollen som daglig leder i Tak24 har Haaverstad satt retning for et prosjekt som utfordrer en tradisjonell bransje. Ved å ta i bruk teknologi og datadrevne prosesser har han bidratt til å gjøre markedet mer gjennomsiktig, tryggere for kundene og mer lønnsomt for partnerne.
            </p>
          </div>
        </div>
        <div className="flex flex-col gap-4">
          <h3 className="font-inter font-bold text-[32px] leading-[40px] tracking-normal text-[#212427]">
            Kontaktinformasjon
          </h3>
          <div className="flex flex-col gap-[2px]">
            <p className="font-outfit font-regular text-[16px] leading-[24px] tracking-normal text-[#212427]">Lokasjon</p>
            <p className="font-outfit font-semibold text-[18px] leading-[26px] tracking-normal text-[#212427]">Oslo, Norge</p>
          </div>
          <div className="flex flex-col gap-[2px]">
            <p className="font-outfit font-regular text-[16px] leading-[24px] tracking-normal text-[#212427]">Epost</p>
            <p className="font-outfit font-semibold text-[18px] leading-[26px] tracking-normal text-[#212427]">jan@tak24.no</p>
          </div>
          <div className="flex flex-col gap-[2px]">
            <p className="font-outfit font-regular text-[16px] leading-[24px] tracking-normal text-[#212427]">Telefon</p>
            <p className="font-outfit font-semibold text-[18px] leading-[26px] tracking-normal text-[#212427]">+47 926 00 626</p>
          </div>
        </div>
      </div>
    </>
  );
}
