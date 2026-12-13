import { company } from "@/lib/company";

/** Wordmark próprio: floco de neve num quadrado marinho + nome. Legível a partir de 32 px. */
export function Logo({ tone = "dark" }: { tone?: "dark" | "light" }) {
  const name = company.name.split(" ")[0];
  const rest = company.name.slice(name.length).trim();
  return (
    <span className="flex items-center gap-2.5">
      <svg viewBox="0 0 32 32" aria-hidden="true" className="h-8 w-8 shrink-0">
        <rect width="32" height="32" rx="8" fill={tone === "dark" ? "#0e1b3d" : "#ffffff"} />
        <g stroke={tone === "dark" ? "#ffffff" : "#0e1b3d"} strokeWidth="2.2" strokeLinecap="round" fill="none">
          <path d="M16 6.5v19M7.8 11.25l16.4 9.5M7.8 20.75l16.4-9.5" />
          <path d="m13 8.5 3 2.5 3-2.5M13 23.5l3-2.5 3 2.5" />
        </g>
        <circle cx="25" cy="25" r="3.2" fill="#f59e0b" />
      </svg>
      <span className="flex flex-col leading-none">
        <span className={`font-display text-[1.375rem] ${tone === "dark" ? "text-navy" : "text-white"}`}>{name}</span>
        {rest && (
          <span className={`mt-0.5 text-[0.7rem] font-semibold tracking-[0.08em] ${tone === "dark" ? "text-muted" : "text-brand-100"}`}>
            {rest}
          </span>
        )}
      </span>
    </span>
  );
}
