"use client";

import { useState } from "react";
import {
  AnimatedToastStack,
  useAnimatedToastStack,
} from "@/components/vendor/spectrum-ui/animated-toast-stack";
import {
  DynamicIsland,
  DynamicIslandView,
} from "@/components/vendor/spectrum-ui/dynamic-island";
import { NotificationBell } from "@/components/vendor/spectrum-ui/notification-bell";
import { QuantityStepper } from "@/components/vendor/spectrum-ui/quantity-stepper";
import { TaskCheckbox } from "@/components/vendor/spectrum-ui/task-checkbox";
import {
  LiveActivity,
  type Activity,
} from "@/components/vendor/interior/live-activity";
import { SkeletonSwap } from "@/components/vendor/interior/skeleton-swap";
import { TaskSteps } from "@/components/vendor/interior/task-steps";
import { TextReveal } from "@/components/vendor/interior/text-reveal";
import {
  WizardSteps,
  type WizardStep,
} from "@/components/vendor/interior/wizard-steps";

const taskSteps = [
  { id: "ingest", label: "Nos contás de tu negocio", meta: "Paso 1" },
  { id: "normalize", label: "Preparamos tu muestra", meta: "Paso 2" },
  { id: "review", label: "La revisás con nosotros", meta: "En curso" },
  { id: "approval", label: "Publicamos tu sitio", meta: "Paso 3" },
];

const sampleActivity: Activity = {
  id: "sample-review",
  title: "Armado de tu página",
  detail: "Una muestra con tu marca",
  progress: 0.62,
  phase: "running",
};

const wizardSteps: WizardStep[] = [
  {
    id: "source",
    label: "Tu negocio",
    content: (
      <div>
        <p className="font-medium">01 / Nos contás</p>
        <p className="mt-2 text-stone-500 dark:text-stone-400">
          Nos compartís el nombre de tu local, a qué te dedicás y algunas fotos.
        </p>
      </div>
    ),
  },
  {
    id: "match",
    label: "Tu muestra",
    content: (
      <div>
        <p className="font-medium">02 / La preparamos</p>
        <p className="mt-2 text-stone-500 dark:text-stone-400">
          En 24 horas te mandamos un enlace privado para que veas cómo quedaría.
        </p>
      </div>
    ),
  },
  {
    id: "review",
    label: "Revisión",
    content: (
      <div>
        <p className="font-medium">03 / La publicamos</p>
        <p className="mt-2 text-stone-500 dark:text-stone-400">
          Si te gusta, dejamos tu página o tienda online lista para recibir consultas.
        </p>
      </div>
    ),
  },
];

