/** Seção com o ritmo padrão: 64 px no mobile, 96 px no desktop; título → conteúdo 32/48 px. */
export function Section({
  id,
  title,
  subtitle,
  children,
  className = "",
  tone = "white",
}: {
  id?: string;
  title?: string;
  subtitle?: string;
  children: React.ReactNode;
  className?: string;
  tone?: "white" | "muted";
}) {
  return (
    <section id={id} className={`${tone === "muted" ? "bg-surface" : ""} py-16 md:py-24 ${className}`}>
      <div className="mx-auto max-w-6xl px-4 md:px-6" data-reveal>
        {title && <h2 className="text-step-3 text-navy md:text-step-4">{title}</h2>}
        {subtitle && <p className="mt-4 max-w-2xl text-step-1 text-muted">{subtitle}</p>}
        <div className={title ? "mt-8 md:mt-12" : ""}>{children}</div>
      </div>
    </section>
  );
}
