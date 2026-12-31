"use client";

import { LogoMarquee } from "@/components/vendor/interior/logo-marquee";

const workflowItems = [
  { id: "consulta", label: "Nos contás de tu negocio" },
  { id: "muestra", label: "Preparamos tu demo" },
  { id: "diseno", label: "Diseño para tu local" },
  { id: "publicacion", label: "Publicamos tu sitio" },
  { id: "contacto", label: "WhatsApp directo" },
  { id: "actualizaciones", label: "Actualizaciones" },
];

export function WorkflowMarquee() {
  return (
    <section
      aria-label="Cómo trabajamos en Financhx"
      className="border-b border-[#292929] bg-[#050505] py-8"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <p className="mb-3 text-center text-[10px] font-mono uppercase tracking-[0.18em] text-[#858585]">
          De la primera charla a tu negocio en internet
        </p>
        <LogoMarquee
          items={workflowItems}
          label="Etapas para crear tu página o tienda online"
          speed={32}
          gap={20}
          className="border-[#292929] bg-[#0D0D0D] dark:bg-[#0D0D0D]"
        />
      </div>
    </section>
  );
}
