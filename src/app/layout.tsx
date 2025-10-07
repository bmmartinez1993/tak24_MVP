import type { Metadata } from "next";
import Script from "next/script";
import localFont from "next/font/local";
import { ThemeProvider } from "@/app/components/ThemeProvider";
import ThemeSelector from "@/app/components/ThemeSelector";
import "./styles/globals.css";

const geistSans = localFont({
  src: "./fonts/GeistVF.woff",
  variable: "--font-geist-sans",
  weight: "100 900",
});
const geistMono = localFont({
  src: "./fonts/GeistMonoVF.woff",
  variable: "--font-geist-mono",
  weight: "100 900",
});

export const metadata: Metadata = {
  title: "Tak24 - Få 3 tilbud fra kvalitetssikrede taktekkere",
  description:
    "Tak24 kobler deg med de beste taktekkerne i ditt område. Helt gratis og uforpliktende.",

  // ADD THIS ROBOTS OBJECT
  robots: {
    index: false, // This is the "no-index" instruction
    follow: false, // This tells crawlers not to follow any links on the pages
    googleBot: {
      index: false,
      follow: false,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="no" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased min-h-screen flex flex-col bg-background`}
      >
        <ThemeProvider
          attribute="class"
          enableSystem={false}
          defaultTheme="light" // Set a default theme
          themes={["light", "ocean", "forest"]} // List all available themes
        >
          {/* Main content area */}
          <div className="flex-grow">{children}</div>
          {/* Floating Theme Selector */}
          <div className="fixed top-[80px] right-5 z-50">
            <ThemeSelector />
          </div>
        </ThemeProvider>

        {/* Add the reCAPTCHA Enterprise Script here */}
        <Script
          src={`https://www.google.com/recaptcha/api.js?render=${process.env.NEXT_PUBLIC_RECAPTCHA_V3_SITE_KEY}`}
          strategy="afterInteractive"
        />
      </body>
    </html>
  );
}
