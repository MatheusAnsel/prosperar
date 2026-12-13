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
        className="aspect-[3/2] w-full rounded-md object-cover"
      />
    );
  }
  return (
    <div className="relative aspect-[3/2] w-full overflow-hidden rounded-md bg-brand-900 p-8 text-white">
      <div className="relative flex h-full flex-col justify-between">
        <div className="flex h-20 w-20 items-center justify-center rounded-md bg-tag text-brand-900">
          <ApplianceIcon slug={icon} className="h-12 w-12 text-white" />
        </div>
        <div>
          <p className="font-display text-step-3 md:text-step-4">{title}</p>
          {items && items.length > 0 && (
            <ul className="mt-3 flex flex-wrap gap-2">
              {items.map((i) => (
                <li key={i} className="rounded-sm bg-white/10 px-2.5 py-1 text-sm text-brand-100">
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
