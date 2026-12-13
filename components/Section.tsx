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
    <section id={id} className={`${tone === "muted" ? "bg-slate-50" : ""} py-14 ${className}`}>
      <div className="mx-auto max-w-6xl px-4">
        {title && <h2 className="text-2xl font-bold text-brand-900 md:text-3xl">{title}</h2>}
        {subtitle && <p className="mt-2 max-w-3xl text-slate-600">{subtitle}</p>}
        <div className={title ? "mt-8" : ""}>{children}</div>
      </div>
    </section>
  );
}
