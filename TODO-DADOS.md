# Dados pendentes

Tudo que está marcado com `[PREENCHER]` ou `[CONFIRMAR]` no código. A fonte única é `lib/company.ts`.
Procure no código com: `grep -rn "\[PREENCHER\]\|\[CONFIRMAR\]" lib content app components`

## lib/company.ts
- [x] `phones` — principal (21) 96651-8055 (perfil do Google); (21) 3193-1221 confirmado no Instagram oficial. (21) 4104-3626 só está no letreiro antigo e saiu do site: [CONFIRMAR] com a empresa se ainda atende.
- [x] `whatsapp` — 5521966518055 (link wa.me do Instagram oficial; mesmo número do perfil do Google).
- [ ] `email` [PREENCHER] — e-mail público (rodapé, contato e política de privacidade/LGPD). Não consta no perfil do Google nem no Instagram.
- [x] `openingHours` — seg. a sex., 08:00 às 17:00; sáb. e dom. fechado (perfil do Google).
- [x] `geo` — -22.8177615, -43.3013222 (pino do perfil no Google Maps).
- [x] `social.instagram` — https://www.instagram.com/prosperarrefrigeracaos/ (link do perfil do Google).
- [ ] `social.facebook` [PREENCHER] — não achei página oficial (as "Prosperar Refrigeração" do Facebook são de outras empresas).
- [x] `googleBusinessProfileUrl` / `googleReviewUrl` — CID 14925887328517250949 e Place ID ChIJNbEntzJ7mQARhV_GzXFnI88. O link curto g.page/r/... só aparece no painel do dono; o link writereview faz o mesmo.
- [x] `brands.others` — Brastemp e Consul (post do dono no perfil do Google, 03/08/2026). [CONFIRMAR] autorização Whirlpool por escrito antes de chamar de "autorizada" no site.
- [ ] `serviceAreas` [PREENCHER] — bairros atendidos em domicílio. O perfil do Google não declara área de atendimento. Sugestão a validar: Parada de Lucas, Vigário Geral, Penha, Olaria, Brás de Pina, Cordovil, Irajá, Vila da Penha, Duque de Caxias.
- [ ] `differentials` [PREENCHER] — diferenciais reais (garantia do serviço, prazo de visita, técnicos). "Orçamento antes do conserto" [CONFIRMAR].
- [ ] `testimonials` — só depoimentos reais (de preferência copiados do Google, com link). Vazio = seção escondida.
- [x] `isAuthorized` — autorização Electrolux confirmada pelo cliente.
- [ ] Manual de marca Electrolux para autorizadas [PREENCHER] — enviar o PDF/kit. Até lá o site usa a marca só em texto, sem logo, selo ou cores da Electrolux.

## Serviços (content/services/index.ts)
- [ ] [CONFIRMAR] a lista: geladeira, freezer, máquina de lavar, lava e seca, micro-ondas, ar-condicionado (instalação e manutenção), venda de peças originais.

## Garantia (app/(site)/garantia-electrolux)
- [ ] [CONFIRMAR] fluxo: produto na garantia → cliente abre chamado no canal oficial da Electrolux; fora da garantia → orçamento direto com a Prosperar.
- [ ] [CONFIRMAR] prazo de garantia que a Prosperar dá nos próprios serviços (fora da garantia de fábrica).

## Bairros (content/neighborhoods)
- [ ] Uma página por bairro confirmado, com conteúdo próprio: distância da loja, prazo de visita, referências locais. Modelo em `content/neighborhoods/_exemplo.ts.example`.

## Fotos (public/images)
Sem foto, o site mostra uma arte gráfica no lugar (nada de placeholder visível). Para cada foto real (JPG 1200x800, 3:2):
- [x] Fachada: `public/images/loja-fachada.jpg` (foto do dono no perfil do Google, recortada em 3:2)
- [x] Equipe: `public/images/equipe.jpg` (foto do dono no perfil do Google)
- [ ] Balcão de peças: `public/images/pecas-balcao.jpg` e `photos.parts` — o perfil só tem foto do estoque de caixas, não do balcão
- [ ] Serviços: `public/images/servico-<slug>.jpg` e descomentar `photo` em `content/services/<slug>.ts` — a única foto de técnico trabalhando é vertical e de baixa resolução

## Validação
- [x] Endereço e telefone iguais ao perfil do Google (12/12/2026).
- [ ] Nome: o perfil do Google está como "Autorizada Electrolux - Prosperar Refrigeração LTDA". Palavra-chave no nome viola as diretrizes do Google e pode suspender o perfil. Corrigir o perfil para "Prosperar Refrigeração" (nome do letreiro e do CNPJ); o site já usa esse nome.
- [ ] Endereço: perfil diz "loja", CNPJ diz "Loja A". Se for Loja A, corrigir no perfil e em `lib/company.ts`.
