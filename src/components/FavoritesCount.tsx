"use client";

import { useFavorites } from "@/lib/favorites";

export default function FavoritesCount() {
  const { favorites } = useFavorites();
  if (favorites.length === 0) return null;
  return (
    <span className="ml-2 inline-flex min-w-5 items-center justify-center rounded-full bg-saffron px-1.5 text-xs font-bold text-ink">
      {favorites.length}
    </span>
  );
}
