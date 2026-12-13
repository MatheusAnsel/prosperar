import Link from "next/link";
import { services } from "@/content/services";
import { hasWhatsApp, whatsappHref } from "@/lib/company";
import { ApplianceIcon } from "./ApplianceIcon";
import { WhatsAppIcon } from "./icons";

/**
 * Card inteiro abre o WhatsApp com a mensagem do serviço (link esticado por ::after).
 * "Ver detalhes" fica acima do link esticado e leva à página do serviço (link interno para SEO).
 */
export function ServiceGrid({ exclude, origin = "/" }: { exclude?: string; origin?: string }) {
  const list = services.filter((s) => s.slug !== exclude);
  return (
    <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {list.map((s) => (
        <li
          key={s.slug}
          className="group relative flex flex-col rounded-[var(--radius-lg)] border border-line bg-white p-6 transition duration-200 hover:-translate-y-0.5 hover:border-primary/40 hover:shadow-[var(--shadow-soft)] focus-within:border-primary"
        >
          <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-surface text-primary">
            <ApplianceIcon slug={s.slug} className="h-8 w-8" />
          </span>
          <h3 className="mt-6 text-step-1 text-navy">
            <a
              href={whatsappHref(origin, s.serviceType)}
              {...(hasWhatsApp ? { target: "_blank", rel: "noopener" } : {})}
              data-track={hasWhatsApp ? "whatsapp_click" : undefined}
              className="after:absolute after:inset-0 after:rounded-[var(--radius-lg)] after:content-[''] focus-visible:outline-none"
            >
              {s.serviceType}
            </a>
          </h3>
          <p className="mt-2 flex-1 text-muted">{s.summary}</p>
          <div className="mt-6 flex items-center justify-between gap-4 text-sm font-semibold">
            <span className="inline-flex items-center gap-2 text-wa">
              {hasWhatsApp && <WhatsAppIcon className="h-4 w-4" />}
              Pedir orçamento
            </span>
            <Link href={`/servicos/${s.slug}`} className="relative z-10 inline-flex min-h-11 items-center text-primary underline-offset-4 hover:underline">
              Ver detalhes
            </Link>
          </div>
        </li>
      ))}
    </ul>
  );
}