export function MotionLabSection() {
  const [unread, setUnread] = useState(2);
  const [sampleRows, setSampleRows] = useState(3);
  const [islandOpen, setIslandOpen] = useState(false);
  const [loadingPreview, setLoadingPreview] = useState(false);
  const [wizardIndex, setWizardIndex] = useState(0);
  const [wizardComplete, setWizardComplete] = useState(false);
  const toastStack = useAnimatedToastStack({ limit: 2, defaultDuration: 5000 });

  return (
    <section
      aria-labelledby="motion-lab-title"
      className="border-t border-[#292929] bg-[#080808] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-12 grid gap-6 lg:grid-cols-[1fr_0.55fr] lg:items-end">
          <div className="max-w-3xl">
            <p className="text-xs font-mono uppercase tracking-[0.18em] text-[#C5C5C5]">
              Un camino simple, paso a paso
            </p>
            <h2
              id="motion-lab-title"
              className="mt-3 text-3xl font-semibold tracking-tight text-white sm:text-5xl"
            >
              <TextReveal
                text="Tu negocio, listo para mostrarse."
                className="!text-white"
                maxDuration={1.2}
              />
            </h2>
          </div>
          <p className="max-w-lg text-sm leading-relaxed text-[#A3A3A3] lg:justify-self-end">
            Te acompañamos desde la primera charla hasta que tu web esté online. Sin vueltas ni palabras difíciles.
          </p>
        </div>

        <div className="grid gap-4 lg:grid-cols-12">
          <article className="rounded-3xl border border-[#292929] bg-[#101010] p-5 sm:p-7 lg:col-span-7">
            <div className="mb-6 flex flex-wrap items-start justify-between gap-4">
              <div>
                <p className="text-[11px] font-mono uppercase tracking-[0.16em] text-[#858585]">
                  Tu proyecto
                </p>
                <h3 className="mt-2 text-xl font-medium text-white">
                  De la idea a tu web
                </h3>
              </div>
              <span className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 text-[11px] text-[#C5C5C5]">
                Demo sin compromiso
              </span>
            </div>

            <div className="grid gap-7 md:grid-cols-[0.9fr_1.1fr]">
              <div className="space-y-4">
                <p className="text-xs font-mono uppercase tracking-[0.12em] text-[#858585]">
                  Así avanzamos
                </p>
                <LiveActivity
                  label="Proceso de muestra"
                  activity={sampleActivity}
                  className="justify-start"
                />
                <p className="pt-2 text-xs font-mono uppercase tracking-[0.12em] text-[#858585]">
                  Pasos para publicar
                </p>
                <TaskSteps
                  steps={taskSteps}
                  current={2}
                  label="Pasos para tener tu web online"
                />
              </div>

              <div className="rounded-2xl border border-white/10 bg-[#080808] p-4 sm:p-5">
                <div className="mb-4 flex items-center justify-between gap-3">
                  <div>
                    <p className="text-sm font-medium text-white">
                      Novedades de tu página
                    </p>
                    <p className="mt-1 text-xs text-[#858585]">
                      Todo en un solo lugar
                    </p>
                  </div>
                  <NotificationBell
                    count={unread}
                    size="sm"
                    onClick={() => setUnread((count) => (count > 0 ? 0 : 2))}
                    className="border-white/10 bg-[#111111] text-white hover:bg-[#202020]"
                  />
                </div>

                <div className="space-y-3">
                  <TaskCheckbox
                    label="Productos cargados"
                    description="Tu catálogo, listo para mostrar"
                    defaultChecked
                  />
                  <TaskCheckbox
                    label="WhatsApp conectado"
                    description="Tus clientes pueden escribirte"
                  />
                </div>

                <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-4">
                  <div>
                    <p className="text-xs text-[#C5C5C5]">
                      Productos visibles
                    </p>
                    <p className="mt-1 text-[10px] text-[#737373]">
                      Ajustá la cantidad para ver la muestra
                    </p>
                  </div>
                  <QuantityStepper
                    value={sampleRows}
                    min={1}
                    max={8}
                    size="sm"
                    onValueChange={setSampleRows}
                  />
                </div>
              </div>
            </div>
          </article>

          <article className="flex flex-col items-center justify-center gap-6 rounded-3xl border border-[#292929] bg-white p-6 text-center text-neutral-950 sm:p-8 lg:col-span-5">
            <div className="max-w-sm">
              <p className="text-[11px] font-mono uppercase tracking-[0.16em] text-neutral-500">
                Un detalle útil
              </p>
              <h3 className="mt-2 text-xl font-medium">
                Una página clara desde cualquier celular.
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-neutral-600">
                Tus clientes encuentran rápido lo que buscan y cómo contactarte.
              </p>
            </div>

            <button
              type="button"
              aria-expanded={islandOpen}
              onClick={() => setIslandOpen((open) => !open)}
              className="rounded-full border border-neutral-300 px-4 py-2 text-xs font-medium text-neutral-800 transition-colors hover:bg-neutral-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neutral-600"
            >
              {islandOpen ? "Contraer vista" : "Expandir vista"}
            </button>

            <DynamicIsland
              view={islandOpen ? "details" : null}
              compact={
                <>
                  <span className="size-1.5 rounded-full bg-white" />
                  <span>Financhx · tu negocio online</span>
                </>
              }
              className="bg-neutral-950 text-white dark:bg-neutral-950 dark:text-white"
            >
              <DynamicIslandView id="details" className="min-w-[220px]">
                <div className="text-left">
                  <p className="text-[10px] uppercase tracking-[0.14em] text-neutral-400">
                    Información del negocio
                  </p>
                  <p className="mt-1 text-sm font-medium">
                    Todo a mano
                  </p>
                  <p className="mt-1 text-xs text-neutral-400">
                    Horarios, ubicación y contacto
                  </p>
                </div>
              </DynamicIslandView>
            </DynamicIsland>
          </article>
        </div>

        <div className="mt-4 grid gap-4 lg:grid-cols-3">
          <article className="rounded-3xl border border-[#292929] bg-[#101010] p-5 sm:p-6">
            <p className="text-[11px] font-mono uppercase tracking-[0.16em] text-[#858585]">
              Tres pasos simples
            </p>
            <h3 className="mb-5 mt-2 text-lg font-medium text-white">
              De la charla a tu página
            </h3>
            <WizardSteps
              steps={wizardSteps}
              index={wizardIndex}
              complete={wizardComplete}
              onIndexChange={(index) => {
                setWizardIndex(index);
                setWizardComplete(false);
              }}
              onComplete={() => setWizardComplete(true)}
              label="Pasos para preparar y publicar tu página"
              backLabel="Atrás"
              nextLabel="Siguiente"
              finishLabel="Completar recorrido"
              completeLabel="Ya conocés los pasos"
              completeHint="Podés volver a verlos cuando quieras"
              className="[&_button]:cursor-pointer"
            />
          </article>

          <article className="rounded-3xl border border-[#292929] bg-[#101010] p-5 sm:p-6">
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="text-[11px] font-mono uppercase tracking-[0.16em] text-[#858585]">
                  Una muestra para vos
                </p>
                <h3 className="mt-2 text-lg font-medium text-white">
                  Así puede quedar
                </h3>
              </div>
              <button
                type="button"
                aria-pressed={!loadingPreview}
                onClick={() => setLoadingPreview((loading) => !loading)}
                className="rounded-full border border-white/15 px-3 py-1.5 text-[11px] text-[#E5E5E5] transition-colors hover:bg-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                {loadingPreview ? "Ver la muestra" : "Ver preparación"}
              </button>
            </div>

            <div className="mt-5 rounded-2xl border border-white/10 bg-[#080808] p-4">
              <SkeletonSwap
                ready={!loadingPreview}
                label="Muestra de página web"
                lines={3}
                lineHeight={24}
                reserve={88}
                className="text-white"
              >
                <div className="flex h-[88px] flex-col justify-center">
                  <p className="text-sm font-medium text-white">
                    Tu negocio, presentado online
                  </p>
                  <p className="mt-1 text-xs text-[#A3A3A3]">
                    Horarios · ubicación · WhatsApp
                  </p>
                  <p className="mt-2 font-mono text-[10px] uppercase tracking-[0.12em] text-[#737373]">
                    Ejemplo de contenido
                  </p>
                </div>
              </SkeletonSwap>
            </div>
          </article>

          <article className="rounded-3xl border border-[#292929] bg-[#101010] p-5 sm:p-6">
            <p className="text-[11px] font-mono uppercase tracking-[0.16em] text-[#858585]">
              Un trato directo
            </p>
            <h3 className="mt-2 text-lg font-medium text-white">
              Hablamos por WhatsApp
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-[#A3A3A3]">
              Escribinos, contanos qué necesitás y te ayudamos a dar el próximo paso.
            </p>
            <button
              type="button"
              onClick={() =>
                toastStack.showToast({
                  title: "Gracias por escribirnos",
                  description: "Te preparamos una muestra para tu negocio.",
                  status: "info",
                })
              }
              className="mt-4 rounded-full bg-white px-4 py-2 text-xs font-medium text-neutral-950 transition-colors hover:bg-neutral-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              Pedir mi demo
            </button>
            <AnimatedToastStack
              toasts={toastStack.toasts}
              onDismiss={toastStack.dismissToast}
              placement="static"
              position="bottom-left"
              maxVisible={2}
              classNames={{
                root: "mt-4 w-full max-w-none",
                surface: "border-[#292929] bg-[#171717] text-white",
                title: "!text-white",
                description: "!text-[#A3A3A3]",
                iconWrap: "bg-white/[0.08] !text-white",
                close: "!text-[#A3A3A3] hover:!bg-white/10 hover:!text-white",
              }}
            />
          </article>
        </div>
      </div>
    </section>
  );
}
