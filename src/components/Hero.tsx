"use client";

import React, { useRef, useState } from "react";
import { ArrowRight, ChevronRight, CheckCircle2, AlertTriangle, RefreshCw, Cpu, ShieldCheck, Layers, Building2 } from "lucide-react";
import SmoothFollower from "./vendor/cursify/SmoothFollower";
import { Spotlight, SpotLightItem } from "./vendor/cursify/spotlight";
import { Blocks } from "./vendor/ui-layouts/blocks";
import { GapPattern } from "./vendor/ui-layouts/gap-pattern";
import { TextReveal } from "./vendor/interior/TextReveal";
import { TiltCard, TiltCardItem } from "./vendor/spectrum-ui/tilt-card";
import { RobotFloat } from "./RobotFloat";

const ledgerItems = [
  {
    id: "WEB-01",
    banco: "Tienda online",
    tipo: "Catálogo de fragancias",
    montoBanco: "Publicada",
    comprobante: "Arabian Perfumes",
    contraparte: "Perfumería",
    cuit: "Diseñada para celular",
    montoFactura: "Lista para vender",
    estado: "matched",
    detalle: "Catálogo y WhatsApp a un toque",
    diferencia: null,
    tiempo: "Disponible",
  },
  {
    id: "WEB-02",
    banco: "Sitio web",
    tipo: "Página para barbería",
    montoBanco: "Publicada",
    comprobante: "Tridente Barber",
    contraparte: "Barbería y servicios",
    cuit: "Ubicación y horarios",
    montoFactura: "Contacto directo",
    estado: "diff",
    detalle: "WhatsApp y datos del local",
    diferencia: null,
    tiempo: "Disponible",
  },
];

