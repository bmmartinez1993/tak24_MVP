// components/Breadcrumb.js
import React from 'react';
import Image from 'next/image';
import Link from 'next/link';

// Define the type for a single breadcrumb item
type BreadcrumbItem = {
  label: string;
  href: string;
};

// Define the props for the component
type BreadcrumbProps = {
  items: BreadcrumbItem[];
};

const Breadcrumb = ({ items }: BreadcrumbProps): JSX.Element => {
  return (
    <nav aria-label="breadcrumb">
      <ol className="flex flex-row items-center gap-2">
        {items.map((item, index) => (
          <li key={index} className="flex flex-row items-center gap-2">
            {/* Add separator arrow before items, but not for the first one */}
            {index > 0 && (
              <Image
                src="/images/right_nav.svg"
                alt="Separator"
                width={24}
                height={24}
              />
            )}
            
            {/* Render a link for all items except the very last one */}
            {index < items.length - 1 ? (
              <Link href={item.href} className="flex flex-row items-center gap-1 font-outfit text-[16px] text-[#212427] hover:underline">
                {/* Special case for the "Home" icon */}
                {index === 0 && (
                  <Image
                    src="/images/home_nav.svg"
                    alt="Home"
                    width={24}
                    height={24}
                  />
                )}
                <span>{item.label}</span>
              </Link>
            ) : (
              // The last item is the current page, so it's not a link
              <span className="font-outfit text-[16px] text-[#555759]" aria-current="page">
                {item.label}
              </span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
};

export default Breadcrumb;