import Link from "next/link";

export default function NotFound() {
  return (
    <main className="mx-auto max-w-xl px-4 py-24 text-center">
      <h1 className="font-display text-4xl text-brand-900">Página não encontrada</h1>
      <p className="mt-4 text-slate-600">O endereço pode ter mudado.</p>
      <Link href="/" className="mt-8 inline-block rounded-lg bg-sky-800 px-5 py-3 font-semibold text-white">
        Voltar para o início
      </Link>
    </main>
  );
}
