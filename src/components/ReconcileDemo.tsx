"use client";

import React, { useState } from "react";
import {
  FileText,
  Landmark,
  CheckCircle2,
  AlertTriangle,
  Clock,
  Layers,
  Sparkles,
} from "lucide-react";
import { FileUpload21st } from "./FileUpload21st";
import { ProgressBar } from "@/components/vendor/interior/progress-bar";
import { TransactionTableDemo } from "@/components/TransactionTableDemo";
import { PressDepth } from "@/components/vendor/interior/press-depth";
import { ValueFlash } from "@/components/vendor/interior/value-flash";

interface TransactionCase {
  id: string;
  title: string;
  category: "match" | "diff" | "pending";
  banco: {
    nombre: string;
    cuenta: string;
    fecha: string;
    concepto: string;
    monto: string;
    referencia: string;
    cuitOrigen: string;
  };
  factura: {
    tipo: string;
    numero: string;
    fechaEmision: string;
    razonSocial: string;
    cuitEmisor: string;
    montoTotal: string;
    condicion: string;
  };
  diagnostico: {
    estadoBadge: string;
    coincidenciaPorcentaje: number;
    motivo: string;
    explicacionTecnica: string;
    accionSugerida: string;
  };
}

export function ReconcileDemo() {
  const cases: TransactionCase[] = [
    {
      id: "caso-1",
      title: "1. Nos contás qué vendés",
      category: "match",
      banco: {
        nombre: "Tu negocio",
        cuenta: "Nombre del local y rubro",
        fecha: "Tu Instagram o WhatsApp",
        concepto: "Fotos del local o de tus productos",
        monto: "Datos básicos",
        referencia: "Por WhatsApp",
        cuitOrigen: "No necesitás saber de tecnología",
      },
      factura: {
        tipo: "Qué te interesa",
        numero: "Página web o tienda online",
        fechaEmision: "Al empezar",
        razonSocial: "Tu nombre y el de tu local",
        cuitEmisor: "No hace falta correo",
        montoTotal: "Sin costo",
        condicion: "Sin compromiso",
      },
      diagnostico: {
        estadoBadge: "Conocemos tu negocio",
        coincidenciaPorcentaje: 100,
        motivo: "Nos contás qué ofrecés y qué querés mostrar en internet.",
        explicacionTecnica: "Con el nombre de tu local, el rubro y algunas fotos ya podemos empezar.",
        accionSugerida: "Te respondemos por WhatsApp para conocerte mejor.",
      },
    },
    {
      id: "caso-2",
      title: "2. Te armamos una demo gratis",
      category: "diff",
      banco: {
        nombre: "Tu muestra",
        cuenta: "Con el nombre de tu negocio",
        fecha: "En 24 a 48 horas",
        concepto: "Una página fácil de recorrer desde el celular",
        monto: "Gratis",
        referencia: "Enlace privado",
        cuitOrigen: "La ves antes de decidir",
      },
      factura: {
        tipo: "Tu página o tienda",
        numero: "Diseñada para tu rubro",
        fechaEmision: "Lista para revisar",
        razonSocial: "Con tus fotos y productos",
        cuitEmisor: "Se adapta al teléfono",
        montoTotal: "A tu medida",
        condicion: "La revisamos con vos",
      },
      diagnostico: {
        estadoBadge: "Muestra lista para que la veas",
        coincidenciaPorcentaje: 100,
        motivo: "Preparamos una propuesta con tu marca para que veas cómo quedaría.",
        explicacionTecnica: "Te mandamos un enlace privado. Si querés, hacemos cambios antes de publicarla.",
        accionSugerida: "La muestra es gratis y no te compromete a contratar.",
      },
    },
    {
      id: "caso-3",
      title: "3. Si te gusta, la publicamos",
      category: "pending",
      banco: {
        nombre: "Tu sitio online",
        cuenta: "Página web o tienda online",
        fecha: "En pocos días",
        concepto: "Tus productos, horarios y formas de contacto",
        monto: "Publicado",
        referencia: "Tu propio enlace",
        cuitOrigen: "Listo para compartir",
      },
      factura: {
        tipo: "Con tus datos",
        numero: "Información clara",
        fechaEmision: "Conectada a Google Maps",
        razonSocial: "Tu local, tus productos",
        cuitEmisor: "WhatsApp directo",
        montoTotal: "Lista para recibir consultas",
        condicion: "Con ayuda cuando la necesites",
      },
      diagnostico: {
        estadoBadge: "Tu negocio ya puede mostrarse",
        coincidenciaPorcentaje: 100,
        motivo: "Publicamos tu página o tienda cuando nos confirmás que está como querés.",
        explicacionTecnica: "Si cambian los precios o llegan productos nuevos, nos escribís y te ayudamos a actualizarla.",
        accionSugerida: "Empezás a compartir tu sitio y recibir consultas.",
      },
    },
  ];

  const [selectedCaseId, setSelectedCaseId] = useState<string>("caso-1");
  const currentCase = cases.find((c) => c.id === selectedCaseId) || cases[0];

  return (
    <section id="reconcile" className="scroll-mt-24 py-24 bg-[#0A0A0A] relative border-t border-[#303030]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-3xl mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#101010] border border-[#303030] text-xs font-mono text-[#E5E5E5] mb-4">
            <Layers className="w-3.5 h-3.5 text-[#E5E5E5]" />
            <span>CÓMO FUNCIONA · 3 PASOS</span>
          </div>

          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#FFFFFF] tracking-tight">
            Así de fácil tenés tu web funcionando.
          </h2>

          <p className="mt-4 text-base sm:text-lg text-[#D0D0D0] leading-relaxed">
            Nos contás qué vendés, armamos una muestra gratis en 24 a 48 horas y, si te gusta, publicamos tu página o tienda online.
          </p>
        </div>

        {/* Step 1: Ingesta de Datos con Componente 21st.dev File Upload */}
        <div className="mb-14 p-6 sm:p-8 rounded-2xl bg-[#101010] border border-[#303030]">
          <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
            <div>
              <span className="text-xs font-mono text-[#E5E5E5] uppercase font-semibold">
                PASO 01 · NOS CONTÁS QUÉ VENDÉS
              </span>
              <h3 className="text-lg font-bold text-[#FFFFFF] mt-0.5">
                El nombre de tu local y algunas fotos
              </h3>
            </div>
            <span className="text-xs font-mono text-[#D0D0D0] bg-[#0A0A0A] px-3 py-1 rounded-full border border-[#303030]">
              Empezamos por WhatsApp
            </span>
          </div>

          <FileUpload21st />
        </div>

        {/* Step 2: Casos de Diagnóstico y Comparativa */}
        <div className="mb-4">
          <span className="text-xs font-mono text-[#E5E5E5] uppercase font-semibold">
            PASO 02 · TE ARMAMOS UNA DEMO GRATIS
          </span>
          <h3 className="text-lg font-bold text-[#FFFFFF] mt-0.5">
            Mirá cómo puede quedar tu negocio
          </h3>
        </div>

        {/* Case Selector Tabs */}
        <div className="flex flex-wrap gap-2.5 mb-8">
          {cases.map((c) => {
            const isSelected = c.id === selectedCaseId;
            return (
              <PressDepth
                key={c.id}
                type="button"
                onClick={() => setSelectedCaseId(c.id)}
                aria-pressed={isSelected}
                className={`h-auto min-h-9 rounded-xl px-4 py-2.5 text-xs font-mono ${
                  isSelected
                    ? "!border-white !bg-[#303030] !text-white"
                    : "!border-[#303030] !bg-[#101010] !text-[#D0D0D0] hover:!bg-[#1B1B1B] hover:!text-white"
                }`}
              >
                {c.category === "match" && (
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#10B981]" />
                )}
                {c.category === "diff" && (
                  <AlertTriangle className="w-3.5 h-3.5 text-[#F59E0B]" />
                )}
                {c.category === "pending" && (
                  <Clock className="w-3.5 h-3.5 text-[#E5E5E5]" />
                )}
                <span className="font-medium">{c.title}</span>
              </PressDepth>
            );
          })}
        </div>

        {/* Interactive Comparison Workbench */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* Card A: Tu negocio */}
          <div className="lg:col-span-4 rounded-2xl bg-[#101010] border border-[#303030] p-5 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between pb-3 mb-4 border-b border-[#303030]/70">
                <div className="flex items-center gap-2 text-xs font-mono text-[#FFFFFF] font-semibold">
                  <Landmark className="w-4 h-4 text-[#E5E5E5]" />
                  <span>LO QUE NOS CONTÁS</span>
                </div>
                <span className="text-[10px] text-[#D0D0D0] font-mono">Paso 1 de 3</span>
              </div>

              <div className="space-y-3 font-mono text-xs">
                <div>
                  <span className="text-[10px] text-[#8F8F8F] uppercase block">Tu negocio</span>
                  <span className="text-[#FFFFFF] font-medium">{currentCase.banco.nombre}</span>
                  <span className="text-[#D0D0D0] block text-[11px]">{currentCase.banco.cuenta}</span>
                </div>

                <div>
                  <span className="text-[10px] text-[#8F8F8F] uppercase block">Qué nos compartís</span>
                  <span className="text-[#E2E2E2] text-[11px] break-words">
                    {currentCase.banco.concepto}
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-2 pt-1">
                  <div>
                    <span className="text-[10px] text-[#8F8F8F] uppercase block">Contacto</span>
                    <span className="text-[#D0D0D0] text-[11px]">{currentCase.banco.fecha}</span>
                  </div>
                  <div>
                    <span className="text-[10px] text-[#8F8F8F] uppercase block">Cómo nos escribís</span>
                    <span className="text-[#D0D0D0] text-[11px]">{currentCase.banco.referencia}</span>
                  </div>
                </div>

                <div>
                  <span className="text-[10px] text-[#8F8F8F] uppercase block">Para empezar</span>
                  <span className="text-[#E5E5E5] text-[11px] font-semibold">{currentCase.banco.cuitOrigen}</span>
                </div>
              </div>
            </div>

            <div className="mt-6 pt-4 border-t border-[#303030] flex items-baseline justify-between font-mono">
              <span className="text-xs text-[#D0D0D0]">Necesitamos:</span>
              <span className="text-lg font-bold text-[#FFFFFF]">{currentCase.banco.monto}</span>
            </div>
          </div>

          {/* Center Column: Tu muestra */}
          <div className="lg:col-span-4 rounded-2xl bg-[#141414] border-2 border-[#E5E5E5]/40 p-5 flex flex-col justify-between shadow-[0_0_30px_rgba(255,255,255,0.15)] relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-[#E5E5E5]/10 blur-xl pointer-events-none rounded-full" />

            <div>
              <div className="flex items-center justify-between pb-3 mb-4 border-b border-[#303030]">
                <div className="flex items-center gap-1.5 text-xs font-mono text-[#FFFFFF] font-bold">
                  <Sparkles className="w-4 h-4 text-[#E5E5E5]" />
                  <span>LA MUESTRA</span>
                </div>
                <ValueFlash
                  value={currentCase.diagnostico.coincidenciaPorcentaje}
                  label="Propuesta preparada"
                  format={(value) => `${value}%`}
                  className="font-mono font-bold text-[#FFFFFF]"
                />
              </div>
              <ProgressBar
                value={currentCase.diagnostico.coincidenciaPorcentaje}
                label="Avance de la muestra"
                pendingLabel="En preparación"
                completeLabel="Lista para revisar"
                className="mb-4"
              />

              {/* Status Badge */}
              <div className="mb-4">
                <span
                  className={`inline-block px-3 py-1 rounded-md text-xs font-mono font-semibold ${
                    currentCase.category === "match"
                      ? "bg-[#10B981]/15 text-[#10B981] border border-[#10B981]/30"
                      : currentCase.category === "diff"
                      ? "bg-[#F59E0B]/15 text-[#F59E0B] border border-[#F59E0B]/30"
                      : "bg-[#E5E5E5]/15 text-[#E5E5E5] border border-[#E5E5E5]/30"
                  }`}
                >
                  {currentCase.diagnostico.estadoBadge}
                </span>
              </div>

              <div className="space-y-3 text-xs leading-relaxed">
                <div>
                  <span className="text-[10px] text-[#D0D0D0] uppercase font-mono block mb-1">
                    Una propuesta para tu negocio
                  </span>
                  <p className="text-[#FFFFFF] font-medium">
                    {currentCase.diagnostico.motivo}
                  </p>
                </div>

                <div className="p-3 rounded-lg bg-[#0A0A0A] border border-[#303030]/70 text-[#D0D0D0] font-mono text-[11px] leading-normal">
                  {currentCase.diagnostico.explicacionTecnica}
                </div>
              </div>
            </div>

            <div className="mt-6 pt-4 border-t border-[#303030] space-y-2">
              <span className="text-[10px] text-[#8F8F8F] font-mono uppercase block">El próximo paso</span>
              <div className="text-xs text-[#FFFFFF] font-medium flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 shrink-0 text-[#E5E5E5]" />
                <span>{currentCase.diagnostico.accionSugerida}</span>
              </div>
            </div>
          </div>

          {/* Card B: Tu página */}
          <div className="lg:col-span-4 rounded-2xl bg-[#101010] border border-[#303030] p-5 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between pb-3 mb-4 border-b border-[#303030]/70">
                <div className="flex items-center gap-2 text-xs font-mono text-[#FFFFFF] font-semibold">
                  <FileText className="w-4 h-4 text-[#E5E5E5]" />
                  <span>ASÍ QUEDA TU PÁGINA</span>
                </div>
                <span className="text-[10px] text-[#D0D0D0] font-mono">Para celular y computadora</span>
              </div>

              <div className="space-y-3 font-mono text-xs">
                <div>
                  <span className="text-[10px] text-[#8F8F8F] uppercase block">Nombre del local</span>
                  <span className="text-[#FFFFFF] font-medium">{currentCase.factura.razonSocial}</span>
                  <span className="text-[#D0D0D0] block text-[11px]">{currentCase.factura.tipo}</span>
                </div>

                <div className="grid grid-cols-2 gap-2">
                  <div>
                    <span className="text-[10px] text-[#8F8F8F] uppercase block">Tipo de sitio</span>
                    <span className="text-[#E2E2E2] text-[11px]">{currentCase.factura.numero}</span>
                  </div>
                  <div>
                    <span className="text-[10px] text-[#8F8F8F] uppercase block">Tiempo de entrega</span>
                    <span className="text-[#D0D0D0] text-[11px]">{currentCase.factura.fechaEmision}</span>
                  </div>
                </div>

                <div>
                  <span className="text-[10px] text-[#8F8F8F] uppercase block">Se ve bien en</span>
                  <span className="text-[#E5E5E5] text-[11px] font-semibold">{currentCase.factura.cuitEmisor}</span>
                </div>

                <div>
                  <span className="text-[10px] text-[#8F8F8F] uppercase block">Si te gusta</span>
                  <span className="text-[#D0D0D0] text-[11px]">{currentCase.factura.condicion}</span>
                </div>
              </div>
            </div>

            <div className="mt-6 pt-4 border-t border-[#303030] flex items-baseline justify-between font-mono">
              <span className="text-xs text-[#D0D0D0]">Queda online:</span>
              <span className="text-lg font-bold text-[#FFFFFF]">{currentCase.factura.montoTotal}</span>
            </div>
          </div>
        </div>

        {/* Pasos para publicar */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-4 gap-4 text-xs font-mono">
          <div className="p-4 rounded-xl bg-[#101010] border border-[#303030]/60">
            <span className="text-[#E5E5E5] font-bold block mb-1">01. Hablamos por WhatsApp</span>
            <p className="text-[#D0D0D0] text-[11px]">Nos pasás el nombre del local, tu rubro y algunas fotos.</p>
          </div>
          <div className="p-4 rounded-xl bg-[#101010] border border-[#303030]/60">
            <span className="text-[#E5E5E5] font-bold block mb-1">02. Recibís tu muestra</span>
            <p className="text-[#D0D0D0] text-[11px]">En 24 a 48 horas te mandamos un enlace privado.</p>
          </div>
          <div className="p-4 rounded-xl bg-[#101010] border border-[#303030]/60">
            <span className="text-[#E5E5E5] font-bold block mb-1">03. La publicamos</span>
            <p className="text-[#D0D0D0] text-[11px]">Si te gusta, la dejamos lista para recibir consultas y pedidos.</p>
          </div>
          <div className="p-4 rounded-xl bg-[#101010] border border-[#303030]/60">
            <span className="text-[#E5E5E5] font-bold block mb-1">04. Seguimos en contacto</span>
            <p className="text-[#D0D0D0] text-[11px]">Te ayudamos a actualizar precios y productos cuando lo necesites.</p>
          </div>
        </div>

        <TransactionTableDemo />
      </div>
    </section>
  );
}
