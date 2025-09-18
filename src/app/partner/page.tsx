import Head from 'next/head';
import Script from 'next/script';

export default function PartnerPage() {
  return (
    <>
      <Head>
        <title>Bli Partner | Tak24</title>
      </Head>
      
      {/* This div is where your Typeform will be embedded */}
      <div data-tf-live="01JRSHWCN085QWRRV2R6XXSRRS"></div>

      {/* Use the next/script component to load the Typeform script */}
      <Script src="//embed.typeform.com/next/embed.js" strategy="afterInteractive" />
    </>
  );
}