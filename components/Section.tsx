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
    <section id={id} className={`${tone === "muted" ? "bg-brand-50" : ""} py-14 ${className}`}>
      <div className="mx-auto max-w-6xl px-4">
        {title && <h2 className="font-display text-3xl text-brand-900 md:text-5xl">{title}</h2>}
        {subtitle && <p className="mt-3 max-w-2xl text-lg text-slate-600">{subtitle}</p>}
        <div className={title ? "mt-8" : ""}>{children}</div>
      </div>
    </section>
  );
}
