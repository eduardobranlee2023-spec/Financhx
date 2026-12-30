"use client";

import { useState } from "react";
import { ArrowRight, CheckCircle2, LoaderCircle } from "lucide-react";
import {
  submitDemoRequest,
  type DemoRequestSubmission,
} from "@/services/demoRequest";

const interestOptions = [
  "Página Web",
  "Tienda Online",
  "No estoy seguro, quiero asesoramiento",
];

export function QuickDemoForm({
  lang,
  whatsappUrl,
}: {
  lang: string;
  whatsappUrl: string;
}) {
  const isEnglish = lang === "en";
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setErrorMessage("");
    setLoading(true);

    const formData = new FormData(event.currentTarget);
    const request: DemoRequestSubmission = {
      nombre: String(formData.get("nombre") ?? "").trim(),
      empresa: String(formData.get("empresa") ?? "").trim(),
      whatsapp: String(formData.get("whatsapp") ?? "").trim(),
      interes: String(formData.get("interes") ?? interestOptions[0]),
    };

    try {
      const result = await submitDemoRequest(request);
      if (result.success) {
        setSubmitted(true);
      } else {
        setErrorMessage(
          isEnglish
            ? "We couldn't send your request. Please try WhatsApp instead."
            : result.message ||
                "No pudimos enviar tu pedido. Probá por WhatsApp y te respondemos pronto.",
        );
      }
    } catch {
      setErrorMessage(
        isEnglish
          ? "We couldn't send your request. Please try WhatsApp instead."
          : "No pudimos enviar tu pedido. Probá por WhatsApp y te respondemos pronto.",
      );
    } finally {
      setLoading(false);
    }
  }

  if (submitted) {
    return (
      <div
        aria-live="polite"
        className="flex min-h-[420px] flex-col items-center justify-center text-center"
      >
        <span className="flex h-14 w-14 items-center justify-center rounded-full bg-[#2864f0]/15 text-[#92adff]">
          <CheckCircle2 aria-hidden="true" className="h-7 w-7" />
        </span>
        <h3 className="mt-5 text-2xl font-semibold">
          {isEnglish ? "Thanks, we got it!" : "¡Listo, recibimos tu pedido!"}
        </h3>
        <p className="mt-3 max-w-sm text-sm leading-6 text-white/60">
          {isEnglish
            ? "We’ll get in touch soon to learn a little more about your business."
            : "En breve nos ponemos en contacto para conocer un poco más de tu negocio."}
        </p>
        <a
          className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-[#a6bcff] hover:text-white"
          href={whatsappUrl}
          rel="noopener noreferrer"
          target="_blank"
        >
          {isEnglish ? "Message us on WhatsApp" : "Si querés, escribinos por WhatsApp"}
          <ArrowRight aria-hidden="true" className="h-4 w-4" />
        </a>
      </div>
    );
  }

  return (
    <form className="space-y-4" onSubmit={handleSubmit}>
      {errorMessage ? (
        <div
          aria-live="polite"
          className="rounded-xl border border-rose-300/20 bg-rose-400/10 px-4 py-3 text-sm text-rose-100"
          role="alert"
        >
          {errorMessage}{" "}
          <a
            className="font-semibold underline underline-offset-4"
            href={whatsappUrl}
            rel="noopener noreferrer"
            target="_blank"
          >
            {isEnglish ? "Open WhatsApp" : "Abrir WhatsApp"}
          </a>
        </div>
      ) : null}
      <div>
        <label
          className="mb-2 block text-xs font-medium text-white/75"
          htmlFor="demo-name"
        >
          {isEnglish ? "Name" : "Nombre"}
        </label>
        <input
          autoComplete="name"
          className="h-12 w-full rounded-xl border border-white/10 bg-[#0b0e14] px-4 text-sm text-white outline-none transition placeholder:text-white/30 focus:border-[#6f91f2]/70 focus:ring-2 focus:ring-[#2864f0]/15"
          id="demo-name"
          name="nombre"
          placeholder={isEnglish ? "Your name" : "Tu nombre"}
          required
        />
      </div>
      <div>
        <label
          className="mb-2 block text-xs font-medium text-white/75"
          htmlFor="demo-business"
        >
          {isEnglish ? "Business name / industry" : "Nombre de tu negocio / Rubro"}
        </label>
        <input
          autoComplete="organization"
          className="h-12 w-full rounded-xl border border-white/10 bg-[#0b0e14] px-4 text-sm text-white outline-none transition placeholder:text-white/30 focus:border-[#6f91f2]/70 focus:ring-2 focus:ring-[#2864f0]/15"
          id="demo-business"
          name="empresa"
          placeholder={
            isEnglish ? "e.g. Palermo Barbershop" : "Ej. Barbería Palermo"
          }
          required
        />
      </div>
      <div>
        <label
          className="mb-2 block text-xs font-medium text-white/75"
          htmlFor="demo-whatsapp"
        >
          WhatsApp
        </label>
        <input
          autoComplete="tel"
          className="h-12 w-full rounded-xl border border-white/10 bg-[#0b0e14] px-4 text-sm text-white outline-none transition placeholder:text-white/30 focus:border-[#6f91f2]/70 focus:ring-2 focus:ring-[#2864f0]/15"
          id="demo-whatsapp"
          inputMode="tel"
          name="whatsapp"
          placeholder="+54 9 11 1234 5678"
          required
          type="tel"
        />
      </div>
      <div>
        <label
          className="mb-2 block text-xs font-medium text-white/75"
          htmlFor="demo-interest"
        >
          {isEnglish ? "What are you looking for?" : "¿Qué te interesa más?"}
        </label>
        <select
          className="h-12 w-full rounded-xl border border-white/10 bg-[#0b0e14] px-4 text-sm text-white outline-none transition focus:border-[#6f91f2]/70 focus:ring-2 focus:ring-[#2864f0]/15"
          id="demo-interest"
          name="interes"
        >
          {interestOptions.map((option, index) => (
            <option key={option} value={option}>
              {isEnglish
                ? [
                    "Website",
                    "Online store",
                    "Not sure yet, I’d like advice",
                  ][index]
                : option}
            </option>
          ))}
        </select>
      </div>
      <button
        className="flex h-13 w-full items-center justify-center gap-2 rounded-xl bg-[#2864f0] px-5 text-sm font-semibold shadow-[0_8px_24px_rgba(40,100,240,0.22)] transition hover:bg-[#3b73fa] disabled:cursor-not-allowed disabled:opacity-65"
        disabled={loading}
        type="submit"
      >
        {loading ? (
          <>
            <LoaderCircle aria-hidden="true" className="h-4 w-4 animate-spin" />
            {isEnglish ? "Sending..." : "Enviando..."}
          </>
        ) : (
          <>
            {isEnglish ? "Request my free demo" : "Solicitar mi demo gratis"}
            <ArrowRight aria-hidden="true" className="h-4 w-4" />
          </>
        )}
      </button>
      <p className="text-center text-[11px] leading-5 text-white/40">
        {isEnglish
          ? "No obligation. Your details are only used to contact you about your demo."
          : "Sin compromiso. Usamos tus datos solo para contactarte por tu demo."}
      </p>
    </form>
  );
}
