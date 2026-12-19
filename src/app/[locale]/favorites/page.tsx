import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import type { Locale } from "@/data/cities";
import { cityCards } from "@/lib/localize";
import FavoritesList from "@/components/FavoritesList";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "Favorites" });
  return { title: t("title") };
}

export default async function FavoritesPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("Favorites");
  const c = await getTranslations("Cities");

  return (
    <main className="mx-auto max-w-7xl px-6 py-14">
      <h1 className="font-display text-4xl font-semibold tracking-tight">{t("title")}</h1>
      <p className="mt-3 max-w-xl text-lg text-muted">{t("subtitle")}</p>
      <div className="mt-10">
        <FavoritesList
          cities={cityCards(locale as Locale)}
          moreLabel={c("more")}
          emptyTitle={t("emptyTitle")}
          emptyText={t("emptyText")}
          emptyCta={t("emptyCta")}
        />
      </div>
    </main>
  );
}
