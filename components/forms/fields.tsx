import Link from "next/link";

const inputCls =
  "mt-1 block w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-slate-900 shadow-sm focus:border-brand-600 focus:ring-2 focus:ring-brand-200 focus:outline-none aria-[invalid=true]:border-red-600";

type Base = { name: string; label: string; error?: string; required?: boolean; hint?: string };

function Wrapper({ name, label, error, required, hint, children }: Base & { children: React.ReactNode }) {
  return (
    <div>
      <label htmlFor={name} className="block text-sm font-medium text-slate-800">
        {label}
        {!required && <span className="font-normal text-slate-500"> (opcional)</span>}
      </label>
      {children}
      {hint && !error && <p id={`${name}-hint`} className="mt-1 text-xs text-slate-500">{hint}</p>}
      {error && (
        <p id={`${name}-error`} className="mt-1 text-sm text-red-700">
          {error}
        </p>
      )}
    </div>
  );
}

const describedBy = (name: string, error?: string, hint?: string) =>
  error ? `${name}-error` : hint ? `${name}-hint` : undefined;

export function TextField({
  type = "text",
  autoComplete,
  inputMode,
  maxLength,
  placeholder,
  ...p
}: Base & { type?: string; autoComplete?: string; inputMode?: "tel" | "text"; maxLength?: number; placeholder?: string }) {
  return (
    <Wrapper {...p}>
      <input
        id={p.name}
        name={p.name}
        type={type}
        required={p.required}
        autoComplete={autoComplete}
        inputMode={inputMode}
        maxLength={maxLength}
        placeholder={placeholder}
        aria-invalid={Boolean(p.error)}
        aria-describedby={describedBy(p.name, p.error, p.hint)}
        className={inputCls}
      />
    </Wrapper>
  );
}

export function TextArea(p: Base & { maxLength?: number; placeholder?: string }) {
  return (
    <Wrapper {...p}>
      <textarea
        id={p.name}
        name={p.name}
        required={p.required}
        rows={4}
        maxLength={p.maxLength}
        placeholder={p.placeholder}
        aria-invalid={Boolean(p.error)}
        aria-describedby={describedBy(p.name, p.error, p.hint)}
        className={inputCls}
      />
    </Wrapper>
  );
}

export function SelectField({ options, ...p }: Base & { options: readonly string[] }) {
  return (
    <Wrapper {...p}>
      <select
        id={p.name}
        name={p.name}
        required={p.required}
        defaultValue=""
        aria-invalid={Boolean(p.error)}
        aria-describedby={describedBy(p.name, p.error, p.hint)}
        className={inputCls}
      >
        <option value="" disabled>
          Selecione
        </option>
        {options.map((o) => (
          <option key={o} value={o}>
            {o}
          </option>
        ))}
      </select>
    </Wrapper>
  );
}

export function PhotoField(p: Base) {
  return (
    <Wrapper {...p}>
      <input
        id={p.name}
        name={p.name}
        type="file"
        accept="image/jpeg,image/png,image/webp,image/heic,image/heif"
        required={p.required}
        aria-invalid={Boolean(p.error)}
        aria-describedby={describedBy(p.name, p.error, p.hint)}
        className="mt-1 block w-full text-sm text-slate-700 file:mr-3 file:rounded-lg file:border-0 file:bg-brand-50 file:px-4 file:py-2 file:font-semibold file:text-brand-800 hover:file:bg-brand-100"
      />
    </Wrapper>
  );
}

export function ConsentField({ error }: { error?: string }) {
  return (
    <div>
      <label className="flex items-start gap-2 text-sm text-slate-700">
        <input type="checkbox" name="consent" required className="mt-1 h-4 w-4" aria-invalid={Boolean(error)} />
        <span>
          Autorizo o uso dos meus dados para receber o orçamento, conforme a{" "}
          <Link href="/politica-de-privacidade" className="font-semibold text-brand-700 underline" target="_blank">
            política de privacidade
          </Link>
          .
        </span>
      </label>
      {error && <p className="mt-1 text-sm text-red-700">{error}</p>}
    </div>
  );
}
