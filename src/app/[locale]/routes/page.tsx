import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { getCity, type Locale } from "@/data/cities";
import { routes } from "@/data/routes";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "Routes" });
  return { title: t("title"), description: t("subtitle") };
}

export default async function RoutesPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const l = locale as Locale;
  const t = await getTranslations("Routes");
  const h = await getTranslations("Home");

  return (
    <main className="mx-auto max-w-5xl px-6 py-14">
      <h1 className="font-display text-4xl font-semibold tracking-tight">{t("title")}</h1>
      <p className="mt-3 max-w-xl text-lg text-muted">{t("subtitle")}</p>

      <div className="mt-14 flex flex-col gap-20">
        {routes.map((route) => (
          <section key={route.slug} id={route.slug} className="scroll-mt-8">
            <div className="flex flex-wrap items-baseline gap-x-6 gap-y-2 border-b-2 border-ink pb-4">
              <span className="font-display text-2xl font-semibold text-lapis">{h("days", { count: route.days })}</span>
              <h2 className="font-display text-2xl font-semibold tracking-tight">{route.title[l]}</h2>
            </div>
            <p className="mt-4 max-w-prose text-lg text-muted">{route.description[l]}</p>
            <p className="mt-4 flex flex-wrap items-center gap-2">
              <span className="font-semibold">{t("citiesInRoute")}:</span>
              {route.cities.map((slug) => (
                <Link key={slug} href={`/cities/${slug}`} className="rounded-full bg-mist px-4 py-1.5 text-sm font-bold text-turq hover:bg-line">
                  {getCity(slug)?.name[l]}
                </Link>
              ))}
            </p>

            <ol className="mt-8 grid gap-4 sm:grid-cols-2">
              {route.plan.map((day, i) => (
                <li key={i} className="rounded-2xl bg-white p-6 ring-1 ring-line">
                  <p className="font-bold text-turq">{t("day", { n: i + 1 })}</p>
                  <h3 className="mt-1 font-display text-lg font-semibold tracking-tight">{day.title[l]}</h3>
                  <ul className="mt-4 space-y-2 text-[15px]">
                    {day.places.map((p, j) => (
                      <li key={j} className="border-l-2 border-saffron pl-3">{p[l]}</li>
                    ))}
                  </ul>
                </li>
              ))}
            </ol>
          </section>
        ))}
      </div>
    </main>
  );
}
