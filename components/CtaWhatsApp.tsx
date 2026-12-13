import { ctaLabel, hasWhatsApp, whatsappHref } from "@/lib/company";
import { WhatsAppIcon } from "./icons";

type Props = {
  origin: string;
  subject?: string;
  label?: string;
  variant?: "primary" | "light";
  className?: string;
};

export function CtaWhatsApp({ origin, subject, label, variant = "primary", className = "" }: Props) {
  const styles =
    variant === "primary"
      ? "bg-wa text-white hover:bg-wa-dark"
      : "bg-white text-brand-900 hover:bg-brand-50";
  return (
    <a
      href={whatsappHref(origin, subject)}
      {...(hasWhatsApp ? { target: "_blank", rel: "noopener" } : {})}
      data-track={hasWhatsApp ? "whatsapp_click" : undefined}
      className={`inline-flex items-center justify-center gap-2 rounded-lg px-5 py-3 font-semibold shadow-sm transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 ${styles} ${className}`}
    >
      {hasWhatsApp && <WhatsAppIcon className="h-5 w-5" />}
      {label ?? ctaLabel}
    </a>
  );
}
