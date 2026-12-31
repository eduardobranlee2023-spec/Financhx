"use client";

import React, { useState, useRef } from "react";
import { motion, useInView } from "motion/react";
import {
  TrendingUp, ShieldCheck, ArrowRight,
  CheckCircle, Clock, Database,
} from "lucide-react";
import { FinanchxLogo } from "./FinanchxLogo";

const pipelineSteps = [
  { num: "1", title: "Nos contás qué necesitás", desc: "Nos compartís el nombre de tu local, el rubro y algunas fotos.", status: "listo", statusColor: "text-[#22D3A5]" },
  { num: "2", title: "Preparamos tu muestra", desc: "Armamos una primera versión para que la veas desde el celular.", status: "listo", statusColor: "text-[#22D3A5]" },
  { num: "3", title: "La publicamos", desc: "Si te gusta, la dejamos online y conectamos tus medios de contacto.", status: "activo", statusColor: "text-[#E5E5E5]" },
  { num: "4", title: "Publicación y acompañamiento", desc: "Revisamos la muestra con vos y te ayudamos a mantener el sitio al día.", status: "listo", statusColor: "text-[#F59E0B]" },
];

const reconcileFeatures = [
  "Página para tu local",
  "Catálogo de productos",
  "Ubicación y horarios",
  "WhatsApp a un toque",
  "Pagos y envíos configurados",
  "Mantenimiento opcional",
];

