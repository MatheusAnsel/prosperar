import { company, phoneHref } from "@/lib/company";
import { PhoneIcon } from "./icons";

export function PhoneLink({
  phone = company.phones[0],
  className = "",
  showIcon = true,
}: {
  phone?: string;
  className?: string;
  showIcon?: boolean;
}) {
  return (
    <a href={phoneHref(phone)} data-track="phone_click" className={`inline-flex items-center gap-1.5 ${className}`}>
      {showIcon && <PhoneIcon className="h-4 w-4" />}
      {phone}
    </a>
  );
}
