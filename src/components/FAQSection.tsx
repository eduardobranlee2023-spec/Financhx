"use client";

import {
  FAQTabsCard,
  type FaqTab,
} from "@/components/vendor/spectrum-ui/faq-tabs-card";

const tabs: FaqTab[] = [
  {
    label: "La demo",
    faqs: [
      {
        question: "¿De verdad la demo es sin compromiso?",
        answer:
          "Sí. Armamos una muestra inicial con los datos de tu negocio para que veas el diseño y cómo funciona en el celular. Si no te convence, no pagás nada.",
      },
      {
        question: "¿Qué necesito para empezar?",
        answer:
          "Solo el nombre de tu negocio, a qué te dedicás y algunas fotos de tus productos o local. Nosotros nos encargamos del resto.",
      },
    ],
  },
  {
    label: "Tiempos",
    faqs: [
      {
        question: "¿Cuánto tarda en estar lista mi web?",
        answer:
          "La demo la tenés en 24 a 48 horas. Una vez aprobada, tu página o tienda online queda publicada y funcionando en pocos días.",
      },
    ],
  },
  {
    label: "Después de publicar",
    faqs: [
      {
        question: "¿Qué pasa si después quiero cambiar precios o agregar productos?",
        answer:
          "Contás con nuestro plan de mantenimiento mensual: nos avisás por WhatsApp y nosotros hacemos los cambios por vos.",
      },
    ],
  },
];

export function FAQSection() {
  return (
    <section
      id="preguntas"
      aria-labelledby="faq-title"
      className="scroll-mt-24 border-t border-[#292929] bg-[#050505] py-20 sm:py-28"
    >
      <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-[0.8fr_1.2fr] lg:px-8">
        <div className="max-w-xl">
          <p className="text-xs font-mono uppercase tracking-[0.18em] text-[#C5C5C5]">
            Respuestas sin vueltas
          </p>
          <h2
            id="faq-title"
            className="mt-3 text-3xl font-semibold tracking-tight text-white sm:text-4xl"
          >
            Preguntas frecuentes.
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[#C5C5C5]">
            Lo que necesitás saber antes de pedir tu muestra gratis.
          </p>
        </div>
        <FAQTabsCard
          tabs={tabs}
          footerLabel="Pedir demo sin compromiso"
          onFooterClick={() =>
            document
              .getElementById("acceso-anticipado")
              ?.scrollIntoView({ behavior: "smooth" })
          }
          className="bg-[#111111]"
        />
      </div>
    </section>
  );
}

