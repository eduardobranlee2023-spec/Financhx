"use client";

import React, { useState } from "react";
import { submitEarlyAccess, EarlyAccessSubmission } from "@/services/earlyAccess";
import {
  CheckCircle2,
  Lock,
  ArrowRight,
  AlertCircle,
  Building,
  User,
  Phone,
  MessageCircle,
} from "lucide-react";
import type { Dictionary } from "@/dictionaries/dictionaries";

interface EarlyAccessFormProps {
  dict?: Dictionary["earlyAccess"];
}

const DEFAULT_DICT: Dictionary["earlyAccess"] = {
  badge: "MUESTRA GRATIS · SIN COMPROMISO",
  title: "Pedí una muestra gratis con el nombre de tu negocio",
  sub: "Dejanos tus datos o escribinos directo por WhatsApp y te preparamos una muestra para que veas cómo quedaría tu página.",
  benefits: [
    "Muestra con el nombre y las fotos de tu negocio.",
    "La recibís en 24 a 48 horas.",
    "Si no te convence, no pagás nada.",
  ],
  disclaimer: "Usamos tus datos solo para preparar la muestra y contactarte.",
  form: {
    name: "Tu Nombre",
    company: "Nombre de tu local / Rubro",
    email: "Tu WhatsApp",
    role: "Tu WhatsApp",
    interest: "¿Qué te interesa más?",
    submit: "Solicitar mi demo gratis",
    sending: "Enviando tu solicitud...",
    successTitle: "¡Solicitud recibida!",
    successMsg: "Te escribimos por WhatsApp para coordinar tu muestra gratis.",
    interests: [
      "Página Web",
      "Tienda Online",
      "Asesoramiento",
    ],
  },
};

