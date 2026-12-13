import Link from "next/link";
import { services } from "@/content/services";
import { ApplianceIcon } from "./ApplianceIcon";

/** Lista de serviços em linhas, como uma ordem de serviço. */
export function ServiceGrid({ exclude }: { exclude?: string }) {
  const list = services.filter((s) => s.slug !== exclude);
  return (
    <ul className="grid border-t border-brand-900/15 lg:grid-cols-2 lg:gap-x-12">
      {list.map((s) => (
        <li key={s.slug} className="border-b border-brand-900/15">
          <Link href={`/servicos/${s.slug}`} className="group flex items-start gap-4 py-5">
            <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-md bg-brand-50 text-brand-700 group-hover:bg-brand-700 group-hover:text-white">
              <ApplianceIcon slug={s.slug} className="h-8 w-8" />
            </span>
            <span className="min-w-0 flex-1">
              <span className="font-display block text-2xl text-brand-900 group-hover:text-brand-700">{s.serviceType}</span>
              <span className="mt-1 block text-slate-600">{s.summary}</span>
            </span>
            <svg viewBox="0 0 24 24" aria-hidden="true" className="mt-2 h-5 w-5 shrink-0 text-brand-700" fill="none" stroke="currentColor" strokeWidth={2.2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="m9 5 7 7-7 7" />
            </svg>
          </Link>
        </li>
      ))}
    </ul>
  );
}
