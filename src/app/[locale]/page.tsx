import { getTranslations, setRequestLocale } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import type { Locale } from "@/data/cities";
import { routes } from "@/data/routes";
import { cityCards, cityNames } from "@/lib/localize";
import CityCard from "@/components/CityCard";
import SilkRoadMap from "@/components/SilkRoadMap";

export default async function HomePage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const l = locale as Locale;
  const t = await getTranslations("Home");
  const c = await getTranslations("Cities");
  const cards = cityCards(l);

  return (
    <main>
      {/* Hero */}
      <section className="relative overflow-hidden bg-ink text-white">
        <div aria-hidden="true" className="tile-bg absolute inset-0 opacity-[0.06]" />
        <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-6 pb-20 pt-10 lg:grid-cols-[1fr_1.1fr] lg:pb-28 lg:pt-16">
          <div>
            <h1 className="font-display text-[clamp(2rem,4.4vw,3.6rem)] font-semibold leading-[1.08] tracking-tight text-balance break-words">
              {t("heroTitle")}
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-white/80">{t("heroText")}</p>
            <div className="mt-9 flex flex-wrap gap-3">
              <Link href="/routes" className="inline-flex min-h-12 items-center rounded-full bg-saffron px-7 font-bold text-ink hover:bg-[#ffb94a]">
                {t("ctaRoutes")}
              </Link>
              <Link href="/cities" className="inline-flex min-h-12 items-center rounded-full border border-white/40 px-7 font-bold hover:bg-white/10">
                {t("ctaCities")}
              </Link>
            </div>
          </div>
          <figure>
            <SilkRoadMap names={cityNames(l)} />
            <figcaption className="mt-3 text-sm text-white/70">{t("mapCaption")}</figcaption>
          </figure>
        </div>
      </section>

      {/* Shaharlar */}
      <section className="mx-auto max-w-7xl px-6 py-20">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h2 className="font-display text-3xl font-semibold tracking-tight">{t("citiesTitle")}</h2>
            <p className="mt-3 max-w-lg text-lg text-muted">{t("citiesText")}</p>
          </div>
          <Link href="/cities" className="font-bold text-turq hover:underline">{t("allCities")}</Link>
        </div>
        <div className="mt-10 grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
          {cards.map((city) => (
            <CityCard key={city.slug} city={city} moreLabel={c("more")} />
          ))}
        </div>
      </section>

      {/* Yo'nalishlar */}
      <section className="bg-mist">
        <div className="mx-auto max-w-7xl px-6 py-20">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <h2 className="font-display text-3xl font-semibold tracking-tight">{t("routesTitle")}</h2>
              <p className="mt-3 max-w-lg text-lg text-muted">{t("routesText")}</p>
            </div>
            <Link href="/routes" className="font-bold text-turq hover:underline">{t("allRoutes")}</Link>
          </div>
          <ul className="mt-10 border-t border-ink/20">
            {routes.map((r) => (
              <li key={r.slug} className="border-b border-ink/20">
                <Link
                  href={`/routes#${r.slug}`}
                  className="grid items-baseline gap-2 py-7 hover:bg-white/60 md:grid-cols-[9rem_1fr_1.2fr] md:gap-8 md:px-4"
                >
                  <span className="font-display text-2xl font-semibold text-lapis">{t("days", { count: r.days })}</span>
                  <span className="font-display text-xl font-semibold tracking-tight">{r.title[l]}</span>
                  <span className="max-w-prose text-muted">{r.description[l]}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Nega */}
      <section className="mx-auto max-w-7xl px-6 py-20">
        <h2 className="font-display text-3xl font-semibold tracking-tight">{t("whyTitle")}</h2>
        <div className="mt-10 grid gap-10 md:grid-cols-3 md:gap-0">
          {[1, 2, 3].map((n) => (
            <div key={n} className="md:border-l md:border-line md:px-8 md:first:border-l-0 md:first:pl-0">
              <h3 className="font-display text-lg font-semibold">{t(`why${n}Title` as "why1Title")}</h3>
              <p className="mt-3 max-w-sm leading-relaxed text-muted">{t(`why${n}Text` as "why1Text")}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="mx-auto max-w-7xl px-6 pb-20">
        <div className="rounded-[2rem] bg-saffron px-8 py-14 text-ink md:px-14">
          <h2 className="max-w-xl font-display text-3xl font-semibold leading-tight tracking-tight text-balance">{t("ctaTitle")}</h2>
          <p className="mt-4 max-w-md text-lg">{t("ctaText")}</p>
          <Link href="/routes" className="mt-8 inline-flex min-h-12 items-center rounded-full bg-ink px-7 font-bold text-white hover:bg-lapis">
            {t("ctaButton")}
          </Link>
        </div>
      </section>
    </main>
  );
}
