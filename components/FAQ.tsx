import { ChevronDown } from "lucide-react";
import type { Faq } from "@/content/types";
import { JsonLd } from "./JsonLd";
import { faqSchema } from "@/lib/schema";

/** <details> nativo: acessível e sem JavaScript. Emite schema FAQPage. */
export function FAQ({ items }: { items: Faq[] }) {
  if (items.length === 0) return null;
  return (
    <>
      <div className="divide-y divide-line rounded-[var(--radius-lg)] border border-line bg-white">
        {items.map((f) => (
          <details key={f.question} className="group">
            <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 px-6 py-4 font-semibold text-navy [&::-webkit-details-marker]:hidden">
              {f.question}
              <ChevronDown aria-hidden="true" className="h-5 w-5 shrink-0 text-primary transition-transform duration-200 group-open:rotate-180" />
            </summary>
            <div className="faq-panel">
              <div className="overflow-hidden">
                <p className="px-6 pb-6 text-muted">{f.answer}</p>
              </div>
            </div>
          </details>
        ))}
      </div>
      <JsonLd data={faqSchema(items)} />
    </>
  );
}
