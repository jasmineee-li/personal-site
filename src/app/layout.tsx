import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { Cardo } from "next/font/google";
import "./globals.css";
import SiteHeader from "./components/SiteHeader";
import Footer from "./components/Footer";
import WarmAmbience from "./components/WarmAmbience";

const geistSans = localFont({
  src: "./fonts/GeistVF.woff",
  variable: "--font-geist-sans",
  weight: "100 900",
});

const cardo = Cardo({
  weight: ["400", "700"],
  style: ["normal", "italic"],
  subsets: ["latin", "latin-ext"],
  variable: "--font-cardo",
  display: "swap",
});

const description =
  "AI policy researcher working on compute verification, China's AI landscape, and AI auditing.";

export const metadata: Metadata = {
  title: "Jasmine Li",
  description,
  openGraph: {
    title: "Jasmine Li",
    description,
    url: "https://jasminexli.com",
    siteName: "Jasmine Li",
    type: "website",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning className={cardo.variable}>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){if(localStorage.getItem('theme')!=='light'){document.documentElement.setAttribute('data-theme','dark')}})()`,
          }}
        />
      </head>
      <body className={`${geistSans.variable} antialiased`}>
        <div className="relative">
          <WarmAmbience />
          <SiteHeader />
          <main className="px-6 max-w-[660px] mx-auto w-full relative z-[1]">
            {children}
          </main>
          <Footer />
        </div>
      </body>
    </html>
  );
}
