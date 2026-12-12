export const getCheckoutUrl = (placement: string) => {
  const checkout = new URL("https://pay.cakto.com.br/38b84mp_1455984");
  const tracking = new URLSearchParams(typeof window === "undefined" ? "" : window.location.search);
  for (const key of ["utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term"]) {
    const value = tracking.get(key);
    if (value && /^[a-zA-Z0-9_.-]{1,80}$/.test(value)) checkout.searchParams.set(key, value);
  }
  if (!checkout.searchParams.has("utm_source")) checkout.searchParams.set("utm_source", "site");
  if (!checkout.searchParams.has("utm_content")) checkout.searchParams.set("utm_content", placement);
  return checkout.toString();
};
