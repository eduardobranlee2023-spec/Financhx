import { notFound } from "next/navigation";
import { hasLocale } from "@/dictionaries/dictionaries";
import { LocalBusinessLanding } from "@/components/LocalBusinessLanding";

export function generateStaticParams() {
  return [{ lang: "es" }, { lang: "en" }];
}

export default async function HomePage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();

  return <LocalBusinessLanding lang={lang} />;
}
