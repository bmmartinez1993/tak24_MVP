"use client"; // This component is now interactive, so we need to make it a Client Component

import React, { useState } from 'react';
import Link from "next/link";
import Image from "next/image";

// SVG Icons for the menu buttons
const MenuIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <line x1="3" y1="12" x2="21" y2="12"></line>
    <line x1="3" y1="6" x2="21" y2="6"></line>
    <line x1="3" y1="18" x2="21" y2="18"></line>
  </svg>
);

const CloseIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <line x1="18" y1="6" x2="6" y2="18"></line>
    <line x1="6" y1="6" x2="18" y2="18"></line>
  </svg>
);


export default function Header() {
  // State to control the visibility of the mobile menu
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <>
      <div className="bg-white border-b border-[#ECECEC]">
        <div className="max-w-[1210px] mx-auto px-5 py-[18px]">
          <div className="flex items-center justify-between">
            <Link href="/">
              <Image src="/images/logo.svg" alt="Logo" width={90} height={40} />
            </Link>

            {/* Desktop Navigation (hidden on mobile) */}
            <nav className="hidden md:flex items-center gap-5">
              <Link href="/slik-fungerer-det">Slik fungerer det</Link>
              <Link href="/kvalitetssikring">Kvalitetssikring</Link>
              <Link href="/partner">Partner</Link>
              <Link href="/om-oss">Om oss</Link>
            </nav>

            {/* CTA Button (hidden on mobile) */}
            <div className="hidden md:flex items-center gap-2">
              <Link href="/tilbud">
                <button className="font-outfit font-regular text-base leading-5 tracking-normal px-5 py-3 text-white rounded-lg bg-highlight hover:bg-hover">
                  Få 3 tilbud
                </button>
              </Link>
            </div>
            
            {/* Hamburger Menu Button (visible on mobile) */}
            <div className="md:hidden">
              <button onClick={() => setIsMenuOpen(true)} aria-label="Open navigation menu">
                <MenuIcon />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* --- Mobile Menu Panel --- */}
      {/* Backdrop */}
      <div 
        className={`fixed inset-0 bg-black/30 z-40 transition-opacity duration-300 ${isMenuOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}
        onClick={() => setIsMenuOpen(false)}
      ></div>
      
      {/* Side Panel */}
      <div
        className={`fixed top-0 right-0 h-full w-full max-w-sm bg-white z-50 transition-transform duration-300 ease-in-out ${isMenuOpen ? 'translate-x-0' : 'translate-x-full'}`}
      >
        <div className="flex justify-end p-5">
          <button onClick={() => setIsMenuOpen(false)} aria-label="Close navigation menu">
            <CloseIcon />
          </button>
        </div>
        <nav className="flex flex-col items-center gap-8 mt-8">
          <Link href="/slik-fungerer-det" onClick={() => setIsMenuOpen(false)} className="text-xl">Slik fungerer det</Link>
          <Link href="/kvalitetssikring" onClick={() => setIsMenuOpen(false)} className="text-xl">Kvalitetssikring</Link>
          <Link href="/partner" onClick={() => setIsMenuOpen(false)} className="text-xl">Partner</Link>
          <Link href="/om-oss" onClick={() => setIsMenuOpen(false)} className="text-xl">Om oss</Link>
          <Link href="/tilbud" onClick={() => setIsMenuOpen(false)} className="mt-8">
            <button className="font-outfit font-regular text-base leading-5 tracking-normal px-8 py-4 text-white rounded-lg bg-highlight hover:bg-hover">
              Få 3 tilbud
            </button>
          </Link>
        </nav>
      </div>
    </>
  );
}