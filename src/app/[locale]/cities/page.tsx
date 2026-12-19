import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { cities, type Locale } from "@/data/cities";
import { cityCards } from "@/lib/localize";
import CityCard from "@/components/CityCard";
import MapView from "@/components/MapView";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "Cities" });
  return { title: t("title"), description: t("subtitle") };
}

export default async function CitiesPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const l = locale as Locale;
  const t = await getTranslations("Cities");

  const markers = cities.map((c) => ({
    slug: c.slug,
    name: c.name[l],
    lat: c.coords.lat,
    lng: c.coords.lng,
    href: `/${locale}/cities/${c.slug}`,
  }));

  return (
    <main className="mx-auto max-w-7xl px-6 py-14">
      <h1 className="font-display text-4xl font-semibold tracking-tight">{t("title")}</h1>
      <p className="mt-3 max-w-xl text-lg text-muted">{t("subtitle")}</p>

      <div className="mt-10 grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
        {cityCards(l).map((city) => (
          <CityCard key={city.slug} city={city} moreLabel={t("more")} />
        ))}
      </div>

      <h2 className="mt-20 font-display text-2xl font-semibold tracking-tight">{t("mapTitle")}</h2>
      <p className="mt-2 text-muted">{t("mapHint")}</p>
      <MapView markers={markers} openLabel={t("openCity")} className="mt-6 h-[28rem]" />
    </main>
  );
}
