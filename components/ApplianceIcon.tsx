/** Ilustrações em linha (sem marcas de terceiros). */
type Props = { slug: string; className?: string };

const common = { fill: "none", stroke: "currentColor", strokeWidth: 1.6, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };

export function ApplianceIcon({ slug, className }: Props) {
  switch (slug) {
    case "conserto-de-geladeira":
      return (
        <svg viewBox="0 0 48 48" aria-hidden="true" className={className} {...common}>
          <rect x="12" y="4" width="24" height="40" rx="3" />
          <path d="M12 18h24M16 9v5M16 23v8M18 44v2M30 44v2" />
        </svg>
      );
    case "conserto-de-freezer":
      return (
        <svg viewBox="0 0 48 48" aria-hidden="true" className={className} {...common}>
          <rect x="4" y="16" width="40" height="24" rx="3" />
          <path d="M4 22h40M18 19h12M24 27v8M20.5 29l7 4M27.5 29l-7 4M9 40v3M39 40v3" />
        </svg>
      );
    case "conserto-de-maquina-de-lavar":
      return (
        <svg viewBox="0 0 48 48" aria-hidden="true" className={className} {...common}>
          <rect x="8" y="4" width="32" height="40" rx="3" />
          <path d="M8 13h32M13 8.5h6M33 8.5h.01" />
          <circle cx="24" cy="28" r="10" />
          <path d="M17 29c3-2 5 2 7 0s4-2 7 0" />
        </svg>
      );
    case "conserto-de-lava-e-seca":
      return (
        <svg viewBox="0 0 48 48" aria-hidden="true" className={className} {...common}>
          <rect x="8" y="4" width="32" height="40" rx="3" />
          <path d="M8 13h32M13 8.5h6M29 8.5h6" />
          <circle cx="24" cy="28" r="10" />
          <path d="M20 31c0-3 4-3 4-6M26 31c0-3 4-3 4-6" />
        </svg>
      );
    case "conserto-de-micro-ondas":
      return (
        <svg viewBox="0 0 48 48" aria-hidden="true" className={className} {...common}>
          <rect x="4" y="10" width="40" height="28" rx="3" />
          <rect x="9" y="15" width="24" height="18" rx="2" />
          <path d="M38 16v2M38 22v2M38 28v2M15 21c2-1.5 4 1.5 6 0s4-1.5 6 0M15 27c2-1.5 4 1.5 6 0s4-1.5 6 0" />
        </svg>
      );
    case "ar-condicionado":
      return (
        <svg viewBox="0 0 48 48" aria-hidden="true" className={className} {...common}>
          <rect x="4" y="8" width="40" height="16" rx="3" />
          <path d="M9 19h30M14 30c-1 3 1 5 0 8M24 30c-1 3 1 5 0 8M34 30c-1 3 1 5 0 8" />
        </svg>
      );
    case "pecas":
      return (
        <svg viewBox="0 0 48 48" aria-hidden="true" className={className} {...common}>
          <circle cx="24" cy="24" r="7" />
          <path d="M24 5v6M24 37v6M5 24h6M37 24h6M10.6 10.6l4.2 4.2M33.2 33.2l4.2 4.2M10.6 37.4l4.2-4.2M33.2 14.8l4.2-4.2" />
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 48 48" aria-hidden="true" className={className} {...common}>
          <path d="M30 6a9 9 0 0 0-8.5 12L7 32.5a3.5 3.5 0 0 0 5 5L26.5 23A9 9 0 0 0 38 14l-5 5-5-1-1-5 5-5z" />
        </svg>
      );
  }
}
