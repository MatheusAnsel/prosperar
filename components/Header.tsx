import Link from "next/link";
import { company } from "@/lib/company";
import { services } from "@/content/services";
import { PhoneLink } from "./PhoneLink";
import { Logo } from "./Logo";

const links = [
  { href: "/garantia-electrolux", label: "Garantia" },
  { href: "/pecas-originais", label: "Peças" },
  { href: "/sobre", label: "Sobre" },
  { href: "/contato", label: "Contato" },
];

export function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-line bg-white/95 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3">
        <Link href="/" aria-label={`${company.name}, página inicial`} className="flex min-h-11 items-center">
          <Logo />
        </Link>
        <nav aria-label="Principal" className="hidden items-center gap-5 text-sm font-medium text-slate-700 lg:flex">
          <details className="group relative">
            <summary className="inline-flex min-h-11 cursor-pointer list-none items-center hover:text-primary">Serviços</summary>
            <ul className="absolute left-0 top-11 w-64 rounded-lg border border-slate-200 bg-white p-2 shadow-lg">
              {services.map((s) => (
                <li key={s.slug}>
                  <Link href={`/servicos/${s.slug}`} className="flex min-h-11 items-center rounded-md px-3 hover:bg-surface">
                    {s.name}
                  </Link>
                </li>
              ))}
            </ul>
          </details>
          {links.map((l) => (
            <Link key={l.href} href={l.href} className="inline-flex min-h-11 items-center hover:text-primary">
              {l.label}
            </Link>
          ))}
        </nav>
        <PhoneLink className="btn btn-ghost min-h-11 shrink-0 px-4 text-sm" />
      </div>
      <nav aria-label="Serviços" className="border-t border-slate-100 lg:hidden">
        <ul className="mx-auto flex max-w-6xl gap-5 overflow-x-auto px-4 text-sm whitespace-nowrap text-slate-700">
          {services.map((s) => (
            <li key={s.slug}>
              <Link href={`/servicos/${s.slug}`} className="inline-flex min-h-11 items-center">{s.name}</Link>
            </li>
          ))}
          {links.map((l) => (
            <li key={l.href}>
              <Link href={l.href} className="inline-flex min-h-11 items-center">{l.label}</Link>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
