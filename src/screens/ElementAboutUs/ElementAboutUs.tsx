import React from "react";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbSeparator,
} from "../../components/ui/breadcrumb";
import {
  NavigationMenu,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
} from "../../components/ui/navigation-menu";
import { FAQSection } from "./sections/FAQSection/FAQSection";
import { FooterSection } from "./sections/FooterSection/FooterSection";
import { HeaderSection } from "./sections/HeaderSection/HeaderSection";
import { HeroSection } from "./sections/HeroSection/HeroSection";
import { OurServicesSection } from "./sections/OurServicesSection/OurServicesSection";
import { ServiceOverviewSection } from "./sections/ServiceOverviewSection/ServiceOverviewSection";
import { SolutionsSection } from "./sections/SolutionsSection/SolutionsSection";
import { TeamSection } from "./sections/TeamSection/TeamSection";
import { TestimonialsSection } from "./sections/TestimonialsSection/TestimonialsSection";
import { WhyChooseUsSection } from "./sections/WhyChooseUsSection/WhyChooseUsSection";

const navigationItems = [
  { label: "Prisguider", href: "#" },
  { label: "Prosjektguider", href: "#" },
  { label: "Byer", href: "#" },
  { label: "Kvalitetssikring", href: "#" },
  { label: "Om oss", href: "#" },
];

export const ElementAboutUs = (): JSX.Element => {
  return (
    <div className="bg-[#f5f6f7] w-full min-h-screen">
      <div className="bg-[#f5f6f7] w-full max-w-[1440px] mx-auto relative">
        <div className="w-full h-20 relative">
          <HeaderSection />
          <div className="absolute top-[30px] left-1/2 transform -translate-x-1/2">
            <NavigationMenu>
              <NavigationMenuList className="flex items-center gap-[18px]">
                {navigationItems.map((item, index) => (
                  <NavigationMenuItem key={index}>
                    <NavigationMenuLink
                      href={item.href}
                      className="inline-flex items-center gap-1.5 [font-family:'Outfit',Helvetica] font-normal text-[#212427] text-base tracking-[0] leading-6 whitespace-nowrap hover:text-[#212427]/80 transition-colors"
                    >
                      {item.label}
                    </NavigationMenuLink>
                  </NavigationMenuItem>
                ))}
              </NavigationMenuList>
            </NavigationMenu>
          </div>
        </div>

        <div className="px-[135px] py-6">
          <Breadcrumb>
            <BreadcrumbList className="flex items-center gap-2">
              <BreadcrumbItem className="flex items-center gap-1 opacity-70">
                <img className="w-6 h-6" alt="Frame" src="/frame.svg" />
                <BreadcrumbLink
                  href="#"
                  className="font-normal-regular font-[number:var(--normal-regular-font-weight)] text-[#212427] text-[length:var(--normal-regular-font-size)] tracking-[var(--normal-regular-letter-spacing)] leading-[var(--normal-regular-line-height)] [font-style:var(--normal-regular-font-style)]"
                >
                  Tak24
                </BreadcrumbLink>
              </BreadcrumbItem>
              <BreadcrumbSeparator>
                <img
                  className="w-6 h-6"
                  alt="Arrow right"
                  src="/arrow--right.svg"
                />
              </BreadcrumbSeparator>
              <BreadcrumbItem>
                <span className="font-normal-regular font-[number:var(--normal-regular-font-weight)] text-[#212427] text-[length:var(--normal-regular-font-size)] tracking-[var(--normal-regular-letter-spacing)] leading-[var(--normal-regular-line-height)] [font-style:var(--normal-regular-font-style)]">
                  Om oss
                </span>
              </BreadcrumbItem>
            </BreadcrumbList>
          </Breadcrumb>
        </div>

        <div className="w-full">
          <TeamSection />
        </div>

        <div className="w-full px-[185px] py-8">
          <img
            className="w-full max-w-[1070px] h-[447px] mx-auto rounded-2xl object-cover"
            alt="Image"
            src="/image.png"
          />
        </div>

        <div className="w-full">
          <ServiceOverviewSection />
        </div>

        <div className="w-full">
          <HeroSection />
        </div>

        <div className="w-full">
          <SolutionsSection />
        </div>

        <div className="w-full">
          <WhyChooseUsSection />
        </div>

        <div className="w-full">
          <TestimonialsSection />
        </div>

        <div className="w-full">
          <OurServicesSection />
        </div>

        <div className="w-full">
          <FAQSection />
        </div>

        <div className="w-full">
          <FooterSection />
        </div>
      </div>
    </div>
  );
};
