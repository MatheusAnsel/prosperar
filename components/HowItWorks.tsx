import { hasWhatsApp } from "@/lib/company";

export function HowItWorks() {
  const steps = [
    { title: "Peça o orçamento", text: hasWhatsApp ? "Pelo WhatsApp, telefone ou formulário. Conte o aparelho, o modelo e o defeito." : "Pelo telefone ou formulário. Conte o aparelho, o modelo e o defeito." },
    { title: "Diagnóstico", text: "Na loja em Parada de Lucas ou com visita técnica no seu endereço." },
    { title: "Você aprova", text: "Passamos o defeito encontrado e o orçamento antes de qualquer serviço." },
    { title: "Conserto", text: "Reparo com peças originais e o aparelho funcionando de novo." },
  ];
  // Timeline: vertical no mobile (linha à esquerda), horizontal no desktop (linha atrás dos círculos).
  return (
    <ol className="relative grid gap-8 md:grid-cols-4 md:gap-6">
      <span aria-hidden="true" className="absolute top-5 bottom-5 left-5 w-0.5 bg-line md:top-5 md:right-[12.5%] md:bottom-auto md:left-[12.5%] md:h-0.5 md:w-auto" />
      {steps.map((s, i) => (
        <li key={s.title} className="relative flex gap-4 md:flex-col md:items-center md:text-center">
          <span className="relative z-10 flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary font-display text-base text-white ring-8 ring-surface">
            {i + 1}
          </span>
          <div>
            <h3 className="text-step-1 text-navy md:mt-4">{s.title}</h3>
            <p className="mt-1 text-muted">{s.text}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}
