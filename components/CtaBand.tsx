import { CtaWhatsApp } from "./CtaWhatsApp";
import { PhoneLink } from "./PhoneLink";

export function CtaBand({ origin, subject, title = "Precisa de conserto? Peça seu orçamento." }: { origin: string; subject?: string; title?: string }) {
  return (
    <section className="px-4 py-16 md:px-6 md:py-24">
      <div className="mx-auto flex max-w-6xl flex-col items-start gap-8 rounded-[var(--radius-lg)] bg-[radial-gradient(120%_140%_at_0%_0%,#1e3a8a_0%,#0e1b3d_60%)] px-6 py-12 text-white lg:flex-row lg:items-center lg:justify-between md:px-12 md:py-16" data-reveal>
        <p className="font-display max-w-[20ch] text-step-3 md:text-step-4">{title}</p>
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
          <CtaWhatsApp origin={origin} subject={subject} />
          <PhoneLink className="btn btn-ghost-dark" />
        </div>
      </div>
    </section>
  );
}
