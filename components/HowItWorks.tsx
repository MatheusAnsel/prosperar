import { hasWhatsApp } from "@/lib/company";

export function HowItWorks() {
  const steps = [
    { title: "Peça o orçamento", text: hasWhatsApp ? "Pelo WhatsApp, telefone ou formulário. Conte o aparelho, o modelo e o defeito." : "Pelo telefone ou formulário. Conte o aparelho, o modelo e o defeito." },
    { title: "Diagnóstico", text: "Na loja em Parada de Lucas ou com visita técnica no seu endereço." },
    { title: "Você aprova", text: "Passamos o defeito encontrado e o orçamento antes de qualquer serviço." },
    { title: "Conserto", text: "Reparo com peças originais e o aparelho funcionando de novo." },
  ];
  return (
    <ol className="grid gap-8 md:grid-cols-4 md:gap-6">
      {steps.map((s, i) => (
        <li key={s.title} className="border-t-4 border-brand-700 pt-4">
          <span className="font-display block text-5xl text-brand-700" aria-hidden="true">{i + 1}</span>
          <h3 className="mt-2 text-lg font-bold text-brand-900">{s.title}</h3>
          <p className="mt-1 text-slate-700">{s.text}</p>
        </li>
      ))}
    </ol>
  );
}