export function PlatformModules() {
  const [activeStep, setActiveStep] = useState(2);
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.1 });

  return (
    <section id="plataforma" ref={ref} className="scroll-mt-24 py-28 bg-[#050505] relative border-t border-[#292929]/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, ease: [0.23, 1, 0.32, 1] }}
          className="max-w-3xl mb-16"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#0D0D0D] border border-[#292929] text-xs font-mono text-[#C5C5C5] mb-5">
            <Database className="w-3.5 h-3.5 text-[#E5E5E5]" />
            <span>SOLUCIONES PARA TU NEGOCIO</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#FFFFFF] tracking-tight leading-tight">
            Todo lo que tu negocio necesita<br className="hidden sm:block" /> para verse profesional.
          </h2>
          <p className="mt-4 text-base sm:text-lg text-[#C5C5C5] leading-relaxed">
            Desde una página para tu local hasta una tienda online lista para vender, con ayuda directa cuando la necesites.
          </p>
        </motion.div>

        <div className="space-y-6">

          {/* ── SOLUTION 01 ── */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, ease: [0.23, 1, 0.32, 1], delay: 0.1 }}
            className="relative rounded-3xl overflow-hidden border border-[#292929] bg-[#0D0D0D] p-6 sm:p-10"
          >
            {/* Animated border beam */}
            <div className="absolute inset-0 rounded-3xl pointer-events-none overflow-hidden">
              <motion.div
                className="absolute h-[1px] w-32 bg-gradient-to-r from-transparent via-[#E5E5E5] to-transparent top-0 left-0"
                animate={{ x: ["0%", "calc(100vw)"] }}
                transition={{ duration: 6, repeat: Infinity, ease: "linear" }}
              />
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              {/* Left: info */}
              <div className="lg:col-span-6 space-y-5">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="px-3 py-1 rounded-full bg-white text-[#050505] text-xs font-mono font-bold">SOLUCIÓN 01</span>
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white/40/10 text-[#22D3A5] border border-[#22D3A5]/20 text-xs font-mono">
                    <span className="w-1.5 h-1.5 rounded-full bg-white/40 animate-pulse" />
                    Para tu local
                  </span>
                </div>

                <div>
                  <div className="flex items-center gap-3 mb-1">
                    <FinanchxLogo size="sm" showText={false} />
                    <h3 className="text-2xl sm:text-3xl font-extrabold text-[#FFFFFF] tracking-tight">Página Web Comercial</h3>
                  </div>
                  <p className="text-sm font-mono text-[#C5C5C5]">Para barberías, servicios y comercios</p>
                </div>

                <p className="text-sm text-[#C5C5C5] leading-relaxed">
                  Una página rápida para mostrar tus horarios, ubicación en Google Maps, precios y un botón directo a tu WhatsApp.
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {reconcileFeatures.map(feat => (
                    <div key={feat} className="flex items-start gap-2 text-xs text-[#C5C5C5]">
                      <CheckCircle className="w-3.5 h-3.5 text-[#22D3A5] shrink-0 mt-0.5" />
                      <span>{feat}</span>
                    </div>
                  ))}
                </div>

                <a
                  href="#acceso-anticipado"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white hover:bg-[#D1D1D1] text-[#050505] text-xs font-bold transition-all active:scale-[0.97]"
                >
                  <span>Pedir demo sin compromiso</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </a>
              </div>

              {/* Right: pipeline */}
              <div className="lg:col-span-6 bg-[#050505] p-5 rounded-2xl border border-[#292929]">
                <div className="flex items-center justify-between text-xs font-mono text-[#C5C5C5] mb-4">
                  <span>ASÍ LO HACEMOS</span>
                  <span className="bg-[#171717] border border-[#292929] px-2 py-0.5 rounded text-[10px] text-[#E5E5E5]">SIN VUELTAS</span>
                </div>
                <div className="space-y-2.5">
                  {pipelineSteps.map((step, idx) => (
                    <button
                      key={step.num}
                      onClick={() => setActiveStep(idx)}
                      className={`w-full text-left p-3.5 rounded-xl border transition-all font-mono text-xs ${
                        activeStep === idx
                          ? "bg-[#111111] border-[#E5E5E5]/40 shadow-[0_0_15px_rgba(255,255,255,0.1)]"
                          : "bg-[#0D0D0D] border-[#292929] hover:border-[#383838]"
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <span className="text-[#FFFFFF] font-semibold">{step.num}. {step.title}</span>
                        <span className={`text-[10px] uppercase px-2 py-0.5 rounded bg-[#171717] ${step.statusColor}`}>{step.status}</span>
                      </div>
                      <p className="text-[11px] text-[#C5C5C5] mt-1 font-sans">{step.desc}</p>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>

          {/* ── MODULES 02 & 03 ── */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {[
              {
                num: "02", name: "Tienda Online Lista para Vender", sub: "Tiendanube o sitio propio",
                icon: TrendingUp, color: "text-[#22D3A5]", borderColor: "border-[#22D3A5]/10",
                desc: "Análisis predictivo de gastos, identificación de ineficiencias recurrentes, proyecciones de tesorería y recomendaciones de ajuste presupuestario.",
                preview: (
                  <div className="p-4 rounded-xl bg-[#050505] border border-[#292929] space-y-3 font-mono text-xs">
                    <div className="flex justify-between text-[#C5C5C5]">
                      <span>Tu catálogo, siempre abierto</span>
                      <span className="text-[#22D3A5] font-semibold">Todos los días</span>
                    </div>
                    <div className="w-full bg-[#292929] h-1.5 rounded-full overflow-hidden">
                      <motion.div
                        className="bg-gradient-to-r from-[#E5E5E5] to-[#22D3A5] h-full rounded-full"
                        initial={{ width: 0 }}
                        animate={inView ? { width: "72%" } : {}}
                        transition={{ duration: 1.2, delay: 0.8, ease: [0.23, 1, 0.32, 1] }}
                      />
                    </div>
                    <div className="flex justify-between text-[10px] text-[#858585]">
                      <span>Medios de pago</span>
                      <span>Envíos configurados</span>
                    </div>
                  </div>
                ),
                footer: "Cobrá con tarjeta o transferencia y recibí pedidos."
              },
              {
                num: "03", name: "Mantenimiento y Actualizaciones", sub: "Tu web siempre al día",
                icon: ShieldCheck, color: "text-[#F59E0B]", borderColor: "border-[#F59E0B]/10",
                desc: "Nos avisás cuando cambien tus precios o tengas productos nuevos y nosotros hacemos los cambios por vos.",
                preview: (
                  <div className="p-4 rounded-xl bg-[#050505] border border-[#292929] space-y-2 font-mono text-xs">
                    <div className="flex items-center gap-2 text-[#FFFFFF] font-semibold text-[11px]">
                      <ShieldCheck className="w-3.5 h-3.5 text-[#F59E0B]" />
                      Acompañamiento directo
                    </div>
                    {["Actualización de precios", "Carga de productos", "Ayuda por WhatsApp"].map(item => (
                      <div key={item} className="flex items-center gap-2 text-[10px] text-[#C5C5C5]">
                        <div className="w-1.5 h-1.5 rounded-full bg-[#F59E0B]/60" />
                        {item}
                      </div>
                    ))}
                  </div>
                ),
                footer: "Abono mensual opcional, sin tecnicismos."
              }
            ].map((mod, i) => {
                          return (
                            <motion.div
                  key={mod.num}
                  initial={{ opacity: 0, y: 24 }}
                  animate={inView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.6, ease: [0.23, 1, 0.32, 1], delay: 0.3 + i * 0.1 }}
                  className={`p-6 sm:p-8 rounded-2xl bg-[#0D0D0D] border ${mod.borderColor} flex flex-col gap-5`}
                >
                  <div className="flex items-start justify-between">
                    <div>
                      <span className="px-2.5 py-1 rounded bg-[#171717] text-[#C5C5C5] text-xs font-mono border border-[#292929] font-bold">SOLUCIÓN {mod.num}</span>
                    </div>
                    <span className="text-xs font-mono text-[#858585] flex items-center gap-1.5">
                      <Clock className="w-3 h-3" /> Disponible
                    </span>
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-[#FFFFFF] mb-0.5">{mod.name}</h3>
                    <p className={`text-xs font-mono ${mod.color}`}>{mod.sub}</p>
                  </div>
                  <p className="text-xs text-[#C5C5C5] leading-relaxed">{mod.desc}</p>
                  {mod.preview}
                  <p className="text-[10px] text-[#858585] font-mono border-t border-[#292929] pt-3">{mod.footer}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}


