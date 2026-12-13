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
      ? "btn-wa"
      : "btn-light";
  return (
    <a
      href={whatsappHref(origin, subject)}
      {...(hasWhatsApp ? { target: "_blank", rel: "noopener" } : {})}
      data-track={hasWhatsApp ? "whatsapp_click" : undefined}
      className={`btn ${styles} ${className}`}
    >
      {hasWhatsApp && <WhatsAppIcon className="h-5 w-5" />}
      {label ?? ctaLabel}
    </a>
  );
}
