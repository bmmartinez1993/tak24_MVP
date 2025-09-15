import React from "react";
import { Card, CardContent } from "../../../../components/ui/card";

export const FAQSection = (): JSX.Element => {
  const teamMembers = [
    {
      name: "Jan Haaverstad",
      position: "CEO",
      image: "/image-116.png",
      bgPosition: "bg-[50%_50%]",
    },
    {
      name: "Peder Ohr",
      position: "CEO",
      image: "/image-1.png",
      bgPosition: "bg-[100%_100%]",
    },
    {
      name: "Jonas Eckhart",
      position: "CEO",
      image: "/image-2.png",
      bgPosition: "bg-[100%_100%]",
    },
    {
      name: "Magnus Breili",
      position: "CEO",
      image: "/image-3.png",
      bgPosition: "bg-[100%_100%]",
    },
  ];

  return (
    <section className="flex flex-col w-full items-center gap-10 relative">
      <div className="flex flex-col w-[531px] items-center justify-center gap-2 relative flex-[0_0_auto]">
        <h2 className="relative self-stretch mt-[-1.00px] font-header-h2 font-[number:var(--header-h2-font-weight)] text-[#212427] text-[length:var(--header-h2-font-size)] text-center tracking-[var(--header-h2-letter-spacing)] leading-[var(--header-h2-line-height)] [font-style:var(--header-h2-font-style)]">
          Meet Our Team
        </h2>

        <p className="relative self-stretch font-normal-regular font-[number:var(--normal-regular-font-weight)] text-[#212427] text-[length:var(--normal-regular-font-size)] text-center tracking-[var(--normal-regular-letter-spacing)] leading-[var(--normal-regular-line-height)] [font-style:var(--normal-regular-font-style)]">
          Our team is dedicated to empowering individuals by providing the best
          beauty and wellness connections in Norway!
        </p>
      </div>

      <div className="flex items-center gap-6 relative self-stretch w-full flex-[0_0_auto]">
        {teamMembers.map((member, index) => (
          <Card
            key={index}
            className="flex flex-col items-center relative flex-1 grow bg-bgbg-gray-2 rounded-2xl overflow-hidden"
          >
            <div
              className={`bg-[url(${member.image})] bg-cover ${member.bgPosition} relative self-stretch w-full h-[214px] border-b [border-bottom-style:solid] border-transparent`}
            />

            <CardContent className="flex flex-col items-start gap-5 px-5 py-4 relative self-stretch w-full flex-[0_0_auto]">
              <div className="flex flex-col h-[62px] items-start relative self-stretch w-full">
                <h4 className="relative self-stretch mt-[-1.00px] font-header-h4 font-[number:var(--header-h4-font-weight)] text-[#212427] text-[length:var(--header-h4-font-size)] tracking-[var(--header-h4-letter-spacing)] leading-[var(--header-h4-line-height)] [font-style:var(--header-h4-font-style)]">
                  {member.name}
                </h4>

                <p className="relative self-stretch font-normal-regular font-[number:var(--normal-regular-font-weight)] text-[#212427] text-[length:var(--normal-regular-font-size)] tracking-[var(--normal-regular-letter-spacing)] leading-[var(--normal-regular-line-height)] [font-style:var(--normal-regular-font-style)]">
                  {member.position}
                </p>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </section>
  );
};
