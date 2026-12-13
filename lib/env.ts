import "server-only";

/** Lê variáveis de ambiente do servidor. Retorna undefined se ausente (o chamador decide o que fazer). */
export const serverEnv = {
  supabaseUrl: process.env.NEXT_PUBLIC_SUPABASE_URL,
  supabaseAnonKey: process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY,
  supabaseServiceRoleKey: process.env.SUPABASE_SERVICE_ROLE_KEY,
  resendApiKey: process.env.RESEND_API_KEY,
  resendFrom: process.env.RESEND_FROM,
  leadsNotifyEmail: process.env.LEADS_NOTIFY_EMAIL,
  turnstileSecret: process.env.TURNSTILE_SECRET_KEY,
  rateLimitSalt: process.env.RATE_LIMIT_SALT,
  isProduction: process.env.NODE_ENV === "production",
};
