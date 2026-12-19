import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";

export default async function Footer() {
  const t = await getTranslations("Footer");
  const n = await getTranslations("Nav");
  return (
    <footer className="bg-ink text-white">
      <div className="mx-auto flex max-w-7xl flex-wrap items-start justify-between gap-8 px-6 py-12">
        <div>
          <p className="font-display text-lg font-semibold">Silk Road Guide</p>
          <p className="mt-2 max-w-xs text-[15px] text-white/75">{t("tagline")}</p>
        </div>
        <nav className="flex flex-wrap gap-x-8 gap-y-2 font-semibold">
          <Link href="/cities" className="hover:underline">{n("cities")}</Link>
          <Link href="/routes" className="hover:underline">{n("routes")}</Link>
          <Link href="/favorites" className="hover:underline">{n("favorites")}</Link>
        </nav>
      </div>
      <div className="border-t border-white/15">
        <p className="mx-auto max-w-7xl px-6 py-5 text-sm text-white/70">{t("rights")}</p>
      </div>
    </footer>
  );
}
