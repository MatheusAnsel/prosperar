import Link from "next/link";
import { company, brandLabel } from "@/lib/company";
import { services } from "@/content/services";
import { PhoneLink } from "./PhoneLink";

const links = [
  { href: "/garantia-electrolux", label: "Garantia" },
  { href: "/pecas-originais", label: "Peças" },
  { href: "/sobre", label: "Sobre" },
  { href: "/contato", label: "Contato" },
];

export function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/95 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3">
        <Link href="/" className="flex flex-col leading-tight">
          <span className="font-display text-xl whitespace-nowrap text-brand-900 sm:text-2xl">{company.name}</span>
          <span className="hidden text-xs text-slate-600 sm:block">{brandLabel}</span>
        </Link>
        <nav aria-label="Principal" className="hidden items-center gap-5 text-sm font-medium text-slate-700 lg:flex">
          <details className="group relative">
            <summary className="cursor-pointer list-none hover:text-brand-700">Serviços</summary>
            <ul className="absolute left-0 top-8 w-64 rounded-lg border border-slate-200 bg-white p-2 shadow-lg">
              {services.map((s) => (
                <li key={s.slug}>
                  <Link href={`/servicos/${s.slug}`} className="block rounded px-3 py-2 hover:bg-brand-50">
                    {s.name}
                  </Link>
                </li>
              ))}
            </ul>
          </details>
          {links.map((l) => (
            <Link key={l.href} href={l.href} className="hover:text-brand-700">
              {l.label}
            </Link>
          ))}
        </nav>
        <PhoneLink className="shrink-0 rounded-lg bg-brand-700 px-3 py-2 text-sm font-semibold whitespace-nowrap text-white hover:bg-brand-800" />
      </div>
      <nav aria-label="Serviços" className="border-t border-slate-100 lg:hidden">
        <ul className="mx-auto flex max-w-6xl gap-4 overflow-x-auto px-4 py-2 text-sm whitespace-nowrap text-slate-700">
          {services.map((s) => (
            <li key={s.slug}>
              <Link href={`/servicos/${s.slug}`}>{s.name}</Link>
            </li>
          ))}
          {links.map((l) => (
            <li key={l.href}>
              <Link href={l.href}>{l.label}</Link>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
