import type { Metadata } from "next";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { company, fullAddress } from "@/lib/company";
import { pageMetadata } from "@/lib/metadata";

const path = "/politica-de-privacidade";

export const metadata: Metadata = pageMetadata({
  title: "Política de privacidade",
  description: `Como a ${company.name} coleta, usa e protege seus dados pessoais, conforme a LGPD (Lei 13.709/2018).`,
  path,
});

const updatedAt = "13/12/2026";

export default function PrivacidadePage() {
  const contact = company.email || company.phones[0];
  return (
    <>
      <Breadcrumbs items={[{ name: "Política de privacidade", path }]} />
      <article className="mx-auto max-w-3xl px-4 pt-8 pb-16 text-slate-700 md:pt-12 md:pb-20 [&_h2]:mt-8 [&_h2]:text-xl [&_h2]:font-bold [&_h2]:text-brand-900 [&_li]:mt-1 [&_p]:mt-3 [&_ul]:mt-3 [&_ul]:list-disc [&_ul]:pl-5">
        <h1 className="font-display text-4xl text-brand-900 md:text-5xl">Política de privacidade</h1>
        <p>Última atualização: {updatedAt}.</p>

        <h2>1. Quem é o controlador</h2>
        <p>
          {company.legalName}, CNPJ {company.cnpj}, {fullAddress}. Contato para assuntos de privacidade (encarregado):{" "}
          {contact}. {/* [PREENCHER] nome do encarregado e e-mail dedicado, se houver */}
        </p>

        <h2>2. Dados que coletamos</h2>
        <ul>
          <li>Formulário de orçamento: nome, WhatsApp, bairro, aparelho, marca, modelo, descrição do defeito, situação da garantia e foto opcional do aparelho.</li>
          <li>Formulário de peças: nome, WhatsApp, modelo do aparelho, código e foto da peça.</li>
          <li>Dados técnicos: endereço IP (guardado apenas em forma de hash, para limitar abusos), data e hora do envio.</li>
          <li>Estatísticas de navegação agregadas (páginas visitadas, cliques em telefone e WhatsApp), sem identificar você.</li>
        </ul>

        <h2>3. Para que usamos</h2>
        <ul>
          <li>Responder ao seu pedido de orçamento ou de peça e agendar o atendimento.</li>
          <li>Prevenir spam e abuso dos formulários.</li>
          <li>Medir quais páginas e canais geram contato, para melhorar o site.</li>
        </ul>

        <h2>4. Base legal</h2>
        <p>
          Procedimentos preliminares a contrato a pedido do titular (art. 7º, V, da LGPD) para responder ao orçamento; legítimo
          interesse (art. 7º, IX) para segurança e estatísticas; e seu consentimento, registrado no envio do formulário.
        </p>

        <h2>5. Com quem compartilhamos</h2>
        <p>Não vendemos dados. Usamos fornecedores que processam dados em nosso nome:</p>
        <ul>
          <li>Vercel (hospedagem do site);</li>
          <li>Supabase (banco de dados e armazenamento das fotos);</li>
          <li>Resend (envio do e-mail interno de aviso de novo pedido);</li>
          <li>Cloudflare Turnstile (verificação antirrobô);</li>
          <li>Ferramenta de estatísticas de acesso (Plausible ou Google Analytics).</li>
        </ul>
        <p>Alguns desses fornecedores podem armazenar dados fora do Brasil, com as salvaguardas previstas na LGPD.</p>
        {company.isAuthorized && (
          <p>Em atendimentos de garantia, dados necessários ao chamado podem ser compartilhados com o fabricante.</p>
        )}

        <h2>6. Por quanto tempo guardamos</h2>
        <p>
          Pedidos de orçamento e de peças: até 2 anos após o último contato, ou pelo prazo exigido por lei para atendimentos
          concluídos. Registros de controle de abuso: até 24 horas. {/* [CONFIRMAR] prazos de retenção */}
        </p>

        <h2>7. Seus direitos</h2>
        <p>
          Você pode pedir confirmação do tratamento, acesso, correção, anonimização, portabilidade, eliminação dos dados e
          revogação do consentimento (art. 18 da LGPD), pelo contato {contact}. Também pode reclamar à Autoridade Nacional de
          Proteção de Dados (ANPD).
        </p>

        <h2>8. Segurança</h2>
        <p>
          Os dados ficam em banco com acesso restrito à equipe da empresa, com autenticação. As fotos ficam em armazenamento
          privado. A conexão com o site é criptografada (HTTPS).
        </p>

        <h2>9. Cookies</h2>
        <p>
          O site não usa cookies de publicidade. A área interna da equipe usa cookies de sessão. A ferramenta de estatísticas
          pode usar identificadores conforme a configuração adotada.
        </p>
      </article>
    </>
  );
}
