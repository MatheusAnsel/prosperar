import type { Faq } from "@/content/types";
import { JsonLd } from "./JsonLd";
import { faqSchema } from "@/lib/schema";

/** <details> nativo: acessível e sem JavaScript. Emite schema FAQPage. */
export function FAQ({ items }: { items: Faq[] }) {
  if (items.length === 0) return null;
  return (
    <>
      <div className="divide-y divide-slate-200 rounded-xl border border-slate-200 bg-white">
        {items.map((f) => (
          <details key={f.question} className="group p-5">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-semibold text-brand-900">
              {f.question}
              <span aria-hidden="true" className="text-xl text-brand-700 transition group-open:rotate-45">+</span>
            </summary>
            <p className="mt-3 text-slate-700">{f.answer}</p>
          </details>
        ))}
      </div>
      <JsonLd data={faqSchema(items)} />
    </>
  );
}
