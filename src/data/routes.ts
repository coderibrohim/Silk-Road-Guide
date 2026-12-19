import type { Locale } from "./cities";

type L = Record<Locale, string>;
const l = (uz: string, ru: string, en: string): L => ({ uz, ru, en });

export type RouteDay = { title: L; places: L[] };
export type Route = {
  slug: string;
  days: number;
  cities: string[];
  title: L;
  description: L;
  plan: RouteDay[];
};

const P = {
  registan: l("Registon", "Регистан", "Registan"),
  bibi: l("Bibi-Xonim masjidi", "Мечеть Биби-Ханум", "Bibi-Khanym Mosque"),
  siyob: l("Siyob bozori", "Базар Сиаб", "Siyob Bazaar"),
  shah: l("Shohi Zinda", "Шахи-Зинда", "Shah-i-Zinda"),
  gur: l("Go'ri Amir", "Гур-Эмир", "Gur-e-Amir"),
  ulugbek: l("Ulug'bek rasadxonasi", "Обсерватория Улугбека", "Ulugh Beg Observatory"),
  afrosiyob: l("Afrosiyob muzeyi", "Музей Афрасиаб", "Afrasiyab Museum"),
  konigil: l("Konigil qog'oz ustaxonasi", "Бумажная мастерская Конигиль", "Konigil paper workshop"),
  chorsu: l("Chorsu bozori", "Базар Чорсу", "Chorsu Bazaar"),
  khast: l("Xast-Imom majmuasi", "Комплекс Хаст-Имам", "Khast Imam complex"),
  metro: l("Toshkent metrosi", "Ташкентское метро", "Tashkent Metro"),
  indep: l("Mustaqillik maydoni", "Площадь Независимости", "Independence Square"),
  ark: l("Ark qal'asi", "Крепость Арк", "Ark Fortress"),
  poi: l("Poi Kalon majmuasi", "Комплекс Пои-Калон", "Poi Kalon complex"),
  hauz: l("Labi Hovuz", "Ляби-Хауз", "Lyabi-Hauz"),
  saman: l("Somoniylar maqbarasi", "Мавзолей Саманидов", "Samanid Mausoleum"),
  itchan: l("Ichan Qal'a", "Ичан-Кала", "Itchan Kala"),
  kalta: l("Kalta Minor", "Калта-Минор", "Kalta Minor"),
  juma: l("Juma masjidi", "Мечеть Джума", "Juma Mosque"),
  tash: l("Tosh Hovli saroyi", "Дворец Таш-Хаули", "Tash Hauli Palace"),
};

export const routes: Route[] = [
  {
    slug: "samarkand-classic",
    days: 3,
    cities: ["samarkand"],
    title: l("Samarqand klassikasi", "Классический Самарканд", "Samarkand classics"),
    description: l(
      "Uch kunda shaharning asosiy yodgorliklari, bozori va hunarmandlari.",
      "Три дня: главные памятники, рынок и мастерские города.",
      "Three days of the city's main monuments, its bazaar and its craftspeople."
    ),
    plan: [
      { title: l("Registon va eski shahar", "Регистан и старый город", "Registan and the old town"), places: [P.registan, P.bibi, P.siyob] },
      { title: l("Maqbaralar va rasadxona", "Мавзолеи и обсерватория", "Mausoleums and the observatory"), places: [P.shah, P.gur, P.ulugbek] },
      { title: l("Tarix va hunarmandchilik", "История и ремесло", "History and crafts"), places: [P.afrosiyob, P.konigil] },
    ],
  },
  {
    slug: "silk-road-seven",
    days: 7,
    cities: ["tashkent", "samarkand", "bukhara", "khiva"],
    title: l("Ipak yo'li uchligi", "Большой шёлковый маршрут", "The full Silk Road loop"),
    description: l(
      "Bir haftada to'rt shahar: Toshkentdan Samarqand va Buxoro orqali Xivagacha.",
      "Четыре города за неделю: от Ташкента через Самарканд и Бухару до Хивы.",
      "Four cities in a week: from Tashkent through Samarkand and Bukhara to Khiva."
    ),
    plan: [
      { title: l("Toshkent bozorlari", "Ташкентские базары", "Tashkent markets"), places: [P.chorsu, P.khast] },
      { title: l("Samarqandga yo'l", "Дорога в Самарканд", "On to Samarkand"), places: [P.registan] },
      { title: l("Samarqand", "Самарканд", "Samarkand"), places: [P.shah, P.gur] },
      { title: l("Buxoroga yo'l", "Дорога в Бухару", "On to Bukhara"), places: [P.hauz] },
      { title: l("Buxoro", "Бухара", "Bukhara"), places: [P.ark, P.poi, P.saman] },
      { title: l("Xivaga yo'l", "Дорога в Хиву", "On to Khiva"), places: [P.itchan] },
      { title: l("Xiva", "Хива", "Khiva"), places: [P.kalta, P.juma, P.tash] },
    ],
  },
  {
    slug: "tashkent-one-day",
    days: 1,
    cities: ["tashkent"],
    title: l("Toshkent bir kunda", "Ташкент за один день", "Tashkent in a day"),
    description: l(
      "Poytaxtni tanishtiradigan qisqa yo'nalish: eski shahar, metro va markaziy maydon.",
      "Короткий маршрут по столице: старый город, метро и центральная площадь.",
      "A short loop through the capital: the old town, the metro and the central square."
    ),
    plan: [
      { title: l("Eski shahar va metro", "Старый город и метро", "Old town and metro"), places: [P.chorsu, P.khast, P.metro, P.indep] },
    ],
  },
];

export function getRoutesForCity(slug: string) {
  return routes.filter((r) => r.cities.includes(slug));
}
