"use client";

import React, { useRef } from "react";
import { motion, useInView } from "motion/react";
import {
  Network, FileSpreadsheet, SearchX, History, RotateCcw,
  AlertCircle, ShieldAlert
} from "lucide-react";
import { RobotFloat } from "./RobotFloat";

const problems = [
  {
    id: "01", icon: Network,
    title: "Depender solo de quien pasa por la puerta",
    description: "Sin presencia en Google ni web propia, perdés clientes que buscan un negocio como el tuyo en tu zona.",
    consequence: "Tu local no aparece cuando te están buscando.",
  },
  {
    id: "02", icon: FileSpreadsheet,
    title: "Perder ventas por responder tarde en redes",
    description: "Pasar precios y fotos uno por uno por mensaje te frena las ventas y te saca tiempo para atender.",
    consequence: "Tus clientes esperan una respuesta para comprar.",
  },
  {
    id: "03", icon: SearchX,
    title: "Páginas lentas o difíciles de usar en el celular",
    description: "La mayoría de tus clientes entra desde el teléfono. Si tu web no carga rápido o se entiende poco, se va.",
    consequence: "Una mala primera impresión te cuesta consultas.",
  },
  {
    id: "04", icon: History,
    title: "Agencias caras que hablan en difícil",
    description: "Presupuestos impagables y palabras raras no resuelven lo que tu local necesita hoy.",
    consequence: "Necesitás soluciones claras y precios sin vueltas.",
  },
  {
    id: "05", icon: RotateCcw,
    title: "Falta de tiempo para actualizar precios y productos",
    description: "Necesitás alguien que mantenga tu web al día mientras vos atendés tu negocio.",
    consequence: "Tu página también necesita estar actualizada.",
  },
];

function ProblemCard({ p, index, inView }: { p: typeof problems[0]; index: number; inView: boolean }) {
  const Icon = p.icon;
  return (
    <motion.div
      initial={{ opacity: 0, y: 30, filter: "blur(8px)" }}
      animate={inView ? { opacity: 1, y: 0, filter: "blur(0px)" } : {}}
      transition={{ duration: 0.6, ease: [0.23, 1, 0.32, 1], delay: index * 0.08 }}
      className="group relative"
    >
      <div className="h-full p-6 rounded-2xl bg-[#0D0D0D] border border-[#292929] hover:border-[#383838] transition-all duration-300 flex flex-col justify-between hover:shadow-[0_8px_30px_rgba(0,0,0,0.4)] hover:-translate-y-0.5">
        <div className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-gradient-to-b from-[#E5E5E5]/[0.03] to-transparent pointer-events-none" />

        <div className="relative">
          <div className="flex items-start justify-between mb-5">
            <div className="w-10 h-10 rounded-xl bg-[#171717] border border-[#292929] flex items-center justify-center group-hover:border-[#E5E5E5]/30 transition-colors">
              <Icon className="w-5 h-5 text-[#C5C5C5] group-hover:text-[#E5E5E5] transition-colors" />
            </div>
            <span className="text-[10px] font-mono text-[#858585] font-semibold tracking-widest">PROBLEMA {p.id}</span>
          </div>

          <h3 className="text-sm font-semibold text-[#FFFFFF] mb-2.5 leading-snug">{p.title}</h3>
          <p className="text-xs text-[#C5C5C5] leading-relaxed">{p.description}</p>
        </div>

        <div className="mt-5 pt-4 border-t border-[#292929] flex items-start gap-2">
          <AlertCircle className="w-3.5 h-3.5 text-[#F59E0B]/70 shrink-0 mt-0.5" />
          <span className="text-[11px] text-[#C5C5C5] font-mono">{p.consequence}</span>
        </div>
      </div>
    </motion.div>
  );
}

function AIExplanationCard() {
  return (
    <div className="bg-gradient-to-br from-[#0D0D0D] to-[#111111] rounded-2xl p-6 border border-[#292929] shadow-[0_0_30px_rgba(255,255,255,0.08)]">
      <div className="text-[10px] font-mono text-[#E5E5E5] font-semibold uppercase tracking-wider mb-3">
        Un equipo que te acompaña
      </div>
      <h3 className="text-xl font-bold text-[#FFFFFF] mb-3 leading-snug">
        Una web pensada para hacer crecer tu negocio.
      </h3>
      <p className="text-sm text-[#C5C5C5] leading-relaxed mb-4">
        Armamos una muestra con el nombre y las fotos de tu negocio. Si te gusta, dejamos tu página o tienda online lista y nos ocupamos de mantenerla al día.
      </p>
      <div className="space-y-2 text-xs text-[#858585] font-mono">
        <div className="flex items-center gap-2">
          <span className="w-1.5 h-1.5 rounded-full bg-white/40" />
          <span>Una muestra gratis en 24 hs</span>
        </div>
        <div className="flex items-center gap-2">
          <span className="w-1.5 h-1.5 rounded-full bg-white/40" />
          <span>Trato directo por WhatsApp</span>
        </div>
        <div className="flex items-center gap-2">
          <span className="w-1.5 h-1.5 rounded-full bg-white/40" />
          <span>Ayuda para actualizar tu sitio</span>
        </div>
      </div>
    </div>
  );
}

export function ProblemSection() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.1 });

  return (
    <section id="problema" ref={ref} className="scroll-mt-24 py-28 bg-[#050505] relative border-t border-[#292929]/60">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#292929] to-transparent" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, ease: [0.23, 1, 0.32, 1] }}
          className="max-w-3xl mb-16"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#0D0D0D] border border-[#292929] text-xs font-mono text-[#C5C5C5] mb-5">
            <ShieldAlert className="w-3.5 h-3.5 text-[#F59E0B]" />
            <span>LO QUE LE PASA A MUCHOS COMERCIOS</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#FFFFFF] tracking-tight leading-tight">
            Tener presencia online no debería ser complicado.
          </h2>
          <p className="mt-4 text-base sm:text-lg text-[#C5C5C5] leading-relaxed">
            A muchos negocios les cuesta mostrarse en internet, responder consultas y mantener sus precios al día. Te ayudamos con una solución simple y hecha para tu local.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {problems.map((p, i) => (
            <ProblemCard key={p.id} p={p} index={i} inView={inView} />
          ))}
        </div>

        {/* Solution + Robot - horizontal layout */}
        <div className="mt-12 grid grid-cols-1 lg:grid-cols-[1fr_0.8fr] gap-8 items-end">
          {/* Left side: AI Explanation */}
          <motion.div
            initial={{ opacity: 0, y: 30, filter: "blur(8px)" }}
            animate={inView ? { opacity: 1, y: 0, filter: "blur(0px)" } : {}}
            transition={{ duration: 0.6, ease: [0.23, 1, 0.32, 1], delay: 5 * 0.08 }}
          >
            <AIExplanationCard />
          </motion.div>

          {/* Right side: Robot */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9, filter: "blur(8px)" }}
            animate={inView ? { opacity: 1, scale: 1, filter: "blur(0px)" } : {}}
            transition={{ duration: 0.7, ease: [0.34, 1.56, 0.64, 1], delay: 5 * 0.08 + 0.1 }}
            className="flex justify-center"
          >
            <RobotFloat />
          </motion.div>
        </div>
      </div>
    </section>
  );
}

