import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import LanguageSwitcher from "./LanguageSwitcher";
import FavoritesCount from "./FavoritesCount";

export default async function Navbar() {
  const t = await getTranslations("Nav");
  const links = [
    { href: "/cities", label: t("cities") },
    { href: "/routes", label: t("routes") },
  ];
  const linkClass = "rounded-full px-4 py-2 font-semibold text-white/90 hover:bg-white/10 hover:text-white";

  return (
    <header className="bg-ink text-white">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between gap-4 px-6">
        <Link href="/" className="flex items-center gap-3 font-display text-lg font-semibold tracking-tight">
          <svg width="32" height="32" viewBox="0 0 32 32" aria-hidden="true">
            <rect width="32" height="32" rx="9" fill="#f4a62a" />
            <path d="M5 22 C 11 8, 21 24, 27 10" fill="none" stroke="#0e1a3d" strokeWidth="3" strokeLinecap="round" />
          </svg>
          <span className="hidden whitespace-nowrap min-[480px]:inline">Silk Road Guide</span>
          <span className="sr-only min-[480px]:hidden">Silk Road Guide</span>
        </Link>

        <nav className="hidden items-center gap-1 md:flex" aria-label="Asosiy">
          {links.map((l) => (
            <Link key={l.href} href={l.href} className={linkClass}>
              {l.label}
            </Link>
          ))}
          <Link href="/favorites" className={`${linkClass} flex items-center`}>
            {t("favorites")}
            <FavoritesCount />
          </Link>
        </nav>

        <div className="flex items-center gap-2">
          <LanguageSwitcher />
          <details className="relative md:hidden">
            <summary className="flex min-h-11 cursor-pointer list-none items-center rounded-full bg-white/10 px-4 text-sm font-bold [&::-webkit-details-marker]:hidden">
              {t("menu")}
            </summary>
            <div className="absolute right-0 z-30 mt-2 flex w-56 flex-col rounded-2xl bg-white p-2 text-ink shadow-lg">
              {[...links, { href: "/favorites", label: t("favorites") }].map((l) => (
                <Link key={l.href} href={l.href} className="rounded-xl px-4 py-3 font-semibold hover:bg-mist">
                  {l.label}
                </Link>
              ))}
            </div>
          </details>
        </div>
      </div>
    </header>
  );
}
