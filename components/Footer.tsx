import Link from "next/link";
import { company, brandLabel, fullAddress } from "@/lib/company";
import { services } from "@/content/services";
import { PhoneLink } from "./PhoneLink";
import { formatOpeningHours } from "@/lib/hours";

export function Footer() {
  const hours = formatOpeningHours();
  return (
    <footer className="mt-16 bg-brand-900 text-brand-100">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-12 md:grid-cols-3">
        <div>
          <p className="text-lg font-bold text-white">{company.name}</p>
          <p className="mt-1 text-sm">{brandLabel}</p>
          <address className="mt-4 text-sm not-italic leading-relaxed">
            {company.address.street}
            <br />
            {company.address.neighborhood}, {company.address.city}/{company.address.state}
            <br />
            CEP {company.address.postalCode}
          </address>
          <ul className="mt-4 space-y-1 text-sm">
            {company.phones.map((p) => (
              <li key={p}>
                <PhoneLink phone={p} className="hover:text-white" />
              </li>
            ))}
            {company.email && (
              <li>
                <a href={`mailto:${company.email}`} className="hover:text-white">
                  {company.email}
                </a>
              </li>
            )}
          </ul>
          <ul className="mt-4 space-y-0.5 text-sm">
            {hours.length > 0 ? hours.map((h) => <li key={h}>{h}</li>) : <li>{company.openingHoursFallback}</li>}
          </ul>
        </div>
        <div>
          <p className="font-semibold text-white">Serviços</p>
          <ul className="mt-3 space-y-2 text-sm">
            {services.map((s) => (
              <li key={s.slug}>
                <Link href={`/servicos/${s.slug}`} className="hover:text-white">
                  Conserto de {s.name.toLowerCase()}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <p className="font-semibold text-white">Institucional</p>
          <ul className="mt-3 space-y-2 text-sm">
            <li><Link href="/garantia-electrolux" className="hover:text-white">Garantia Electrolux</Link></li>
            <li><Link href="/pecas-originais" className="hover:text-white">Peças originais</Link></li>
            <li><Link href="/sobre" className="hover:text-white">Sobre a empresa</Link></li>
            <li><Link href="/contato" className="hover:text-white">Contato</Link></li>
            <li><Link href="/politica-de-privacidade" className="hover:text-white">Política de privacidade</Link></li>
            {company.social.instagram && <li><a href={company.social.instagram} rel="noopener" className="hover:text-white">Instagram</a></li>}
            {company.social.facebook && <li><a href={company.social.facebook} rel="noopener" className="hover:text-white">Facebook</a></li>}
          </ul>
        </div>
      </div>
      <div className="border-t border-brand-800">
        <p className="mx-auto max-w-6xl px-4 py-5 text-xs text-brand-200">
          {company.legalName} · CNPJ {company.cnpj} · {fullAddress}.{" "}
          {company.isAuthorized
            ? "Electrolux é marca registrada de seu titular, usada aqui na condição de assistência técnica autorizada."
            : "Electrolux é marca registrada de seu titular. Empresa independente, sem vínculo com o fabricante."}
        </p>
      </div>
    </footer>
  );
}
