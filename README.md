# Prosperar Refrigeração — site

Site institucional e de captação da Prosperar Refrigeração (assistência técnica autorizada Electrolux, Parada de Lucas, Rio de Janeiro).

Next.js 15 (App Router) + TypeScript + Tailwind 4. Páginas de conteúdo estáticas (SSG); dinâmicos só `/api/*` e `/painel`.
Supabase (Postgres, Auth, Storage), Resend, Cloudflare Turnstile, Plausible ou GA4.

## Onde mexer

| O quê | Onde |
|---|---|
| Nome, endereço, telefones, WhatsApp, horário, redes, marcas, bairros, diferenciais, depoimentos | `lib/company.ts` (fonte única: schema, rodapé, contato, WhatsApp) |
| Texto de cada serviço | `content/services/*.ts` |
| Páginas de bairro | `content/neighborhoods/` (modelo em `_exemplo.ts.example`) |
| Fotos | `public/images/*.jpg` (substituir os placeholders mantendo nome e proporção 3:2) |
| Dados pendentes | `TODO-DADOS.md` |

Flags importantes em `lib/company.ts`:
- `isAuthorized`: `true` mostra "Assistência técnica autorizada Electrolux"; `false`, "Assistência técnica para Electrolux".
- `whatsapp` vazio: CTAs levam ao formulário de orçamento e o botão flutuante some.
- `testimonials` vazio: seção de depoimentos escondida.

## Rodar local

```bash
cp .env.example .env.local
```

```bash
npm install
```

```bash
npm run dev
```

Antes de cada commit:

```bash
npm run typecheck && npm run lint && npm run build
```

Sem as variáveis do Supabase o site funciona; os formulários respondem 503 e o painel não loga.
Sem `TURNSTILE_SECRET_KEY`, os formulários aceitam envios em desenvolvimento e recusam em produção.

## Deploy

### 1. Supabase
1. Crie o projeto em supabase.com (conta no nome da empresa), região São Paulo (`sa-east-1`).
2. SQL Editor: rode `supabase/migrations/20261213000000_init.sql` (ou `supabase db push` com a CLI). Cria `leads`, `part_requests`, `rate_limits`, `staff_users`, RLS, função de rate limit e o bucket privado `uploads`.
3. Authentication > Providers > Email: **desative "Allow new users to sign up"**. Usuários do painel são criados só manualmente.
4. Authentication > Users > Add user: crie o usuário da equipe (e-mail e senha, "Auto confirm").
5. Dê acesso ao painel, no SQL Editor:
   ```sql
   insert into public.staff_users (user_id)
   select id from auth.users where email = 'email-da-equipe@exemplo.com';
   ```
6. Project Settings > API: copie URL, `anon` key e `service_role` key.

Segurança: anônimo não lê nem grava nada. Inserts só pela API com a service role. Usuário logado só lê/edita (status e anotações) se estiver em `staff_users`.

### 2. Resend
1. Crie a conta e verifique o domínio (registros DNS SPF/DKIM que o Resend mostrar).
2. Gere a API key (permissão "Sending access").
3. `RESEND_FROM` = remetente do domínio verificado; `LEADS_NOTIFY_EMAIL` = quem recebe os avisos (separe por vírgula).

### 3. Cloudflare Turnstile
1. Cloudflare > Turnstile > Add site. Domínios: o domínio final e `*.vercel.app` se quiser testar nos previews (ou `localhost`).
2. Modo "Managed". Copie Site Key (`NEXT_PUBLIC_TURNSTILE_SITE_KEY`) e Secret Key (`TURNSTILE_SECRET_KEY`).

### 4. Analytics
- Plausible: crie o site e preencha `NEXT_PUBLIC_PLAUSIBLE_DOMAIN`. Em Goals, crie os eventos `whatsapp_click`, `phone_click`, `lead_submit`, `part_submit` (todos enviam a propriedade `page`).
- Ou GA4: `NEXT_PUBLIC_GA_ID=G-XXXX`. Os mesmos eventos chegam com o parâmetro `page`; registre `page` como dimensão personalizada.

### 5. Vercel
1. Importe o repositório (Add New > Project). Framework: Next.js, sem alterar comandos.
2. Settings > Environment Variables: todas as do `.env.example`, em Production (e Preview, se quiser testar formulários). `SUPABASE_SERVICE_ROLE_KEY`, `RESEND_API_KEY`, `TURNSTILE_SECRET_KEY` e `RATE_LIMIT_SALT` marcadas como Sensitive.
3. Settings > Functions: região `gru1` (São Paulo), perto do Supabase.
4. Deploy. Previews recebem `robots.txt` com `Disallow: /` automaticamente.

Por que Vercel: as rotas `/api` e o middleware rodam nativamente. Na Cloudflare seria preciso adaptar com OpenNext.

### 6. Domínio
1. Registre em registro.br no CNPJ da empresa.
2. Vercel > Settings > Domains: adicione `seudominio.com.br` e `www.seudominio.com.br`; escolha um como principal (o outro redireciona).
3. No registro.br, aponte o DNS conforme a Vercel indicar (A `76.76.21.21` no raiz e CNAME `cname.vercel-dns.com` no www, ou use os nameservers da Vercel).
4. Atualize `NEXT_PUBLIC_SITE_URL` com o domínio principal e faça redeploy.
5. Google Search Console: adicione a propriedade de domínio e envie `https://seudominio.com.br/sitemap.xml`.

## Painel

`/painel` (noindex, bloqueado no robots). Login com usuário criado no Supabase. Lista de orçamentos e de peças com filtro por status (novo, contatado, agendado, concluído, perdido), detalhe com foto, troca de status, anotações e exportação CSV (abre no Excel).

## Formulários

`/api/orcamento` e `/api/pecas`: Zod → Turnstile → rate limit (5 envios por 10 min por IP, janela deslizante no Postgres, IP guardado só como hash) → upload da foto no bucket privado → insert → e-mail pelo Resend. Fotos até 4 MB (limite de corpo da Vercel: 4,5 MB).

## SEO

- JSON-LD: `HVACBusiness` (NAP de `lib/company.ts`) em todas as páginas, `Service` por serviço, `BreadcrumbList`, `FAQPage`.
- Metadata, Open Graph e canonical por rota (`lib/metadata.ts`), `sitemap.xml`, `robots.txt`, imagem OG gerada.
- Lighthouse mobile (build local, 13/12/2026, redesign): Home 99, Conserto de geladeira 99, Contato 100, Peças 99, Sobre 100 em performance; 100 em acessibilidade, boas práticas e SEO; LCP ≤ 1,4 s e CLS 0.

## Scripts

- `npm run placeholders`: recria as imagens placeholder.
- `npm run qr -- "https://g.page/r/XXXX/review"`: gera o QR code do link de avaliação em `docs/`.

Google Business Profile: veja `docs/google-business-profile.md`.