export function EarlyAccessForm({ dict = DEFAULT_DICT }: EarlyAccessFormProps) {
  const t = dict;
  const [formData, setFormData] = useState<EarlyAccessSubmission>({
    nombre: "",
    empresa: "",
    whatsapp: "",
    interes: t.form.interests[0],
  });

  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    setLoading(true);

    try {
      const res = await submitEarlyAccess(formData);
      if (res.success) {
        setSubmitted(true);
      } else {
        setErrorMsg(res.message);
      }
    } catch {
      setErrorMsg("Ocurrió un error al procesar tu solicitud. Por favor, intentá nuevamente.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="acceso-anticipado" className="py-24 bg-[#050505] relative border-t border-[#303030] overflow-x-clip scroll-mt-24">
      {/* Subtle background glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] bg-[#E5E5E5]/10 blur-[140px] pointer-events-none rounded-full" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="max-w-4xl mx-auto bg-[#101010] border border-[#303030] rounded-3xl p-6 sm:p-12 shadow-2xl relative overflow-hidden">
          {/* Subtle gradient border accent */}
          <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-[#E5E5E5] to-transparent" />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            {/* Left Column: Context & Transparency */}
            <div className="lg:col-span-5 space-y-6">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#1B1B1B] border border-[#303030] text-xs font-mono text-[#E5E5E5]">
                <span className="w-1.5 h-1.5 rounded-full bg-[#10B981]" />
                <span>{t.badge}</span>
              </div>

              <div>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-[#FFFFFF] tracking-tight">
                  {t.title}
                </h2>
                <p className="mt-3 text-xs sm:text-sm text-[#D0D0D0] leading-relaxed">
                  {t.sub}
                </p>
              </div>

              <div className="space-y-3 font-mono text-xs text-[#D0D0D0]">
                {t.benefits.map((benefit, i) => (
                  <div key={i} className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-[#E5E5E5] shrink-0 mt-0.5" />
                    <span>{benefit}</span>
                  </div>
                ))}
              </div>

              {/* Security & Honest Status Note */}
              <div className="pt-2 flex items-center gap-2 text-[11px] text-[#8F8F8F] font-mono">
                <Lock className="w-3.5 h-3.5 text-[#E5E5E5]" />
                <span>{t.disclaimer}</span>
              </div>
            </div>

            {/* Right Column: Form */}
            <div className="lg:col-span-7 bg-[#090909] p-6 sm:p-8 rounded-2xl border border-[#303030]">
              {submitted ? (
                <div className="py-10 text-center space-y-4">
                  <div className="w-14 h-14 rounded-full bg-[#10B981]/15 text-[#10B981] border border-[#10B981]/30 flex items-center justify-center mx-auto">
                    <CheckCircle2 className="w-7 h-7" />
                  </div>
                  <h3 className="text-xl font-bold text-[#FFFFFF]">{t.form.successTitle}</h3>
                  <p className="text-xs sm:text-sm text-[#D0D0D0] max-w-md mx-auto leading-relaxed">
                    {t.form.successMsg}
                  </p>
                  <div className="pt-4">
                    <button
                      onClick={() => {
                        setSubmitted(false);
                        setFormData({ nombre: "", empresa: "", whatsapp: "", interes: t.form.interests[0] });
                      }}
                      className="px-4 py-2 rounded-lg bg-[#1B1B1B] text-xs font-mono text-[#D0D0D0] hover:text-white border border-[#303030]"
                    >
                      Enviar otra consulta
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  {errorMsg && (
                    <div className="p-3 rounded-lg bg-[#EF4444]/15 border border-[#EF4444]/30 text-xs text-[#EF4444] flex items-center gap-2">
                      <AlertCircle className="w-4 h-4 shrink-0" />
                      <span>{errorMsg}</span>
                    </div>
                  )}

                  <div>
                    <label className="block text-xs font-mono text-[#D0D0D0] mb-1">
                      {t.form.name} *
                    </label>
                    <div className="relative">
                      <User className="w-4 h-4 text-[#8F8F8F] absolute left-3 top-3" />
                      <input
                        type="text"
                        required
                        value={formData.nombre}
                        onChange={(e) => setFormData({ ...formData, nombre: e.target.value })}
                        placeholder="Ej. Martín Soler"
                        className="w-full pl-9 pr-3.5 py-2.5 rounded-lg bg-[#101010] border border-[#303030] text-xs text-[#FFFFFF] placeholder-[#8F8F8F] focus:outline-none focus:border-[#E5E5E5]"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs font-mono text-[#D0D0D0] mb-1">
                        {t.form.company} *
                      </label>
                      <div className="relative">
                        <Building className="w-4 h-4 text-[#8F8F8F] absolute left-3 top-3" />
                        <input
                          type="text"
                          required
                          value={formData.empresa}
                          onChange={(e) => setFormData({ ...formData, empresa: e.target.value })}
                          placeholder="Ej. Barbería El Tridente"
                          className="w-full pl-9 pr-3.5 py-2.5 rounded-lg bg-[#101010] border border-[#303030] text-xs text-[#FFFFFF] placeholder-[#8F8F8F] focus:outline-none focus:border-[#E5E5E5]"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-mono text-[#D0D0D0] mb-1">
                        {t.form.role} *
                      </label>
                      <div className="relative">
                        <Phone className="w-4 h-4 text-[#8F8F8F] absolute left-3 top-3" />
                        <input
                          type="tel"
                          required
                          value={formData.whatsapp}
                          onChange={(e) => setFormData({ ...formData, whatsapp: e.target.value })}
                          placeholder="+54 9 11 5138 2047"
                          className="w-full pl-9 pr-3.5 py-2.5 rounded-lg bg-[#101010] border border-[#303030] text-xs text-[#FFFFFF] placeholder-[#8F8F8F] focus:outline-none focus:border-[#E5E5E5]"
                        />
                      </div>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-mono text-[#D0D0D0] mb-1">
                      {t.form.interest}
                    </label>
                    <select
                      value={formData.interes}
                      onChange={(e) => setFormData({ ...formData, interes: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-lg bg-[#101010] border border-[#303030] text-xs text-[#FFFFFF] focus:outline-none focus:border-[#E5E5E5]"
                    >
                      {t.form.interests.map((interest) => (
                        <option key={interest} value={interest}>
                          {interest}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="pt-2">
                    <button
                      type="submit"
                      disabled={loading}
                      className="w-full flex items-center justify-center gap-2 py-3 rounded-lg bg-white text-[#050505] font-semibold text-xs hover:bg-[#D1D1D1] disabled:opacity-50 transition-all"
                    >
                      {loading ? (
                        <span>{t.form.sending}</span>
                      ) : (
                        <>
                          <span>{t.form.submit}</span>
                          <ArrowRight className="w-4 h-4" />
                        </>
                      )}
                    </button>
                  </div>

                  <div className="flex flex-col items-center gap-2 pt-2">
                    <p className="text-xs text-[#A3A3A3] text-center">
                      ¿Preferís escribirnos directo?
                    </p>
                    <a
                      href="https://wa.me/5491151382047"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-lg bg-[#25D366] px-4 py-2.5 text-xs font-semibold text-[#052E16] transition-colors hover:bg-[#20BD5A] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#25D366]"
                    >
                      <MessageCircle className="h-4 w-4" aria-hidden="true" />
                      Hablemos por WhatsApp
                    </a>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}