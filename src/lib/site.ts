/**
 * Store facts — from Instagram @my_touch_stoore («iPhone ⌚️Watch 🖥️Mac AirPods», 9K followers).
 * Bio: «Бажане частинами, зламане у Touch сервіс, старе у Trade-in♻️ · 💙6 років довіри · 📩 Direct | 📱 +380978465339 ·
 * 🕘 9:00 – 19:00 щодня». City from their promo post: «Смартфони та аксесуари у Бершаді» (Оригінальність · Гарантія ·
 * Сервіс · Доставка). Captions: new & used iPhones with warranty, «привеземо під замовлення», Proove dealer, gift certificates,
 * screen film cutting (Proove Plotter, screens up to 17″).
 */
export type Chat = "whatsapp" | "telegram" | "direct" | "viber";

export const site = {
  name: "MY Touch",
  full: "MY Touch Store",
  logoText: "MY Touch",
  logo: "" as string,
  langs: ["ua"] as const,
  country: "UA" as "KZ" | "UA",
  currency: "₴",
  phone: "+380 97 846 53 39",
  phoneHref: "tel:+380978465339",
  phone2: "" as string,
  chat: "direct" as Chat,
  whatsapp: "" as string,
  telegram: "" as string,
  instagram: "my_touch_stoore",
  city: { ru: "Бершадь" },
  address: { ru: "Бершадь" } as { ru: string; kz?: string },
  hours: { ru: "Щодня 9:00–19:00" } as { ru: string; kz?: string },
  mapUrl: "" as string,
  measure: false,
  sizeHelp: false,
  sizeWord: { ru: "Варіант" } as { ru: string; kz?: string },
  facetWord: { ru: "Стан" } as { ru: string; kz?: string },
  unit: "item" as "thing" | "item",
  showSizeGuide: false,
  url: process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3064",
};

export const instagramUrl = `https://www.instagram.com/${site.instagram}/`;
export const directUrl = `https://ig.me/m/${site.instagram}`;
export const whatsappUrl = site.whatsapp ? `https://wa.me/${site.whatsapp}` : "";
export const telegramUrl = site.telegram ? `https://t.me/${site.telegram}` : "";
export const viberUrl = site.phoneHref ? `viber://chat?number=${encodeURIComponent(site.phoneHref.replace("tel:", ""))}` : "";

/** the main chat link; WhatsApp can carry a prefilled text, the others open the chat (the text is copied first) */
export const chatUrl = site.chat === "whatsapp" ? whatsappUrl : site.chat === "telegram" ? telegramUrl : site.chat === "viber" ? viberUrl : directUrl;
export const chatName = site.chat === "whatsapp" ? "WhatsApp" : site.chat === "telegram" ? "Telegram" : site.chat === "viber" ? "Viber" : "Direct";
export const chatPrefill = site.chat === "whatsapp";
export const chatLink = (text: string) => (chatPrefill ? `${whatsappUrl}?text=${encodeURIComponent(text)}` : chatUrl);
