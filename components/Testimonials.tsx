import { company } from "@/lib/company";
import { Section } from "./Section";

/** Só renderiza com depoimentos reais cadastrados em company.testimonials. */
export function Testimonials() {
  if (company.testimonials.length === 0) return null;
  return (
    <Section title="O que dizem nossos clientes" tone="muted">
      <ul className="grid gap-4 md:grid-cols-3">
        {company.testimonials.map((t) => (
          <li key={`${t.name}-${t.date}`} className="rounded-xl bg-white p-5 shadow-sm ring-1 ring-slate-200">
            <blockquote className="text-slate-700">&ldquo;{t.text}&rdquo;</blockquote>
            <p className="mt-3 text-sm font-semibold text-brand-900">
              {t.name}
              {t.neighborhood && <span className="font-normal text-slate-600">, {t.neighborhood}</span>}
            </p>
            {t.sourceUrl && (
              <a href={t.sourceUrl} rel="noopener" className="mt-1 inline-block text-xs text-brand-700 underline">
                Ver avaliação original
              </a>
            )}
          </li>
        ))}
      </ul>
    </Section>
  );
}
