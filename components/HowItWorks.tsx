import { hasWhatsApp } from "@/lib/company";

export function HowItWorks() {
  const steps = [
    { title: "Peça o orçamento", text: hasWhatsApp ? "Pelo WhatsApp, telefone ou formulário. Conte o aparelho, o modelo e o defeito." : "Pelo telefone ou formulário. Conte o aparelho, o modelo e o defeito." },
    { title: "Diagnóstico", text: "Na loja em Parada de Lucas ou com visita técnica no seu endereço." },
    { title: "Você aprova", text: "Passamos o defeito encontrado e o orçamento antes de qualquer serviço." },
    { title: "Conserto", text: "Reparo com peças originais e o aparelho funcionando de novo." },
  ];
  return (
    <ol className="grid gap-4 md:grid-cols-4">
      {steps.map((s, i) => (
        <li key={s.title} className="relative rounded-2xl bg-white p-5 shadow-sm ring-1 ring-slate-200">
          <span className="flex h-9 w-9 items-center justify-center rounded-full bg-brand-700 text-sm font-bold text-white">{i + 1}</span>
          <h3 className="mt-4 font-semibold text-brand-900">{s.title}</h3>
          <p className="mt-1 text-sm text-slate-600">{s.text}</p>
        </li>
      ))}
    </ol>
  );
}
