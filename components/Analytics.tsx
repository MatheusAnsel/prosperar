import Script from "next/script";

const plausibleDomain = process.env.NEXT_PUBLIC_PLAUSIBLE_DOMAIN;
const plausibleSrc = process.env.NEXT_PUBLIC_PLAUSIBLE_SRC || "https://plausible.io/js/script.js";
const gaId = process.env.NEXT_PUBLIC_GA_ID;

/** Plausible tem prioridade; GA4 só carrega se Plausible não estiver configurado. */
export function Analytics() {
  if (plausibleDomain) {
    return (
      <>
        <Script src={plausibleSrc} data-domain={plausibleDomain} strategy="afterInteractive" />
        <Script id="plausible-queue" strategy="afterInteractive">
          {`window.plausible=window.plausible||function(){(window.plausible.q=window.plausible.q||[]).push(arguments)}`}
        </Script>
      </>
    );
  }
  if (gaId) {
    return (
      <>
        <Script src={`https://www.googletagmanager.com/gtag/js?id=${gaId}`} strategy="afterInteractive" />
        <Script id="ga4" strategy="afterInteractive">
          {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}window.gtag=gtag;gtag('js',new Date());gtag('config','${gaId}');`}
        </Script>
      </>
    );
  }
  return null;
}
