import React from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getDictionaryByLocale, hasLocale } from "@/dictionaries/dictionaries";
import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { ProblemSection } from "@/components/ProblemSection";
import { PlatformModules } from "@/components/PlatformModules";
import { ReconcileDemo } from "@/components/ReconcileDemo";
import { CustomSoftwareSection } from "@/components/CustomSoftwareSection";
import { FAQSection } from "@/components/FAQSection";
import { EarlyAccessForm } from "@/components/EarlyAccessForm";
import { Footer } from "@/components/Footer";
import { WorkflowMarquee } from "@/components/WorkflowMarquee";
import { StatsBanner } from "@/components/vendor/ui-layouts/stats-banner";
import { VideoDemoSection } from "@/components/VideoDemoSection";
import { TransferConceptSection } from "@/components/TransferConceptSection";
import { MotionLabSection } from "@/components/MotionLabSection";
import { UILayoutsMotionSection } from "@/components/UILayoutsMotionSection";
import { QuickContactBar } from "@/components/QuickContactBar";

export function generateStaticParams() {
  return [{ lang: "es" }, { lang: "en" }];
}

export const metadata: Metadata = {
  title: "Financhx — Páginas web y tiendas online para comercios",
  description:
    "Creamos páginas web y tiendas online para negocios locales de Argentina. Pedí una muestra gratis, sin compromiso y sin vueltas.",
  openGraph: {
    title: "Financhx — Páginas web y tiendas online para comercios",
    description:
      "Creamos páginas web y tiendas online para negocios locales de Argentina. Pedí una muestra gratis, sin compromiso y sin vueltas.",
    locale: "es_AR",
  },
  twitter: {
    title: "Financhx — Páginas web y tiendas online para comercios",
    description:
      "Creamos páginas web y tiendas online para negocios locales de Argentina. Pedí una muestra gratis, sin compromiso y sin vueltas.",
  },
};

export default async function HomePage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();

  const dict = await getDictionaryByLocale("es");

  return (
    <div className="min-h-screen bg-[#050505] text-white selection:bg-white/20 selection:text-white">
      <Navbar dict={dict.navbar} lang="es" />
      <main>
        <Hero />
        <StatsBanner />
        <WorkflowMarquee />
        <ProblemSection />
        <VideoDemoSection />
        <PlatformModules />
        <ReconcileDemo />
        <MotionLabSection />
        <UILayoutsMotionSection />
        <TransferConceptSection />
        <CustomSoftwareSection />
        <FAQSection />
        <EarlyAccessForm dict={dict.earlyAccess} />
      </main>
      <Footer dict={dict.footer} lang="es" />
      <QuickContactBar />
    </div>
  );
}
