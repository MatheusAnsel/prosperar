import Image from "next/image";
import { ApplianceIcon } from "./ApplianceIcon";

/**
 * Mostra a foto real quando existir; senão, uma arte gráfica com ícone e destaques.
 * Mesma proporção 3:2 nos dois casos (sem layout shift ao trocar).
 */
export function MediaPanel({
  photo,
  icon,
  title,
  items,
  priority = false,
}: {
  photo?: { src: string; alt: string } | null;
  icon: string;
  title: string;
  items?: string[];
  priority?: boolean;
}) {
  if (photo) {
    return (
      <Image
        src={photo.src}
        alt={photo.alt}
        width={1200}
        height={800}
        priority={priority}
        sizes="(min-width: 1152px) 544px, (min-width: 768px) 50vw, 100vw"
        className="aspect-[3/2] w-full rounded-2xl object-cover shadow-xl"
      />
    );
  }
  return (
    <div className="relative aspect-[3/2] w-full overflow-hidden rounded-2xl bg-gradient-to-br from-brand-700 via-brand-800 to-brand-900 p-8 text-white shadow-xl">
      <div aria-hidden="true" className="absolute -top-16 -right-16 h-64 w-64 rounded-full bg-white/5" />
      <div aria-hidden="true" className="absolute -bottom-24 -left-10 h-72 w-72 rounded-full bg-white/5" />
      <div className="relative flex h-full flex-col justify-between">
        <div className="flex h-20 w-20 items-center justify-center rounded-2xl bg-white/10 ring-1 ring-white/20">
          <ApplianceIcon slug={icon} className="h-12 w-12 text-white" />
        </div>
        <div>
          <p className="text-xl font-bold md:text-2xl">{title}</p>
          {items && items.length > 0 && (
            <ul className="mt-3 flex flex-wrap gap-2">
              {items.map((i) => (
                <li key={i} className="rounded-full bg-white/10 px-3 py-1 text-sm text-brand-100 ring-1 ring-white/15">
                  {i}
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
}
