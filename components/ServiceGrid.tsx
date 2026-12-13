import Link from "next/link";
import { services } from "@/content/services";

export function ServiceGrid({ exclude }: { exclude?: string }) {
  const list = services.filter((s) => s.slug !== exclude);
  return (
    <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {list.map((s) => (
        <li key={s.slug}>
          <Link
            href={`/servicos/${s.slug}`}
            className="flex h-full flex-col rounded-xl border border-slate-200 bg-white p-5 transition hover:border-brand-600 hover:shadow-md"
          >
            <h3 className="text-lg font-semibold text-brand-900">{s.serviceType}</h3>
            <p className="mt-2 flex-1 text-sm text-slate-600">{s.summary}</p>
            <span className="mt-4 text-sm font-semibold text-brand-700">Ver detalhes</span>
          </Link>
        </li>
      ))}
    </ul>
  );
}
