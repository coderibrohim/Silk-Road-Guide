"use client";

import { useTranslations } from "next-intl";
import { useFavorites } from "@/lib/favorites";

export default function FavoriteButton({
  slug,
  withLabel = false,
  className = "",
}: {
  slug: string;
  withLabel?: boolean;
  className?: string;
}) {
  const t = useTranslations("Favorites");
  const { favorites, toggle } = useFavorites();
  const saved = favorites.includes(slug);
  const label = saved ? t("remove") : t("add");

  return (
    <button
      type="button"
      onClick={() => toggle(slug)}
      aria-pressed={saved}
      aria-label={withLabel ? undefined : label}
      title={label}
      className={`inline-flex min-h-11 items-center justify-center gap-2 rounded-full font-semibold transition-colors ${
        saved ? "bg-rose text-white" : "bg-white text-ink hover:bg-mist"
      } ${withLabel ? "px-5 text-sm" : "size-11"} ${className}`}
    >
      <svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true" fill={saved ? "currentColor" : "none"} stroke="currentColor" strokeWidth="2" strokeLinejoin="round">
        <path d="M12 21s-7.5-4.6-9.5-9.2C1.2 8.6 3 5.5 6.2 5.5c2 0 3.4 1 5.8 3.4 2.4-2.4 3.8-3.4 5.8-3.4 3.2 0 5 3.1 3.7 6.3C19.5 16.4 12 21 12 21Z" />
      </svg>
      {withLabel && <span>{label}</span>}
    </button>
  );
}
