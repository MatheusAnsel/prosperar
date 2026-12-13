import Image from "next/image";
import { company, brandLabel } from "@/lib/company";
import { PhoneLink } from "./PhoneLink";
import { PinIcon } from "./icons";

/** Cartão da loja no hero. Com foto da fachada cadastrada, ela aparece no topo. */
export function StoreCard() {
  return (
    <div className="overflow-hidden rounded-2xl bg-white text-slate-800 shadow-2xl ring-1 ring-black/5">
      {company.photos.storefront && (
        <Image
          src={company.photos.storefront}
          alt={`Fachada da loja ${company.name} na ${company.address.street}, ${company.address.neighborhood}`}
          width={1200}
          height={800}
          priority
          sizes="(min-width: 1152px) 480px, 45vw"
          className="aspect-[3/2] w-full object-cover"
        />
      )}
      <div className="p-6">
        <p className="inline-flex rounded-full bg-brand-50 px-3 py-1 text-xs font-semibold text-brand-800">{brandLabel}</p>
        <p className="mt-4 text-2xl font-bold text-brand-900">{company.name}</p>
        <p className="mt-1 text-sm text-slate-600">Desde {company.foundingYear} na Zona Norte do Rio</p>
        <div className="mt-5 flex gap-3 text-sm">
          <PinIcon className="mt-0.5 h-5 w-5 shrink-0 text-brand-700" />
          <p>
            {company.address.street}
            <br />
            {company.address.neighborhood}, {company.address.city}/{company.address.state}
          </p>
        </div>
        <ul className="mt-5 grid grid-cols-2 gap-3">
          {company.serviceModes.map((m) => (
            <li key={m} className="rounded-xl bg-slate-50 px-3 py-3 text-center text-sm font-semibold text-brand-900 ring-1 ring-slate-200">
              {m}
            </li>
          ))}
        </ul>
        <div className="mt-5 flex flex-col gap-1 border-t border-slate-100 pt-4 text-sm font-semibold text-brand-700">
          {company.phones.map((p) => (
            <PhoneLink key={p} phone={p} className="hover:underline" />
          ))}
        </div>
      </div>
    </div>
  );
}