export function Hero() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [activeTab, setActiveTab] = useState<"all" | "matched" | "diff">("all");

  const filtered = ledgerItems.filter((item) => {
    if (activeTab === "matched") return item.estado === "matched";
    if (activeTab === "diff") return item.estado === "diff";
    return true;
  });

  return (
    <section
      ref={containerRef}
      className="relative min-h-screen pt-32 pb-20 md:pt-40 md:pb-28 overflow-hidden bg-[#050505] text-white flex flex-col justify-center"
    >
      {/* 1. CURSOR LIMPIO Y ELEGANTE DE CURSIFY (SmoothFollower) */}
      <SmoothFollower />

      {/* 2. FONDO DE BLOQUES Y GRID ARQUITECTÓNICA DE UILAYOUTS (blocks.tsx) */}
      <Blocks
        containerRef={containerRef}
        activeDivs={{
          0: new Set([1, 4]),
          2: new Set([3]),
          4: new Set([2, 5]),
          6: new Set([1]),
          8: new Set([4]),
          10: new Set([2]),
          12: new Set([5]),
          14: new Set([3]),
        }}
        activeDivsClass="bg-white/[0.03]"
        divClass="border-white/[0.02]"
      />

      {/* Gradientes sutiles monocromáticos (Negro y Blanco puro) */}
      <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(ellipse_80%_50%_at_50%_-20%,rgba(255,255,255,0.08),transparent_70%)]" />
      <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(ellipse_60%_40%_at_50%_120%,rgba(255,255,255,0.03),transparent_70%)]" />

      <div className="pointer-events-none absolute inset-x-0 top-24 z-[1] flex justify-center">
        <RobotFloat />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        {/* TEXTO Y TITULARES */}
        <div className="max-w-3xl mx-auto text-center space-y-6 mb-12">
          
          {/* Eyebrow badge oficial con estilo exacto de los repos */}
          <div className="inline-flex items-center gap-2.5 px-3.5 py-1 rounded-full border border-white/10 bg-white/[0.03] text-xs font-mono text-neutral-300">
            <span className="tracking-wider uppercase font-semibold text-white">Agencia Web & E-commerce</span>
            <span className="text-neutral-600">/</span>
            <span className="text-neutral-400">Para comercios y negocios</span>
          </div>

          {/* Headline animado palabra por palabra con TextReveal (de interior-main) */}
          <div className="relative">
            <TextReveal
              text="Tu negocio en internet, listo para vender. Sin vueltas."
              by="word"
              stagger={0.06}
              maxDuration={1.4}
              className="text-4xl sm:text-6xl md:text-7xl font-bold tracking-tight text-white leading-[1.08] inline-block"
            />
          </div>

          {/* Subtitle en escala de grises refinada */}
          <p className="text-base sm:text-lg md:text-xl text-neutral-400 font-normal leading-relaxed max-w-2xl mx-auto">
            Creamos la página web o tienda online de tu local. Antes de que pagues un peso, te armamos una muestra gratis con el nombre y las fotos de tu negocio.
          </p>

          {/* BOTONES INTERACTIVOS - DIRECTOS DE UILAYOUTS (btn-creative-right & btn-hover-outline) */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-2">
            {/* Botón principal */}
            <a
              href="#acceso-anticipado"
              className="group relative cursor-pointer px-7 py-3.5 w-full sm:w-auto border border-white bg-white hover:bg-neutral-200 text-black rounded-full font-semibold text-sm transition-all duration-300 shadow-[0_0_20px_rgba(255,255,255,0.15)] flex items-center justify-center gap-2"
            >
              <span>Pedir demo sin compromiso</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </a>

            {/* Botón secundario */}
            <a
              href="#software-a-medida"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-medium text-white border border-white/20 hover:border-white hover:bg-white hover:text-black rounded-full transition-all duration-300"
            >
              <span>Ver proyectos</span>
              <ChevronRight className="w-4 h-4" />
            </a>
          </div>

          {/* Micro badges de confianza */}
          <div className="flex flex-wrap items-center justify-center gap-6 pt-4 text-xs text-neutral-400 font-mono">
            <span className="flex items-center gap-1.5">
              <ShieldCheck className="w-3.5 h-3.5 text-neutral-200" />
              Muestra gratis en 24 hs
            </span>
            <span className="flex items-center gap-1.5">
              <Layers className="w-3.5 h-3.5 text-neutral-200" />
              Trato directo por WhatsApp
            </span>
            <span className="flex items-center gap-1.5">
              <Building2 className="w-3.5 h-3.5 text-neutral-200" />
              Sin compromiso
            </span>
          </div>
        </div>

        {/* 3. PATRÓN DE RUPTURA ARQUITECTÓNICA (GapPattern de uilayouts) */}
        <div className="max-w-5xl mx-auto my-6">
          <GapPattern />
        </div>

        {/* 4. TARJETA PERSPECTIVA 3D TILT DE SPECTRUM-UI CON SPOTLIGHT DE CURSIFY */}
        <div className="max-w-5xl mx-auto">
          <TiltCard
            maxTilt={6}
            perspective={1400}
            scale={1.01}
            glare={true}
            glareColor="rgba(255, 255, 255, 0.08)"
            className="border border-white/10 bg-transparent shadow-[0_25px_60px_-15px_rgba(0,0,0,0.9)]"
          >
            <TiltCardItem depth={20}>
              <Spotlight ProximitySpotlight={true} HoverFocusSpotlight={true} CursorFlowGradient={true}>
                <SpotLightItem className="rounded-2xl border border-white/10 bg-neutral-950/90 backdrop-blur-xl">
                  <div className="relative rounded-2xl overflow-hidden bg-[#0A0A0A]">
                    
                    {/* Topbar del browser */}
                    <div className="flex items-center justify-between px-4 py-3 bg-[#111111] border-b border-white/10">
                      <div className="flex items-center gap-3">
                        <div className="flex items-center gap-1.5">
                          <div className="w-2.5 h-2.5 rounded-full bg-white/20" />
                          <div className="w-2.5 h-2.5 rounded-full bg-white/20" />
                          <div className="w-2.5 h-2.5 rounded-full bg-white/20" />
                        </div>
                        <div className="h-4 w-px bg-white/10" />
                        <div className="flex items-center gap-2">
                          <span className="text-xs font-mono font-semibold text-white tracking-wide">
                            Financhx · Tu negocio en internet
                          </span>
                          <span className="text-[10px] text-neutral-400 font-mono px-2 py-0.5 rounded bg-white/5 border border-white/10">
                            Muestra de proyecto
                          </span>
                        </div>
                      </div>

                      <div className="flex items-center gap-2">
                        <span className="inline-flex items-center gap-1.5 text-[11px] font-mono text-white bg-white/10 border border-white/20 px-2.5 py-0.5 rounded-full">
                          Demo lista
                        </span>
                      </div>
                    </div>

                    {/* Ribbon de métricas clave con efecto 3D Lift */}
                    <TiltCardItem depth={30}>
                      <div className="grid grid-cols-2 md:grid-cols-4 gap-px bg-white/10 border-b border-white/10">
                        {[
                          { label: "Proyectos reales", value: "5", sub: "Sitios publicados" },
                          { label: "Tienda online", value: "24 hs", sub: "Muestra inicial" },
                          { label: "Contacto", value: "WhatsApp", sub: "Directo con nosotros" },
                          { label: "Diseño", value: "A medida", sub: "Para tu negocio" },
                        ].map((m) => (
                          <div key={m.label} className="p-4 bg-[#0D0D0D]">
                            <div className="text-[11px] text-neutral-400 font-mono">{m.label}</div>
                            <div className="text-lg font-bold font-mono text-white mt-1">{m.value}</div>
                            <div className="text-[10px] text-neutral-500 font-mono mt-0.5">{m.sub}</div>
                          </div>
                        ))}
                      </div>
                    </TiltCardItem>

                    {/* Filtros de estado */}
                    <div className="flex items-center justify-between px-4 py-2.5 bg-[#111111] border-b border-white/10">
                      <div className="flex items-center gap-1.5">
                        {(["all", "matched", "diff"] as const).map((tab) => (
                          <button
                            key={tab}
                            onClick={() => setActiveTab(tab)}
                            className={`px-3 py-1 text-xs rounded-md font-mono transition-colors ${
                              activeTab === tab
                                ? "bg-white text-black font-semibold"
                                : "text-neutral-400 hover:text-white"
                            }`}
                          >
                            {tab === "all"
                              ? `Todas (${ledgerItems.length})`
                              : tab === "matched"
                              ? "Tienda online"
                              : "Sitio web"}
                          </button>
                        ))}
                      </div>

                      <div className="flex items-center gap-2 text-[11px] font-mono text-neutral-400">
                        <RefreshCw className="w-3 h-3 text-neutral-400" />
                        <span>Proyectos de comercios locales</span>
                      </div>
                    </div>

                    {/* Tabla de operaciones */}
                    <div className="overflow-x-auto">
                      <table className="w-full text-left border-collapse text-xs">
                        <thead>
                          <tr className="bg-[#0A0A0A] text-neutral-400 border-b border-white/10 font-mono">
                            {["Tipo de sitio", "Estado", "Proyecto / Rubro", "Qué incluye", "Disponible"].map((h) => (
                              <th key={h} className="py-2.5 px-4 font-medium text-[10px] uppercase tracking-wider">
                                {h}
                              </th>
                            ))}
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-white/[0.06] bg-[#0D0D0D]">
                          {filtered.map((item) => (
                            <tr key={item.id} className="hover:bg-white/[0.02] transition-colors font-mono">
                              <td className="py-3 px-4">
                                <div className="font-medium text-white text-xs">{item.tipo}</div>
                                <div className="text-[10px] text-neutral-400 mt-0.5">{item.banco}</div>
                                <div className="text-[9px] text-neutral-500 mt-0.5">
                                  {item.id} · {item.tiempo}
                                </div>
                              </td>
                              <td className="py-3 px-4">
                                <span className="font-semibold text-white">{item.montoBanco}</span>
                              </td>
                              <td className="py-3 px-4">
                                <div className="text-white font-medium text-xs">{item.comprobante}</div>
                                <div className="text-[10px] text-neutral-400">{item.contraparte}</div>
                                <div className="text-[9px] text-neutral-500 mt-0.5">{item.cuit}</div>
                              </td>
                              <td className="py-3 px-4">
                                <span className="text-neutral-300">{item.montoFactura}</span>
                                {item.diferencia && (
                                  <div className="text-[10px] text-neutral-400 font-semibold mt-0.5">
                                    Dif: {item.diferencia}
                                  </div>
                                )}
                              </td>
                              <td className="py-3 px-4">
                                <div className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded border border-white/20 bg-white/5 text-[11px] font-medium text-white">
                                  {item.estado === "matched" ? (
                                    <CheckCircle2 className="w-3 h-3 text-white" />
                                  ) : (
                                    <AlertTriangle className="w-3 h-3 text-neutral-300" />
                                  )}
                                  <span>{item.estado === "matched" ? "Tienda online" : "Sitio web"}</span>
                                </div>
                                <div className="text-[9px] text-neutral-400 mt-1 max-w-[180px] truncate">
                                  {item.detalle}
                                </div>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>

                    {/* Footer bar */}
                    <div className="px-4 py-2.5 bg-[#0A0A0A] border-t border-white/10 flex flex-wrap items-center justify-between text-[10px] font-mono text-neutral-400 gap-2">
                      <span className="flex items-center gap-1.5 text-neutral-300">
                        <Cpu className="w-3.5 h-3.5 text-neutral-400" />
                        Sitios pensados para tus clientes
                      </span>
                      <span>Financhx · Argentina</span>
                    </div>

                  </div>
                </SpotLightItem>
              </Spotlight>
            </TiltCardItem>
          </TiltCard>
        </div>

      </div>
    </section>
  );
}

