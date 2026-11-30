"use client";

import { useLocale } from "@/lib/i18n";

const items = {
  ar: ["تصميم داخلي", "تشطيبات فاخرة", "ديكور", "جبسوم بورد", "دهانات", "مطابخ", "إنشاءات", "تسليم مفتاح"],
  en: ["Interior Design", "Luxury Finishing", "Décor", "Gypsum Works", "Painting", "Kitchens", "Construction", "Turnkey Delivery"],
};

export function Marquee() {
  const { locale } = useLocale();

  return (
    <div className="border-y border-line bg-off-white px-5 py-5">
      <ul className="mx-auto flex max-w-7xl flex-wrap justify-center gap-x-6 gap-y-2">
        {items[locale].map((item) => (
          <li key={item} className="text-xs font-medium uppercase tracking-wide text-platinum">
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}
