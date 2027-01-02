"use client";

import { useEffect, useState } from "react";
import { ArrowRight, MessageCircle } from "lucide-react";

export function QuickContactBar() {
  const [isContactVisible, setIsContactVisible] = useState(false);

  useEffect(() => {
    const contactSection = document.getElementById("acceso-anticipado");
    if (!contactSection) return;

    const observer = new IntersectionObserver(
      ([entry]) => setIsContactVisible(entry.isIntersecting),
      { threshold: 0.15 }
    );

    observer.observe(contactSection);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      className={`fixed inset-x-0 bottom-0 z-40 border-t border-[#292929] bg-[#050505]/95 px-3 pt-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] shadow-[0_-8px_30px_rgba(0,0,0,0.35)] backdrop-blur-md transition-[opacity,transform,visibility] duration-200 md:hidden ${
        isContactVisible
          ? "invisible translate-y-full opacity-0"
          : "visible translate-y-0 opacity-100"
      }`}
    >
      <div className="mx-auto flex max-w-lg items-center gap-2">
        <a
          href="#acceso-anticipado"
          className="inline-flex min-h-11 flex-1 items-center justify-center gap-2 rounded-lg bg-white px-3 text-xs font-bold text-[#050505] transition-colors hover:bg-[#D1D1D1]"
        >
          Pedir demo gratis
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </a>
        <a
          href="https://wa.me/5491151382047"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Escribir por WhatsApp"
          className="inline-flex min-h-11 w-12 shrink-0 items-center justify-center rounded-lg border border-[#25D366]/50 bg-[#25D366]/10 text-[#25D366] transition-colors hover:bg-[#25D366]/20"
        >
          <MessageCircle className="h-5 w-5" aria-hidden="true" />
        </a>
      </div>
    </div>
  );
}
