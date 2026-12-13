import { LoginForm } from "./LoginForm";

export default function LoginPage() {
  return (
    <main className="mx-auto flex min-h-screen max-w-sm flex-col justify-center px-4">
      <h1 className="text-2xl font-bold text-slate-900">Painel Prosperar</h1>
      <p className="mt-1 text-sm text-slate-600">Acesso restrito à equipe.</p>
      <LoginForm />
    </main>
  );
}
