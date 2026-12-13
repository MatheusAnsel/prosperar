"use client";

import { usePathname } from "next/navigation";
import { company, hasWhatsApp, phoneHref, whatsappHref } from "@/lib/company";
import { PhoneIcon, WhatsAppIcon } from "./icons";

/**
 * Mobile: barra fixa inferior Ligar | WhatsApp, com espaçador para não cobrir o rodapé nem o CTA.
 * Desktop: botão flutuante. Sem WhatsApp configurado, a barra mostra só Ligar e o flutuante some.
 */
export function WhatsAppFloat() {
  const pathname = usePathname();
  const wa = hasWhatsApp ? whatsappHref(pathname) : null;
  return (
    <>
      <div aria-hidden="true" className="h-[76px] md:hidden" />
      <nav
        aria-label="Contato rápido"
        className="fixed inset-x-0 bottom-0 z-50 grid grid-cols-2 gap-2 border-t border-line bg-white/95 p-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] backdrop-blur md:hidden"
      >
        <a href={phoneHref(company.phones[0])} data-track="phone_click" className="btn btn-ghost px-3">
          <PhoneIcon className="h-5 w-5" />
          Ligar
        </a>
        {wa ? (
          <a href={wa} target="_blank" rel="noopener" data-track="whatsapp_click" className="btn btn-wa px-3">
            <WhatsAppIcon className="h-5 w-5" />
            WhatsApp
          </a>
        ) : (
          <a href="/contato#orcamento" className="btn bg-primary px-3 text-white">Orçamento</a>
        )}
      </nav>
      {wa && (
        <a
          href={wa}
          target="_blank"
          rel="noopener"
          data-track="whatsapp_click"
          aria-label="Conversar no WhatsApp"
          className="fixed right-6 bottom-6 z-50 hidden h-14 w-14 items-center justify-center rounded-full bg-wa text-white shadow-lg hover:bg-wa-dark md:flex"
        >
          <WhatsAppIcon className="h-7 w-7" />
        </a>
      )}
    </>
  );
}
