# Dados pendentes

Tudo que está marcado com `[PREENCHER]` ou `[CONFIRMAR]` no código. A fonte única é `lib/company.ts`.
Procure no código com: `grep -rn "\[PREENCHER\]\|\[CONFIRMAR\]" lib content app components`

## lib/company.ts
- [ ] `phones` [CONFIRMAR] — (21) 3193-1221 e (21) 4104-3626 ainda atendem? Qual é o principal?
- [ ] `whatsapp` [PREENCHER] — só dígitos, com 55 + DDD. Enquanto vazio, os CTAs levam ao formulário e o botão flutuante não aparece.
- [ ] `email` [PREENCHER] — e-mail público (rodapé, contato e política de privacidade/LGPD).
- [ ] `openingHours` [PREENCHER] — horário de funcionamento (entra no rodapé e no schema).
- [ ] `geo` [PREENCHER] — latitude/longitude exatas da loja (copiar do Google Maps).
- [ ] `social.instagram` / `social.facebook` [PREENCHER]
- [ ] `googleBusinessProfileUrl` / `googleReviewUrl` [PREENCHER]
- [ ] `brands.others` [CONFIRMAR] — outras marcas atendidas (Brastemp, Consul...?) e se é só conserto.
- [ ] `serviceAreas` [PREENCHER] — bairros atendidos em domicílio. Sugestão a validar: Parada de Lucas, Vigário Geral, Penha, Olaria, Brás de Pina, Cordovil, Irajá, Vila da Penha, Duque de Caxias.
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
- [ ] Fachada: `public/images/loja-fachada.jpg` e `photos.storefront` em `lib/company.ts` (também vai para o schema)
- [ ] Equipe: `public/images/equipe.jpg` e `photos.team`
- [ ] Balcão de peças: `public/images/pecas-balcao.jpg` e `photos.parts`
- [ ] Serviços: `public/images/servico-<slug>.jpg` e descomentar `photo` em `content/services/<slug>.ts`

## Validação
- [ ] NAP do site idêntico ao do Google Business Profile (nome, endereço, telefone, caractere por caractere).
