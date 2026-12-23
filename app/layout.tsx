import type { Metadata, Viewport } from "next";
import { DM_Sans, Instrument_Serif } from "next/font/google";
import { SmoothScroll } from "@/components/SmoothScroll";
import { SiteBar } from "@/components/landing/SiteBar";
import "../public/walk/navigation.css";
import CursorDogMount from "@/components/landing/CursorDog/CursorDogMount";
import "./globals.css";

const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap",
});

const instrumentSerif = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  variable: "--font-display",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Borkd — Dog-friendly, made certain.",
  description:
    "Think Google Maps, but made for your dog's unique needs. Borkd cuts through the guesswork — so every outing is one you can actually look forward to.",
  metadataBase: new URL("https://www.borkd.app"),
  openGraph: {
    title: "Borkd — Good places, found.",
    description:
      "Borkd maps Sydney cafés, parks and beaches so you can check where dogs are welcome.",
    url: "https://www.borkd.app",
    siteName: "Borkd",
    locale: "en_AU",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Borkd — Good places, found.",
    description:
      "Borkd maps Sydney cafés, parks and beaches so you can check where dogs are welcome.",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${dmSans.variable} ${instrumentSerif.variable} antialiased`}
    >
      <body className="bg-background-brand text-content-primary font-sans">
        <SiteBar />
        <SmoothScroll />
        <CursorDogMount />
        <div id="smooth-wrapper">
          <div id="smooth-content">
            {children}
          </div>
        </div>
      </body>
    </html>
  );
}
