import { company } from "@/lib/company";
import { CheckIcon } from "./icons";

export function Differentials() {
  return (
    <ul className="grid gap-4 sm:grid-cols-2">
      {company.differentials.map((d) => (
        <li key={d.title} className="flex gap-3 rounded-xl bg-white p-5 shadow-sm ring-1 ring-slate-200">
          <CheckIcon className="mt-0.5 h-5 w-5 shrink-0 text-wa" />
          <div>
            <h3 className="font-semibold text-brand-900">{d.title}</h3>
            <p className="mt-1 text-sm text-slate-600">{d.text}</p>
          </div>
        </li>
      ))}
    </ul>
  );
}
