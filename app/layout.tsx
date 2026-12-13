import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import { company, brandLabel } from "@/lib/company";
import { siteUrl } from "@/lib/site";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: `${company.name} | ${brandLabel} na Zona Norte do RJ`,
    template: `%s | ${company.name}`,
  },
  description: `${brandLabel} em Parada de Lucas, Zona Norte do Rio. Conserto de geladeira, freezer, máquina de lavar, micro-ondas e ar-condicionado.`,
  applicationName: company.name,
  formatDetection: { telephone: false },
  openGraph: { type: "website", locale: "pt_BR", siteName: company.name },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = {
  themeColor: "#072c47",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR" className={inter.variable}>
      <body className="font-sans">{children}</body>
    </html>
  );
}
