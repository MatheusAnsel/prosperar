import { company } from "@/lib/company";
import { CheckIcon } from "./icons";

export function Differentials() {
  return (
    <ul className="grid gap-x-10 gap-y-6 sm:grid-cols-2">
      {company.differentials.map((d) => (
        <li key={d.title} className="flex gap-3 border-t border-brand-900/15 pt-4">
          <CheckIcon className="mt-0.5 h-5 w-5 shrink-0 text-brand-700" />
          <div>
            <h3 className="text-lg font-bold text-brand-900">{d.title}</h3>
            <p className="mt-1 text-slate-700">{d.text}</p>
          </div>
        </li>
      ))}
    </ul>
  );
}
