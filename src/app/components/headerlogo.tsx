// components/HeaderLogo.tsx
import Image from "next/image";

export default function HeaderLogo() {
  return (
    <div className="bg-white border-b border-['#F4F4F4'] flex flex-row justify-center w-full py-[18px]">
      <Image
        src="/images/logo.svg"
        alt="Logo Icon"
        width={90}
        height={40}
      />
    </div>
  );
}
