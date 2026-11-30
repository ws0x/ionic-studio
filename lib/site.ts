export const site = {
  name: { ar: "أيونيك ديزاين هاوس", en: "Ionic Design House" },
  tagline: {
    ar: "استوديو معماري راقٍ · تصميم داخلي وتشطيبات وإنشاءات",
    en: "Premium Architectural Studio · Interior Design, Finishing & Construction",
  },
  domain: "https://ionicdesignhouse.com",
  // Primary contact — WhatsApp format: intl no spaces no +
  whatsapp: "201060483860", // WhatsApp-only number
  whatsappDisplay: "+20 10 60483860",
  phone1: "+20 11 19988770", // voice calls
  phone1Tel: "+201119988770",
  email: "info@ionicdesignhouse.com",
  address: {
    ar: "دمياط الجديدة ، مصر",
    en: "New Damietta, Egypt",
  },
  social: {
    instagram: "https://www.instagram.com/ionicdesignhouse",
    facebook: "https://www.facebook.com/777050945491036",
  },
  hours: {
    ar: "السبت – الخميس · 10 ص – 8 م",
    en: "Sat – Thu · 10 AM – 8 PM",
  },
  founders: {
    founder: { ar: "شريف المغالاوي", en: "Sherif El-Maghalawy" },
    coFounder: { ar: "محمد أشرف", en: "Mohamed Ashraf" },
    coFounder2: { ar: "عمرو زايد", en: "Amr Zayed" },
  },
} as const;

export function waLink(message: string) {
  return `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(message)}`;
}
