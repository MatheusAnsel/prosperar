import Link from "next/link";
import { services } from "@/content/services";
import { ApplianceIcon } from "./ApplianceIcon";

export function ServiceGrid({ exclude }: { exclude?: string }) {
  const list = services.filter((s) => s.slug !== exclude);
  return (
    <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {list.map((s) => (
        <li key={s.slug}>
          <Link
            href={`/servicos/${s.slug}`}
            className="group flex h-full flex-col rounded-2xl border border-slate-200 bg-white p-6 transition hover:-translate-y-0.5 hover:border-brand-600 hover:shadow-lg"
          >
            <span className="flex h-14 w-14 items-center justify-center rounded-xl bg-brand-50 text-brand-700 transition group-hover:bg-brand-700 group-hover:text-white">
              <ApplianceIcon slug={s.slug} className="h-9 w-9" />
            </span>
            <h3 className="mt-4 text-lg font-semibold text-brand-900">{s.serviceType}</h3>
            <p className="mt-2 flex-1 text-sm text-slate-600">{s.summary}</p>
            <span className="mt-4 text-sm font-semibold text-brand-700">Ver detalhes</span>
          </Link>
        </li>
      ))}
    </ul>
  );
}
