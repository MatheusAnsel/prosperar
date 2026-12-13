import Image from "next/image";
import { BadgeCheck, CalendarDays, Store, Wrench } from "lucide-react";
import { company } from "@/lib/company";

/** Faixa de prova logo abaixo do hero. Só dados reais de lib/company.ts. */
export function TrustBar() {
  const logo = company.brandAssets.electroluxLogo;
  const items = [
    { icon: BadgeCheck, text: company.isAuthorized ? "Autorizada Electrolux" : "Especialista Electrolux" },
    { icon: CalendarDays, text: `Desde ${company.foundingYear}` },
    { icon: Store, text: "Loja física em Parada de Lucas" },
    { icon: Wrench, text: "Peças originais" },
  ];
  return (
    <div className="border-b border-line bg-white">
      <ul className="mx-auto grid max-w-6xl grid-cols-2 gap-x-4 gap-y-3 px-4 pt-14 pb-6 text-sm font-semibold text-navy md:grid-cols-4 md:px-6 md:pt-8 md:pb-8">
        {items.map(({ icon: Icon, text }, i) => (
          <li key={text} className="flex items-center gap-2.5">
            {i === 0 && logo ? (
              <Image src={logo.src} alt="Assistência técnica autorizada Electrolux" width={logo.width} height={logo.height} className="h-6 w-auto" />
            ) : (
              <Icon aria-hidden="true" className="h-5 w-5 shrink-0 text-primary" strokeWidth={2} />
            )}
            {text}
          </li>
        ))}
      </ul>
    </div>
  );
}
