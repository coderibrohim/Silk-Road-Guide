import { getTranslations, setRequestLocale } from "next-intl/server";
import LanguageSwitcher from "@/components/LanguageSwitcher";

export default async function HomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("Home");

  return (
    <main className="mx-auto max-w-3xl p-10">
      <LanguageSwitcher />
      <h1 className="mt-8 text-4xl font-bold">{t("title")}</h1>
      <p className="mt-4 text-lg text-gray-700">{t("subtitle")}</p>
    </main>
  );
}
