import { CtaWhatsApp } from "./CtaWhatsApp";
import { PhoneLink } from "./PhoneLink";

export function CtaBand({ origin, subject, title = "Precisa de conserto? Peça seu orçamento." }: { origin: string; subject?: string; title?: string }) {
  return (
    <section className="bg-brand-700 text-white">
      <div className="mx-auto flex max-w-6xl flex-col items-start gap-5 px-4 py-10 md:flex-row md:items-center md:justify-between">
        <p className="font-display text-3xl md:text-4xl">{title}</p>
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
          <CtaWhatsApp origin={origin} subject={subject} variant="light" />
          <PhoneLink className="justify-center rounded-lg border border-white/50 px-5 py-3 font-semibold hover:bg-white/10" />
        </div>
      </div>
    </section>
  );
}
