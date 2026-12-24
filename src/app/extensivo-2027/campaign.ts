export const CAMPAIGN = {
  coupon: "VIRADA2027",
  originalCents: 45900,
  discountPercent: 20,
  // Fim exclusivo: meia-noite de 01/01/2027 em Brasília (UTC-03).
  endsAt: Date.parse("2027-01-01T00:00:00-03:00"),
  checkout: "https://ia.waldematica.com.br/checkout/extensivo",
} as const;

export const discountCents = Math.round(CAMPAIGN.originalCents * CAMPAIGN.discountPercent / 100);
export const saleCents = CAMPAIGN.originalCents - discountCents;
export const isCampaignActive = (now: number) => now < CAMPAIGN.endsAt;
export const money = (cents: number) => new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL" }).format(cents / 100);

export function remainingTime(now: number) {
  const seconds = Math.max(0, Math.ceil((CAMPAIGN.endsAt - now) / 1000));
  return [Math.floor(seconds / 86400), Math.floor(seconds / 3600) % 24, Math.floor(seconds / 60) % 60, seconds % 60];
}
