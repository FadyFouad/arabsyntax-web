export const siteConfig = {
  name: {
    en: "Al-Nahw Al-Kafi",
    ar: "النحو الكافي",
  },
  developer: {
    name: "ETA TECH",
    contact: "Fady Fouad",
  },
  // Publicly displayed support address (UI only). Contact-form delivery is
  // controlled separately by the SUPPORT_EMAIL secret via getSupportEmail().
  supportEmail: "support@alnahwalkafi.com",
  stores: {
    googlePlay: "https://play.google.com/store/apps/details?id=com.etateck.arabsyntax",
    appStore: "https://apps.apple.com/us/app/%D8%A7%D9%84%D9%86%D8%AD%D9%88-%D8%A7%D9%84%D9%83%D8%A7%D9%81%D9%8A/id6448959921",
  },
  // Install-attribution tags added by the /go/:platform redirect only.
  storeTracking: {
    // Play Install Referrer value: shows as UTM source "alnahwalkafi" in
    // Play Console → Statistics → Store listing acquisitions → UTM source.
    playReferrer: "utm_source=alnahwalkafi&utm_medium=website&utm_campaign=site",
    // App Store Connect campaign link (Analytics → Acquisition → Campaigns,
    // campaign "alnahwalkafi"): pt = provider token, ct = campaign token.
    appStoreCampaign: "https://apps.apple.com/app/apple-store/id6448959921?pt=126369568&ct=alnahwalkafi&mt=8",
  },
  // Official النحو الكافي social accounts — the single source for the footer,
  // the support page and the JSON-LD `sameAs` list.
  social: [
    { id: "facebook", url: "https://facebook.com/alnahwalkafi", label: { ar: "فيسبوك", en: "Facebook" } },
    { id: "instagram", url: "https://instagram.com/alnahwalkafi", label: { ar: "إنستغرام", en: "Instagram" } },
    { id: "threads", url: "https://www.threads.com/@alnahwalkafi", label: { ar: "ثريدز", en: "Threads" } },
    { id: "x", url: "https://x.com/alnahwalkafi", label: { ar: "إكس", en: "X" } },
    { id: "youtube", url: "https://www.youtube.com/@alnahwalkafi", label: { ar: "يوتيوب", en: "YouTube" } },
    { id: "tiktok", url: "https://www.tiktok.com/@alnahwalkafi", label: { ar: "تيك توك", en: "TikTok" } },
  ],
  rating: {
    stars: 4.7,
    reviewCount: 2600,
    source: "Google Play",
  },
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
} as const;

export type SiteConfig = typeof siteConfig;
