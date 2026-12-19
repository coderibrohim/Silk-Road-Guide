import { Link } from "@/i18n/navigation";
import CityArt from "./CityArt";
import FavoriteButton from "./FavoriteButton";

export type CityCardData = {
  slug: string;
  name: string;
  description: string;
  image?: string;
};

export default function CityCard({
  city,
  moreLabel,
}: {
  city: CityCardData;
  moreLabel: string;
}) {
  return (
    <article className="group relative flex flex-col overflow-hidden rounded-3xl bg-white ring-1 ring-line">
      <div className="relative aspect-[4/3] overflow-hidden">
        {city.image ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={city.image} alt="" className="size-full object-cover" />
        ) : (
          <CityArt slug={city.slug} className="size-full" />
        )}
      </div>
      <div className="p-6">
        <h3 className="font-display text-xl font-semibold tracking-tight">
          <Link
            href={`/cities/${city.slug}`}
            className="after:absolute after:inset-0 after:content-['']"
          >
            {city.name}
          </Link>
        </h3>
        <p className="mt-2 max-w-prose text-[15px] leading-relaxed text-muted">{city.description}</p>
        <span className="mt-4 inline-block font-semibold text-turq group-hover:underline">{moreLabel}</span>
      </div>
      <FavoriteButton slug={city.slug} className="absolute right-4 top-4 z-10 shadow-sm" />
    </article>
  );
}
