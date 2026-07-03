import type { Metadata } from "next";
import { Space_Grotesk, Inter } from "next/font/google";
import "./globals.css";
import { WAFloat } from "@/components/WAFloat";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-display",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-body",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Hometown Dedetizadora – Controle de Pragas em Brasília e Anápolis",
  description:
    "Controle integrado de pragas com produtos certificados pela ANVISA. Seguro para sua família, pets e meio ambiente. Brasília/DF e Anápolis/GO.",
  keywords:
    "dedetizadora brasília, controle de pragas DF, dedetização anápolis, ANVISA",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="pt-BR" className={`${spaceGrotesk.variable} ${inter.variable}`}>
      <body className="font-body">
        {children}
        <WAFloat />
      </body>
    </html>
  );
}
