import type { Service } from "../types";
import { geladeira } from "./conserto-de-geladeira";
import { freezer } from "./conserto-de-freezer";
import { maquinaDeLavar } from "./conserto-de-maquina-de-lavar";
import { lavaESeca } from "./conserto-de-lava-e-seca";
import { microOndas } from "./conserto-de-micro-ondas";
import { arCondicionado } from "./ar-condicionado";

/** [CONFIRMAR] Lista de serviços prestados. Remova daqui o que a empresa não fizer. */
export const services: Service[] = [geladeira, freezer, maquinaDeLavar, lavaESeca, microOndas, arCondicionado];

export function getService(slug: string): Service | undefined {
  return services.find((s) => s.slug === slug);
}
