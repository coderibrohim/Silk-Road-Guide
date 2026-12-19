import { cities, type Locale } from "@/data/cities";
import type { CityCardData } from "@/components/CityCard";

export function cityCards(locale: Locale): CityCardData[] {
  return cities.map((c) => ({
    slug: c.slug,
    name: c.name[locale],
    description: c.description[locale],
    image: c.image,
  }));
}

export function cityNames(locale: Locale): Record<string, string> {
  return Object.fromEntries(cities.map((c) => [c.slug, c.name[locale]]));
}
