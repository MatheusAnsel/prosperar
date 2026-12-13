import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { company, brandLabel } from "@/lib/company";
import { siteUrl } from "@/lib/site";
import "./globals.css";

// Inter variável (subset latin, OFL) servida localmente: build sem depender da rede.
const inter = localFont({
  src: "./fonts/inter-latin-wght.woff2",
  weight: "100 900",
  variable: "--font-inter",
  display: "swap",
});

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
