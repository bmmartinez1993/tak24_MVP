import Script from 'next/script';

export default function PartnerPage() {
  return (
    <div className="w-full bg-background">
      {/* This div is where your Typeform will be embedded */}
      <div data-tf-live="01JRSHWCN085QWRRV2R6XXSRRS" className="max-w-[1250px] mx-auto"></div>

      {/* Use the next/script component to load the Typeform script */}
      <Script src="//embed.typeform.com/next/embed.js" strategy="afterInteractive" />
    </div>
  );
}