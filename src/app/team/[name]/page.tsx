export const dynamic = "force-dynamic";

import React from "react";
import Image from "next/image";
import Link from "next/link";

export default async function TeamBioPage({
  params,
}: {
  params: Promise<{ name: string }>;
}) {
  const { name } = await params;
  const decodedName = decodeURIComponent(name);

  return (
    <div className="min-h-screen bg-[#F5F6F7]">
      {/* Header */}
      <header className="bg-white border-b border-['#ECECEC']">
        <div className="max-w-[1250px] mx-auto px-10 py-[18px]">
          <div className="flex items-center justify-between">
            <Image
              src="/images/logo.svg"
              alt="Logo Icon"
              width={90}
              height={40}
            />

            <nav className="hidden md:flex items-center gap-5">
              <Link
                href="#"
                className="font-outfit font-regular text-[#212427] text-base leading-6 tracking-normal"
              >
                Klinikker
              </Link>
              <div className="flex flex-row gap-[6px]">
                <Link
                  href="#"
                  className="font-outfit font-regular text-[#212427] text-base leading-6 tracking-normal"
                >
                  Områder
                </Link>
                <Image
                  src="/images/arrow-down.svg"
                  alt="Down Arrow"
                  width={24}
                  height={24}
                />
              </div>
              <div className="flex flex-row gap-[6px]">
                <Link
                  href="#"
                  className="font-outfit font-regular text-[#212427] text-base leading-6 tracking-normal"
                >
                  Behandlinger
                </Link>
                <Image
                  src="/images/arrow-down.svg"
                  alt="Down Arrow"
                  width={24}
                  height={24}
                />
              </div>
              <Link
                href="/about"
                className="font-outfit font-regular text-[#212427] text-base leading-6 tracking-normal"
              >
                Om oss
              </Link>
            </nav>
            <button className="font-outfit font-regular text-base leading-5 tracking-normal px-5 py-4 bg-[#212427] text-white rounded-lg">
              Få 3 tilbud
            </button>
          </div>
        </div>
      </header>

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
                  Velkommen til Rosalind Park, en ledende skjønnhets &ndash; og
                  velværeklinikk i hjertet av [City Name]. Vi spesialiserer oss
                  på avanserte estetiske behandlinger, skreddersydd for å gi deg
                  naturlige og varige resultater.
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
            About
          </h3>
          <div>
            <p className="font-outfit font-regular text-[16px] leading-[24px] tracking-normal text-[#212427]">
              Velkommen til Rosalind Park, en ledende skjønnhets- og
              velværeklinikk i hjertet av [City Name]. Vi spesialiserer oss på
              avanserte estetiske behandlinger, skreddersydd for å gi deg
              naturlige og varige resultater. <br /> <br />
              Med et team av erfarne hudleger og kosmetiske eksperter, tilbyr vi
              innovative løsninger innen hudpleie, kroppskonturering og
              anti-aldringsbehandlinger. Vår filosofi er å kombinere medisinsk
              ekspertise med en helhetlig tilnærming for å sikre trygghet,
              kvalitet og skreddersydde løsninger for hver pasient. <br />{" "}
              <br />
              Hvorfor velge Rosalind Park?
            </p>
            <br />
            <ul className="list-disc list-inside">
              <li className="font-outfit font-regular text-[16px] leading-[24px] tracking-normal text-[#212427]">
                Over 10 års erfaring i bransjen
              </li>
              <li className="font-outfit font-regular text-[16px] leading-[24px] tracking-normal text-[#212427]">
                Bruk av de nyeste teknologier og FDA-godkjente behandlinger
              </li>
              <li className="font-outfit font-regular text-[16px] leading-[24px] tracking-normal text-[#212427]">
                Personlig tilpassede behandlingsplaner
              </li>
              <li className="font-outfit font-regular text-[16px] leading-[24px] tracking-normal text-[#212427]">
                Fokus på naturlige og estetisk balanserte resultater
              </li>
            </ul>
            <br />
            <p className="font-outfit font-regular text-[16px] leading-[24px] tracking-normal text-[#212427]">
              Besøk oss for en gratis konsultasjon og finn den perfekte
              behandlingen for dine behov!
            </p>
          </div>
        </div>
        <div className="flex flex-col gap-4">
          <h3 className="font-inter font-bold text-[32px] leading-[40px] tracking-normal text-[#212427]">
            Experience
          </h3>
          <p className="font-outfit font-regular text-[16px] leading-[24px] tracking-normal text-[#212427]">
            Velkommen til Rosalind Park, en ledende skjønnhets &ndash; og
            velværeklinikk i hjertet av [City Name]. Vi spesialiserer oss på
            avanserte estetiske behandlinger, skreddersydd for å gi deg
            naturlige og varige resultater.
          </p>
        </div>
        <div className="flex flex-col gap-4">
          <h3 className="font-inter font-bold text-[32px] leading-[40px] tracking-normal text-[#212427]">
            Contact Information
          </h3>
          <div className="flex flex-col gap-[2px]">
            <p className="font-outfit font-regular text-[16px] leading-[24px] tracking-normal text-[#212427]">Location</p>
            <p className="font-outfit font-semibold text-[18px] leading-[26px] tracking-normal text-[#212427]">Melbourne, Australia</p>
          </div>
          <div className="flex flex-col gap-[2px]">
            <p className="font-outfit font-regular text-[16px] leading-[24px] tracking-normal text-[#212427]">Email</p>
            <p className="font-outfit font-semibold text-[18px] leading-[26px] tracking-normal text-[#212427]">danialosiman32@gmail.com</p>
          </div>
          <div className="flex flex-col gap-[2px]">
            <p className="font-outfit font-regular text-[16px] leading-[24px] tracking-normal text-[#212427]">Phone</p>
            <p className="font-outfit font-semibold text-[18px] leading-[26px] tracking-normal text-[#212427]">(704) 555-0127</p>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="pt-[121px] pb-5 bg-[#212427] border border-[#F4F4F4]">
        <div className="max-w-[1170px] mx-auto flex flex-row">
          <div className="flex-1">
            <div className="max-w-[328px] flex flex-col gap-10">
              <div className="flex flex-col gap-6">
                <p className="font-playfair font-black text-[38.54px] leading-normal tracking-[4%] text-white">
                  Tak24
                </p>
                <p className="font-outfit font-regular text-[16px] leading-[24px] tracking-normal text-white">
                  Tak24 er en gratis tjeneste for deg som skal bytte,
                  rehabilitere eller legge nytt tak. Vi matcher deg med
                  kvalitetssikrede taktekkere &ndash; helt uforpliktende. Du får
                  rask oversikt over pris, prosess og valgmuligheter.
                </p>
              </div>
              <div className="flex flex-row gap-6">
                <Image
                  src="/images/facebook.svg"
                  alt="Facebook"
                  width={24}
                  height={24}
                />
                <Image
                  src="/images/instagram.svg"
                  alt="Instagram"
                  width={24}
                  height={24}
                />
                <Image
                  src="/images/linkedin.svg"
                  alt="LinkedIn"
                  width={24}
                  height={24}
                />
              </div>
            </div>
          </div>
          <div className="flex-1 pl-[15px]">
            <div className="flex flex-row justify-between w-full">
              <div className="flex flex-col gap-6 max-w-[115px]">
                <p className="font-inter font-bold text-[20px] leading-[26px] tracking-normal text-white">
                  TAK24
                </p>
                <p className="font-outfit font-regular text-[16px] leading-[24px] tracking-normal text-white">
                  Om oss
                </p>
                <p className="font-outfit font-regular text-[16px] leading-[24px] tracking-normal text-white">
                  Eksperter
                </p>
                <p className="font-outfit font-regular text-[16px] leading-[24px] tracking-normal text-white">
                  Kvalitetssikring
                </p>
                <p className="font-outfit font-regular text-[16px] leading-[24px] tracking-normal text-white">
                  Samarbeid
                </p>
                <p className="font-outfit font-regular text-[16px] leading-[24px] tracking-normal text-white">
                  Anmeldelser
                </p>
              </div>
              <div className="flex flex-col gap-6 max-w-[115px]">
                <p className="font-inter font-bold text-[20px] leading-[26px] tracking-normal text-white">
                  FINN HJELP
                </p>
                <p className="font-outfit font-regular text-[16px] leading-[24px] tracking-normal text-white">
                  Slik fungerer det
                </p>
                <p className="font-outfit font-regular text-[16px] leading-[24px] tracking-normal text-white">
                  Ofte stilte spørsmål
                </p>
                <p className="font-outfit font-regular text-[16px] leading-[24px] tracking-normal text-white">
                  Kontakt oss
                </p>
                <p className="font-outfit font-regular text-[16px] leading-[24px] tracking-normal text-white">
                  Få 3 tilbud
                </p>
              </div>
              <div className="flex flex-col gap-6 max-w-[115px]">
                <p className="font-inter font-bold text-[20px] leading-[26px] tracking-normal text-white">
                  INNHOLD
                </p>
                <p className="font-outfit font-regular text-[16px] leading-[24px] tracking-normal text-white">
                  Områder
                </p>
                <p className="font-outfit font-regular text-[16px] leading-[24px] tracking-normal text-white">
                  Prosjektguider
                </p>
                <p className="font-outfit font-regular text-[16px] leading-[24px] tracking-normal text-white">
                  Prisguider
                </p>
                <p className="font-outfit font-regular text-[16px] leading-[24px] tracking-normal text-white">
                  Alle Artikler
                </p>
              </div>
            </div>
          </div>
        </div>
        <div className="max-w-[1170px] mx-auto mt-[56px] border-t border-white/10 pt-6">
          <div className="flex flex-row items-center justify-between">
            <p className="font-outfit text-base text-white">
              © 2025 TAK24.NO | Alle rettigheter
            </p>

            <div className="flex items-center gap-x-4 text-base font-outfit text-white">
              <a href="#" className="hover:underline">
                Personvernerklæring
              </a>
              <div className="h-4 w-px bg-white/30"></div>{" "}
              {/* This is the vertical line separator */}
              <a href="#" className="hover:underline">
                Vilkår og betingelser
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
