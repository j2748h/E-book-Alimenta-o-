const checkoutSources = new Set(["tiktok", "instagram", "blogger", "blog_vercel", "whatsapp"]);
const checkoutMediums = new Set(["organic_social", "referral", "organic", "owned_content"]);
const checkoutCampaign = "sss_30dias_dez2026";
const checkoutPlacements = new Set(["cabecalho","topo","conteudo","oferta","rodape_celular"]);

export const getCheckoutUrl = (placement: string) => {
  const checkout = new URL("https://pay.cakto.com.br/38b84mp_1455984");
  const incoming = new URLSearchParams(typeof window === "undefined" ? "" : window.location.search);
  const source = incoming.get("utm_source");
  const medium = incoming.get("utm_medium");
  const allowedSource = source !== null && checkoutSources.has(source);
  checkout.searchParams.set("utm_source", allowedSource ? source : "site");
  if (allowedSource && medium !== null && checkoutMediums.has(medium)) {
    checkout.searchParams.set("utm_medium", medium);
  }
  if (allowedSource && incoming.get("utm_campaign") === checkoutCampaign) {
    checkout.searchParams.set("utm_campaign", checkoutCampaign);
  }
  checkout.searchParams.set("utm_content", checkoutPlacements.has(placement) ? placement : "cabecalho");
  return checkout.toString();
};
