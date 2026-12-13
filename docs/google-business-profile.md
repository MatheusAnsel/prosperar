# Google Business Profile — Prosperar Refrigeração

O perfil no Google é o que mais pesa na busca local ("conserto de geladeira perto de mim", mapa). O site reforça o perfil; não o substitui.

## 1. Dados (NAP)

Precisam ser idênticos, caractere por caractere, aos de `lib/company.ts` e do site:

- Nome: **Prosperar Refrigeração** (sem palavras-chave extras no nome; isso viola as diretrizes e pode suspender o perfil)
- Endereço: Rua Lucas Rodrigues, 18, Loja A, Parada de Lucas, Rio de Janeiro - RJ, 21250-410
- Telefone principal: (21) 3193-1221 [CONFIRMAR]; secundário: (21) 4104-3626
- Site: domínio final, com UTM para medir no analytics: `https://seudominio.com.br/?utm_source=google&utm_medium=organic&utm_campaign=gbp`
- Horário: igual ao do site. Cadastre horários especiais em feriados.
- Data de abertura: agosto de 2016
- Área de atendimento: os bairros confirmados (mesma lista de `serviceAreas`). Manter o endereço visível, pois há atendimento na loja.

## 2. Categorias

- Principal: **Serviço de reparo de eletrodomésticos** (Appliance repair service)
- Adicionais (só as que a empresa realmente faz):
  - Serviço de reparo de geladeiras (Refrigerator repair service)
  - Serviço de reparo de máquinas de lavar (Washer & dryer repair service)
  - Prestador de serviços de ar-condicionado (Air conditioning repair service)
  - Empresa de instalação de ar-condicionado (Air conditioning contractor)
  - Loja de peças para eletrodomésticos (Appliance parts supplier)

A categoria principal define em quais buscas o perfil aparece. Não troque com frequência.

## 3. Serviços

Cadastre um serviço por linha, com descrição curta (até 300 caracteres), sem preço:

- Conserto de geladeira (frost free e degelo)
- Conserto de freezer
- Conserto de máquina de lavar
- Conserto de lava e seca
- Conserto de micro-ondas
- Instalação de ar-condicionado
- Limpeza e manutenção de ar-condicionado split
- Venda de peças originais Electrolux
- Atendimento de garantia Electrolux (via canal oficial)

Atributos: "Atende no local", "Visita em domicílio", formas de pagamento aceitas.

## 4. Descrição (até 750 caracteres)

> A Prosperar Refrigeração é assistência técnica autorizada Electrolux em Parada de Lucas, Zona Norte do Rio de Janeiro, desde 2016. Fazemos conserto de geladeira, freezer, máquina de lavar, lava e seca e micro-ondas, além de instalação e manutenção de ar-condicionado e venda de peças originais. Atendimento na loja da Rua Lucas Rodrigues, 18, e em domicílio. Diagnóstico e orçamento antes do conserto.

Ajuste se algum ponto não for confirmado. Sem links, telefone ou promoção na descrição.

## 5. Fotos

Reais, do próprio celular, sem banco de imagens. Mínimo para começar:

- 3 da fachada (de dia, de frente e dos dois lados da rua), para o cliente reconhecer a loja
- 2 do interior e do balcão
- 1 da equipe uniformizada
- Logo (quadrado, 720x720) e capa (1080x608)
- Fotos de trabalho: técnico consertando, peça trocada, bancada. Evite mostrar rosto ou casa de cliente sem autorização.

Ritmo: 2 a 4 fotos novas por mês. As mesmas fotos (fachada, equipe, serviços) entram no site em `public/images/` substituindo os placeholders.

Logo e selo da Electrolux: só conforme o manual de marca para autorizadas.

## 6. Posts

1 post por semana, curto, com foto real e botão "Ligar" ou "Saiba mais" (link para a página do serviço). Ideias:

- Dica: "Geladeira frost free com gelo no fundo? É sinal de falha no degelo"
- Antes e depois de uma limpeza de split
- Lembrete sazonal: limpeza do ar-condicionado antes do verão
- Peça em estoque / chegou peça para modelo X
- Como acionar a garantia Electrolux (link para /garantia-electrolux)

## 7. Avaliações (o que mais move o ranking local)

Pedir avaliação **depois de cada atendimento concluído**, para todo cliente (não só os satisfeitos; filtrar quem pode avaliar viola as diretrizes).

1. No perfil: "Pedir avaliações" > copie o link curto (`https://g.page/r/XXXX/review`).
2. Salve em `googleReviewUrl` em `lib/company.ts`.
3. Gere o QR code:
   ```bash
   npm run qr -- "https://g.page/r/XXXX/review"
   ```
   Arquivos em `docs/qr-avaliacao.png` e `.svg`. Imprima no balcão, no verso da nota/orçamento e num adesivo colado no aparelho consertado.
4. Mensagem padrão no WhatsApp, enviada no mesmo dia do serviço concluído:
   > Olá, {nome}! Aqui é da Prosperar Refrigeração. Obrigado pela confiança no conserto do seu {aparelho}. Se puder, conte como foi o atendimento no Google, leva menos de 1 minuto e ajuda muito a gente: {link}
5. No painel, ao marcar o pedido como "Concluído", envie a mensagem.

Regras:
- Nunca ofereça desconto ou brinde em troca de avaliação.
- Responda todas as avaliações em até 48 h, inclusive as negativas, com educação e proposta de solução.
- Não publique avaliações no site sem que sejam reais; quando houver, cadastre em `testimonials` com o link da original.

## 8. Rotina mensal

- [ ] Conferir se NAP e horário continuam iguais no site e no perfil
- [ ] Responder avaliações pendentes
- [ ] 4 posts e 2 a 4 fotos novas
- [ ] Ver "Desempenho" no perfil (ligações, rotas, cliques no site) e comparar com os eventos `phone_click`/`whatsapp_click` no analytics
- [ ] Responder perguntas na seção "Perguntas e respostas"
