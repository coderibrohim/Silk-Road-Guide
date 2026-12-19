import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { routing } from "@/i18n/routing";
import { cities, getCity, type Locale } from "@/data/cities";
import { getRoutesForCity } from "@/data/routes";
import { cityCards } from "@/lib/localize";
import CityArt from "@/components/CityArt";
import CityCard from "@/components/CityCard";
import FavoriteButton from "@/components/FavoriteButton";
import MapView from "@/components/MapView";

type Props = { params: Promise<{ locale: string; slug: string }> };

export function generateStaticParams() {
  return routing.locales.flatMap((locale) => cities.map((city) => ({ locale, slug: city.slug })));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, slug } = await params;
  const city = getCity(slug);
  if (!city) return {};
  return { title: city.name[locale as Locale], description: city.description[locale as Locale] };
}

export default async function CityPage({ params }: Props) {
  const { locale, slug } = await params;
  setRequestLocale(locale);
  const city = getCity(slug);
  if (!city) notFound();

  const l = locale as Locale;
  const t = await getTranslations("Cities");
  const r = await getTranslations("Home");
  const related = getRoutesForCity(slug);
  const others = cityCards(l).filter((c) => c.slug !== slug);

  return (
    <main>
      <section className="bg-ink text-white">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-6 pb-16 pt-6 lg:grid-cols-2">
          <div>
            <Link href="/cities" className="font-semibold text-saffron hover:underline">← {t("back")}</Link>
            <h1 className="mt-6 font-display text-[clamp(2.4rem,6vw,4.5rem)] font-semibold leading-none tracking-tight break-words">
              {city.name[l]}
            </h1>
            <p className="mt-6 max-w-lg text-lg leading-relaxed text-white/80">{city.description[l]}</p>
            <div className="mt-8">
              <FavoriteButton slug={city.slug} withLabel />
            </div>
          </div>
          <div className="aspect-[4/3] overflow-hidden rounded-3xl">
            {city.image ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={city.image} alt="" className="size-full object-cover" />
            ) : (
              <CityArt slug={city.slug} className="size-full" />
            )}
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-6 py-16">
        <div className="grid gap-12 lg:grid-cols-[1fr_1.3fr]">
          <section>
            <h2 className="font-display text-2xl font-semibold tracking-tight">{t("highlights")}</h2>
            <ul className="mt-6 border-t border-line">
              {city.highlights[l].map((place) => (
                <li key={place} className="border-b border-line py-4 text-lg font-semibold">{place}</li>
              ))}
            </ul>
          </section>
          <section>
            <h2 className="font-display text-2xl font-semibold tracking-tight">{t("mapTitle")}</h2>
            <MapView
              className="mt-6 h-96"
              zoom={12}
              openLabel={t("openCity")}
              markers={[{ slug: city.slug, name: city.name[l], lat: city.coords.lat, lng: city.coords.lng, href: "#" }]}
            />
          </section>
        </div>

        {related.length > 0 && (
          <section className="mt-20">
            <h2 className="font-display text-2xl font-semibold tracking-tight">{t("inRoutes")}</h2>
            <ul className="mt-6 border-t border-line">
              {related.map((route) => (
                <li key={route.slug} className="border-b border-line">
                  <Link href={`/routes#${route.slug}`} className="flex flex-wrap items-baseline justify-between gap-2 py-5 hover:bg-white/70 md:px-3">
                    <span className="font-display text-lg font-semibold">{route.title[l]}</span>
                    <span className="font-semibold text-turq">{r("days", { count: route.days })}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        )}

        <section className="mt-20">
          <h2 className="font-display text-2xl font-semibold tracking-tight">{t("otherCities")}</h2>
          <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {others.map((c) => (
              <CityCard key={c.slug} city={c} moreLabel={t("more")} />
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}
