import type { Metadata } from "next";
import { Barlow_Condensed, Manrope } from "next/font/google";
import { MotionConfig } from "motion/react";
import "./globals.css";
import { AudioProvider } from "@/components/AudioProvider";
import MusicPlayer from "@/components/MusicPlayer";
import { TransitionProvider } from "@/components/TransitionProvider";
import { site } from "@/data/site";

const barlowCondensed = Barlow_Condensed({
  subsets: ["latin"],
  weight: ["700", "800", "900"],
  style: ["normal", "italic"],
  variable: "--font-barlow",
});

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
});

const description =
  "Personal portfolio of Razzan Brilliant Nafis, showcasing creative projects, digital design, visual communication, and technology exploration.";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "Razzan Brilliant Nafis | Creative & Digital Generalist",
    template: "%s | Razzan Brilliant Nafis",
  },
  description,
  openGraph: {
    title: "Razzan Brilliant Nafis | Creative & Digital Generalist",
    description,
    type: "website",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${barlowCondensed.variable} ${manrope.variable}`}>
      <body>
        <MotionConfig reducedMotion="user">
          <AudioProvider>
            <TransitionProvider>
              {children}
              <MusicPlayer />
            </TransitionProvider>
          </AudioProvider>
        </MotionConfig>
      </body>
    </html>
  );
}
