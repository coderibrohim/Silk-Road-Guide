"use client";

import { useFavorites } from "@/lib/favorites";
import { Link } from "@/i18n/navigation";
import CityCard, { type CityCardData } from "./CityCard";

export default function FavoritesList({
  cities,
  moreLabel,
  emptyTitle,
  emptyText,
  emptyCta,
}: {
  cities: CityCardData[];
  moreLabel: string;
  emptyTitle: string;
  emptyText: string;
  emptyCta: string;
}) {
  const { favorites } = useFavorites();
  const saved = cities.filter((c) => favorites.includes(c.slug));

  if (saved.length === 0) {
    return (
      <div className="rounded-3xl bg-white p-10 ring-1 ring-line">
        <h2 className="font-display text-xl font-semibold">{emptyTitle}</h2>
        <p className="mt-2 max-w-md text-muted">{emptyText}</p>
        <Link href="/cities" className="mt-6 inline-flex min-h-12 items-center rounded-full bg-ink px-6 font-semibold text-white hover:bg-lapis">
          {emptyCta}
        </Link>
      </div>
    );
  }

  return (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {saved.map((c) => (
        <CityCard key={c.slug} city={c} moreLabel={moreLabel} />
      ))}
    </div>
  );
}
