import type { Metadata } from "next";
import { Instrument_Sans, Instrument_Serif, IBM_Plex_Mono } from "next/font/google";
import { ToastHost } from "@/components/toast";
import "./globals.css";

const sans = Instrument_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-sans",
});

const serif = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-serif",
});

const mono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-mono",
});

export const metadata: Metadata = {
  title: { default: "ZenjiGO – Boda, bajaji and taxi in Zanzibar", template: "%s – ZenjiGO" },
  description:
    "Book boda, bajaji and taxi rides across Zanzibar. Live tracking, a private trip PIN, SMS updates and mobile-money payments.",
  icons: { icon: "/favicon.png" },
};

const themeScript = `try{if(localStorage.getItem('zenjigo_theme')==='dark')document.documentElement.dataset.theme='dark'}catch(e){}`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${sans.variable} ${serif.variable} ${mono.variable}`}>
      <body>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        {children}
        <ToastHost />
      </body>
    </html>
  );
}
