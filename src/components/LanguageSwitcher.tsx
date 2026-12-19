"use client";

import { useLocale, useTranslations } from "next-intl";
import { usePathname, useRouter } from "@/i18n/navigation";
import { routing } from "@/i18n/routing";

export default function LanguageSwitcher() {
  const t = useTranslations("Nav");
  const locale = useLocale();
  const pathname = usePathname();
  const router = useRouter();

  return (
    <div role="group" aria-label={t("language")} className="flex gap-1 rounded-full bg-white/10 p-1">
      {routing.locales.map((l) => (
        <button
          key={l}
          type="button"
          lang={l}
          onClick={() => router.replace(pathname, { locale: l })}
          aria-pressed={l === locale}
          className={`min-h-9 min-w-10 rounded-full px-3 text-sm font-bold transition-colors ${
            l === locale ? "bg-saffron text-ink" : "text-white hover:bg-white/15"
          }`}
        >
          {l.toUpperCase()}
        </button>
      ))}
    </div>
  );
}
