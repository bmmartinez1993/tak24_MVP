"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import Breadcrumb from "@/app/components/breadcrumb";
import teamData from "@/data/team-data.json"; // Import the data

const TeamPage = (): JSX.Element => {
  const breadcrumbItems = [
    { label: "Tak24", href: "/" },
    { label: "Team", href: "/team" },
  ];

  return (
    <>
      {/* Breadcrumb */}
      <div className="max-w-[1250px] mx-auto px-4 sm:px-8 mt-[19px] flex flex-row gap-2">
        <Breadcrumb items={breadcrumbItems} />
      </div>

      {/* Section 1 */}
      <div className="max-w-[778px] mx-auto flex flex-col gap-2 items-center text-center px-4 mt-8 lg:mt-0">
        <h1 className="font-inter font-bold text-4xl lg:text-[52px] lg:leading-[62px] tracking-normal text-primary">
          Møt teamet bak Tak24
        </h1>
        <p className="font-outfit font-regular text-[16px] leading-6 tracking-normal text-primary">
          Vårt team kombinerer solid erfaring fra takfaget med moderne teknologi
          og datadrevne prosesser. På den måten kan vi gi deg presise
          anbefalinger, sammenligne leverandører og sikre at hvert prosjekt
          møter de høyeste standardene for sikkerhet, profesjonalitet og
          fagkunnskap.
        </p>
      </div>

      {/* Section 2 - Team Grid (Now dynamic) */}
      <div className="mt-[63px] max-w-[765px] mx-auto flex flex-col gap-10">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 px-4 lg:px-0">
          {teamData.map((member) => {
            // This is the content for each card. We define it once to avoid repeating code.
            const TeamMemberCard = (
              <div className="bg-white rounded-xl overflow-hidden">
                <Image
                  className="w-full h-[270px] object-cover"
                  src={member.imageSrc}
                  alt={member.name}
                  width={400}
                  height={400}
                />
                <div className="px-5 py-4">
                  <h4 className="font-inter font-bold text-[24px] leading-[34px] tracking-normal text-primary">
                    {member.name}
                  </h4>
                  <p className="font-outfit font-regular text-[16px] leading-[24px] tracking-normal text-primary">
                    {member.title}
                  </p>
                </div>
              </div>
            );

            // If the member's name is "Jan Haaverstad", wrap the card in a Link.
            if (member.name === "Jan Haaverstad") {
              return (
                <Link href={`/team/${member.slug}`} key={member.slug}>
                  {TeamMemberCard}
                </Link>
              );
            }

            // Otherwise, just render the card inside a simple div.
            return <div key={member.slug}>{TeamMemberCard}</div>;
          })}
        </div>
      </div>

      {/* Section 3 */}
      <div className="flex flex-col justify-center items-center mt-[89px] mb-[152px] px-4">
        <div className="max-w-[1170px] flex flex-col gap-2 text-center">
          <h2 className="font-inter font-bold text-3xl lg:text-[40px] lg:leading-[48px] tracking-normal text-primary">
            Hvorfor Tak24?
          </h2>
          <p className="font-outfit font-regular text-[18px] leading-[26px] tracking-normal text-primary">
            Vi vet at det kan være tidkrevende og risikabelt å velge håndverker.
            Derfor har vi laget en tjeneste som filtrerer ut useriøse aktører
            &ndash; og kun slipper gjennom de som leverer på kvalitet, økonomi
            og godkjenninger.
          </p>
        </div>
        {/* Responsive Change -> Stacks cards vertically on mobile */}
        <div className="mt-11 w-full max-w-[1170px] flex flex-col lg:flex-row gap-6">
          <div className="flex flex-col justify-between flex-1 px-5 py-10 rounded-[16px] border border-[#F4F4F4] bg-white">
            <div className="flex flex-col items-center gap-8">
              <Image
                src="/images/medal.svg"
                alt="Medal"
                width={60}
                height={60}
              />
              <div className="flex flex-col gap-[11px]">
                <h4 className="font-inter font-bold text-[24px] leading-[34px] tracking-normal text-center text-primary">
                  Kvalitetssikrede taktekkere
                </h4>
                <p className="font-outfit font-regular text-[16px] leading-[24px] tracking-normal text-center text-primary">
                  Vi sjekker fagbrev, økonomi, referanser og godkjenninger
                  &ndash; kun seriøse aktører får være med.
                </p>
              </div>
            </div>
          </div>
          <div className="flex flex-col justify-between flex-1 px-5 py-10 rounded-[16px] border border-[#F4F4F4] bg-white">
            <div className="flex flex-col items-center gap-8">
              <Image
                src="/images/choose.svg"
                alt="Choose the best"
                width={60}
                height={60}
              />
              <div className="flex flex-col gap-[11px]">
                <h4 className="font-inter font-bold text-[24px] leading-[34px] tracking-normal text-center text-primary">
                  Trygg konkurranse
                </h4>
                <p className="font-outfit font-regular text-[16px] leading-[24px] tracking-normal text-center text-primary">
                  Opptil 3 taktekkere konkurrerer om oppdraget ditt. Du får
                  bedre pris &ndash; uten å gå på kompromiss med kvalitet.
                </p>
              </div>
            </div>
          </div>
          <div className="flex flex-col justify-between flex-1 px-5 py-10 rounded-[16px] border border-[#F4F4F4] bg-white">
            <div className="flex flex-col items-center gap-8">
              <Image
                src="/images/search.svg"
                alt="Search"
                width={60}
                height={60}
              />
              <div className="flex flex-col gap-[11px]">
                <h4 className="font-inter font-bold text-[24px] leading-[34px] tracking-normal text-center text-primary">
                  Full oversikt
                </h4>
                <p className="font-outfit font-regular text-[16px] leading-[24px] tracking-normal text-center text-primary">
                  Du mottar konkrete tilbud og kan sammenligne pris, erfaring og
                  tilgjengelighet &ndash; helt uforpliktende.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default function TeamHub() {
  return <TeamPage />;
}
