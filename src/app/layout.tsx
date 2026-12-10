import type { Metadata } from "next";
import { Archivo, Manrope } from "next/font/google";
import "./globals.css";
import Nav from "@/components/Nav";
import { site } from "@/data/site";

const archivo = Archivo({ subsets: ["latin"], variable: "--font-archivo", axes: ["wdth"] });
const manrope = Manrope({ subsets: ["latin"], variable: "--font-manrope" });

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
    <html lang="en" className={`${archivo.variable} ${manrope.variable}`}>
      <body>
        <Nav />
        <main className="min-h-screen pt-20">{children}</main>
        <footer className="flex flex-wrap items-center justify-between gap-4 border-t border-navy px-5 py-8 text-sm text-mute md:px-10">
          <span>{site.name}</span>
          <div className="flex flex-wrap items-center gap-6">
            <a href={`mailto:${site.email}`} className="hover:text-ice">
              {site.email}
            </a>
            {site.linkedin && (
              <a
                href={site.linkedin}
                target="_blank"
                rel="noreferrer"
                className="hover:text-ice"
              >
                LinkedIn
              </a>
            )}
            {site.instagram && (
              <a
                href={site.instagram}
                target="_blank"
                rel="noreferrer"
                className="hover:text-ice"
              >
                Instagram
              </a>
            )}
          </div>
        </footer>
      </body>
    </html>
  );
}
