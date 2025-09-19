import { notFound } from 'next/navigation';
import React from "react";
import Image from "next/image";
import Link from "next/link";
import Breadcrumb from "@/app/components/breadcrumb";
import teamData from "@/data/team-data.json"; // Import the same data

export const dynamic = "force-dynamic";

type TeamMember = {
  slug: string;
  name: string;
  title: string;
  bioImageSrc: string;
  bioShort: string;
  bioLong: string;
  socials?: { facebook?: string; linkedin?: string; instagram?: string };
  contact: { location: string; email: string; phone: string };
};

export default async function TeamBioPage({
  params,
}: {
  params: Promise<{ name: string }>;
}) {
  const { name } = await params;

  // Find the specific team member from the JSON data
  const member = (teamData as TeamMember[]).find((m) => m.slug === name);

  // If no member is found, show a 404 page
  if (!member) {
    notFound();
  }

  const breadcrumbItems = [
    { label: "Tak24", href: "/" },
    { label: "Team", href: "/team" },
    { label: member.name, href: `/team/${member.slug}` },
  ];

  return (
    <>
      <div className="bg-[#EDF0F3] pt-[19px] h-auto lg:h-[291px] pb-16 lg:pb-0">
        <div className="max-w-[1250px] mx-auto px-4 sm:px-8 flex flex-row gap-2">
          <Breadcrumb items={breadcrumbItems} />
        </div>
        <div className="max-w-[1170px] mx-auto mt-12 lg:mt-[119px] px-4">
          <div className="flex flex-col lg:flex-row gap-5 items-center">
            <Image
              src={member.bioImageSrc}
              alt={member.name}
              width={259}
              height={259}
              className="flex-shrink-0 rounded-full object-cover"
            />
            <div className="flex flex-col gap-8 lg:gap-[61px] w-full">
              <div className="flex flex-col gap-[2px] items-center lg:items-start text-center lg:text-left">
                <div className="flex flex-row gap-1 items-center">
                  <h3 className="font-inter font-bold text-3xl lg:text-[32px] lg:leading-[40px] tracking-normal text-primary">
                    {member.name}
                  </h3>
                  <Image src="/images/verified.svg" alt="Verified Badge" width={24} height={24} />
                </div>
                <p className="font-outfit font-regular text-[16px] leading-[24px] tracking-normal text-primary">
                  {member.title}
                </p>
              </div>
              <div className="flex flex-col lg:flex-row gap-8 lg:gap-[52px]">
                <p className="font-outfit font-regular text-[16px] leading-[24px] tracking-normal text-primary w-full lg:max-w-[647px] text-center lg:text-left">
                  {member.bioShort}
                </p>
                <div className="flex flex-row gap-6 justify-center lg:justify-start">
                  {member?.socials?.facebook && <Link href={member?.socials.facebook} target="_blank"><Image src="/images/facebook-circle.svg" alt="Facebook" width={48} height={48} /></Link>}
                  {member?.socials?.linkedin && <Link href={member?.socials.linkedin} target="_blank"><Image src="/images/linkedin-circle.svg" alt="LinkedIn" width={48} height={48} /></Link>}
                  {member?.socials?.instagram && <Link href={member?.socials.instagram} target="_blank"><Image src="/images/instagram-circle.svg" alt="Instagram" width={48} height={48} /></Link>}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-background pt-16 lg:pt-[187px] pb-[171px] max-w-[1170px] mx-auto flex flex-col gap-[60px] px-4">
        <div className="flex flex-col gap-4">
          <h3 className="font-inter font-bold text-[32px] leading-[40px] tracking-normal text-primary">Om</h3>
          <p className="font-outfit font-regular text-[16px] leading-[24px] tracking-normal text-primary whitespace-pre-line">
            {member.bioLong}
          </p>
        </div>
        <div className="flex flex-col gap-4">
          <h3 className="font-inter font-bold text-[32px] leading-[40px] tracking-normal text-primary">Kontaktinformasjon</h3>
          <div className="flex flex-col sm:gap-12 gap-6">
            <div className="flex flex-col gap-[2px]">
              <p className="font-outfit font-regular text-[16px] leading-[24px] tracking-normal text-primary">Lokasjon</p>
              <p className="font-outfit font-semibold text-[18px] leading-[26px] tracking-normal text-primary">{member.contact.location}</p>
            </div>
            <div className="flex flex-col gap-[2px]">
              <p className="font-outfit font-regular text-[16px] leading-[24px] tracking-normal text-primary">Epost</p>
              <p className="font-outfit font-semibold text-[18px] leading-[26px] tracking-normal text-primary">{member.contact.email}</p>
            </div>
            <div className="flex flex-col gap-[2px]">
              <p className="font-outfit font-regular text-[16px] leading-[24px] tracking-normal text-primary">Telefon</p>
              <p className="font-outfit font-semibold text-[18px] leading-[26px] tracking-normal text-primary">{member.contact.phone}</p>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}