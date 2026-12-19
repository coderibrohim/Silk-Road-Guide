import { routing } from "@/i18n/routing";

export type Locale = (typeof routing.locales)[number];
type L = Record<Locale, string>;

export type City = {
  slug: string;
  name: L;
  description: L;
  highlights: Record<Locale, string[]>;
  coords: { lat: number; lng: number };
  /** Ixtiyoriy: public/ papkadagi rasm yo'li, masalan "/cities/samarkand.jpg" */
  image?: string;
};

export const cities: City[] = [
  {
    slug: "samarkand",
    name: { uz: "Samarqand", ru: "Самарканд", en: "Samarkand" },
    description: {
      uz: "Ipak yo'lining qadimiy markazi. Registon maydoni, Shohi Zinda va Go'ri Amir maqbarasi bilan mashhur.",
      ru: "Древний центр Великого шёлкового пути. Известен площадью Регистан, комплексом Шахи-Зинда и мавзолеем Гур-Эмир.",
      en: "An ancient hub of the Silk Road, famous for Registan Square, the Shah-i-Zinda complex and the Gur-e-Amir mausoleum.",
    },
    highlights: {
      uz: ["Registon", "Shohi Zinda", "Go'ri Amir", "Bibi-Xonim masjidi"],
      ru: ["Регистан", "Шахи-Зинда", "Гур-Эмир", "Мечеть Биби-Ханум"],
      en: ["Registan", "Shah-i-Zinda", "Gur-e-Amir", "Bibi-Khanym Mosque"],
    },
    coords: { lat: 39.627, lng: 66.975 },
  },
  {
    slug: "bukhara",
    name: { uz: "Buxoro", ru: "Бухара", en: "Bukhara" },
    description: {
      uz: "Yaxlit saqlangan o'rta asr shahri, o'nlab qadimiy me'moriy yodgorliklarga ega.",
      ru: "Прекрасно сохранившийся средневековый город с множеством древних памятников архитектуры.",
      en: "A remarkably preserved medieval city with dozens of historic monuments.",
    },
    highlights: {
      uz: [
        "Ark qal'asi",
        "Poi Kalon majmuasi",
        "Labi Hovuz",
        "Somoniylar maqbarasi",
      ],
      ru: [
        "Крепость Арк",
        "Комплекс Пои-Калон",
        "Ляби-Хауз",
        "Мавзолей Саманидов",
      ],
      en: [
        "Ark Fortress",
        "Poi Kalon complex",
        "Lyabi-Hauz",
        "Samanid Mausoleum",
      ],
    },
    coords: { lat: 39.7747, lng: 64.4286 },
  },
  {
    slug: "khiva",
    name: { uz: "Xiva", ru: "Хива", en: "Khiva" },
    description: {
      uz: "Devor bilan o'ralgan qadimiy shahar, Ichan Qal'a ochiq osmon ostidagi muzey kabi.",
      ru: "Древний город в крепостных стенах: Ичан-Кала похожа на музей под открытым небом.",
      en: "A walled ancient city whose inner town, Itchan Kala, feels like an open-air museum.",
    },
    highlights: {
      uz: ["Ichan Qal'a", "Kalta Minor", "Juma masjidi", "Tosh Hovli saroyi"],
      ru: ["Ичан-Кала", "Калта-Минор", "Мечеть Джума", "Дворец Таш-Хаули"],
      en: ["Itchan Kala", "Kalta Minor", "Juma Mosque", "Tash Hauli Palace"],
    },
    coords: { lat: 41.3775, lng: 60.3639 },
  },
  {
    slug: "tashkent",
    name: { uz: "Toshkent", ru: "Ташкент", en: "Tashkent" },
    description: {
      uz: "Markaziy Osiyoning yirik poytaxti: eski bozorlar, ajoyib metro va zamonaviy ko'chalar.",
      ru: "Столица и крупнейший город страны: старые базары, знаменитое метро и современные улицы.",
      en: "The capital and largest city, with old bazaars, a famous metro and modern avenues.",
    },
    highlights: {
      uz: [
        "Chorsu bozori",
        "Xast-Imom majmuasi",
        "Toshkent metrosi",
        "Mustaqillik maydoni",
      ],
      ru: [
        "Базар Чорсу",
        "Комплекс Хаст-Имам",
        "Ташкентское метро",
        "Площадь Независимости",
      ],
      en: [
        "Chorsu Bazaar",
        "Khast Imam complex",
        "Tashkent Metro",
        "Independence Square",
      ],
    },
    coords: { lat: 41.2995, lng: 69.2401 },
  },
];

export function getCity(slug: string) {
  return cities.find((c) => c.slug === slug);
}
