import type { Neighborhood } from "../types";

/**
 * Páginas /atendimento/[bairro]. Só entram bairros CONFIRMADOS, cada um com conteúdo próprio
 * (distância da loja, prazo de visita, referências locais). Nada de doorway pages.
 *
 * Para adicionar: crie content/neighborhoods/<slug>.ts exportando um Neighborhood e importe aqui.
 * Veja content/neighborhoods/_exemplo.ts.example como modelo.
 */
export const neighborhoods: Neighborhood[] = [];

export function getNeighborhood(slug: string): Neighborhood | undefined {
  return neighborhoods.find((n) => n.slug === slug);
}
