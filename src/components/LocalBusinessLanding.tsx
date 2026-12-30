import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Check,
  ChevronDown,
  Clock3,
  CreditCard,
  Globe2,
  MapPin,
  MessageCircle,
  PackageCheck,
  ShoppingBag,
  Sparkles,
  Store,
  Truck,
  Wrench,
} from "lucide-react";
import { FinanchxLogo } from "@/components/FinanchxLogo";
import { QuickDemoForm } from "@/components/QuickDemoForm";

const spanish = {
  nav: {
    how: "Cómo funciona",
    examples: "Ejemplos",
    plans: "Planes",
    questions: "Preguntas",
    cta: "Pedir demo gratis",
  },
  hero: {
    badge: "Para comercios, locales y emprendedores",
    title: "Tu negocio en internet, listo para vender. Sin vueltas ni tecnicismos.",
    description:
      "Creamos la página web o tienda online de tu local. Antes de que pagues un peso, te armamos una muestra gratis con el nombre y las fotos de tu negocio para que veas cómo queda.",
    primary: "Quiero mi demo sin compromiso",
    secondary: "Ver trabajos realizados",
    trust: "Muestra gratis en 24 hs",
    preview: {
      label: "Así podría verse tu local",
      shop: "Almacén Palermo",
      category: "Almacén de barrio",
      order: "Hacer un pedido",
      products: ["Pan de masa madre", "Café de especialidad", "Dulce casero"],
    },
  },
  how: {
    eyebrow: "Cómo funciona",
    title: "Así de fácil tenés tu web funcionando",
    steps: [
      {
        title: "1. Nos contás qué vendés",
        description:
          "Nos pasás el nombre de tu local, tu Instagram o algunas fotos por WhatsApp. No necesitás saber nada de tecnología.",
      },
      {
        title: "2. Te armamos una demo gratis",
        description:
          "En 24 horas te enviamos un link privado con una muestra real de cómo se vería tu página o tienda online.",
      },
      {
        title: "3. Si te gusta, la publicamos",
        description:
          "Si te convence, la conectamos con Mercado Pago y WhatsApp para que empieces a recibir clientes.",
      },
    ],
  },
  solutions: {
    eyebrow: "Planes y soluciones",
    title: "Todo lo que tu negocio necesita para verse profesional",
    items: [
      {
        title: "Página Web para tu Local",
        description:
          "Ideal para barberías, consultorios, talleres y servicios. Tus horarios, ubicación en Google Maps, lista de precios y botón directo a tu WhatsApp.",
        icon: Globe2,
        tag: "Para servicios y locales",
      },
      {
        title: "Tienda Online (Tiendanube o Web)",
        description:
          "Ideal para perfumerías, indumentaria y comercios. Vendé las 24 horas con carrito de compras, cobro con tarjetas o transferencia y envíos a todo el país.",
        icon: ShoppingBag,
        tag: "Para vender todos los días",
      },
      {
        title: "Mantenimiento y Actualizaciones",
        description:
          "¿Cambiaron los precios o trajiste mercadería nueva? Nos mandás un mensaje y nosotros actualizamos tu web todos los meses para que no pierdas tiempo.",
        icon: Wrench,
        tag: "Siempre al día",
      },
    ],
  },
  projects: {
    eyebrow: "Casos reales / portfolio",
    title: "Negocios que ya confían en nosotros",
    subtitle: "Proyectos reales funcionando hoy mismo.",
    items: [
      {
        title: "Barbería & Perfumería Árabe",
        type: "Tienda Online",
        description: "Tienda en Tiendanube + catálogo web",
        links: [
          {
            label: "Ver catálogo",
            href: "https://arabianperfumes-arg.vercel.app/",
          },
          {
            label: "Ver barbería",
            href: "https://tridente-barber.vercel.app/",
          },
        ],
        visual: "fragrance",
      },
      {
        title: "Tienda de Fragancias",
        type: "Tienda Online",
        description: "E-commerce con pagos y envíos integrados",
        links: [
          {
            label: "Ver sitio",
            href: "https://perfumesarabesarg.mitiendanube.com/",
          },
        ],
        visual: "shop",
      },
      {
        title: "Tridente Barber Shop",
        type: "Sitio Web",
        description: "Web de presentación + turnos por WhatsApp",
        links: [
          {
            label: "Ver sitio",
            href: "https://tridente-barber-shop.vercel.app/Tridente-barber.html",
          },
        ],
        visual: "barber",
      },
    ],
  },
  why: {
    eyebrow: "Por qué elegirnos",
    title: "Hecho para dueños de negocios que no tienen tiempo que perder",
    points: [
      {
        title: "Probás antes de pagar",
        description:
          "No comprás a ciegas. Ves tu página funcionando con tu marca antes de tomar una decisión.",
      },
      {
        title: "Precios claros y accesibles",
        description:
          "Planes pensados para comercios reales, con opción de abono mensual para que nunca te quedes solo con la parte técnica.",
      },
      {
        title: "Hablamos tu mismo idioma",
        description:
          "Trato directo por WhatsApp, sin intermediarios ni palabras raras. Nos ocupamos de subir tus productos y dejar todo andando.",
      },
    ],
  },
  faq: {
    eyebrow: "Preguntas frecuentes",
    title: "Resolvemos tus dudas, sin vueltas",
    items: [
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
      {
        question: "¿Cuánto tarda en estar lista mi web?",
        answer:
          "La demo la tenés en 24 a 48 horas. Una vez aprobada, tu página o tienda online queda publicada y funcionando en pocos días.",
      },
      {
        question: "¿Qué pasa si después quiero cambiar precios o agregar productos?",
        answer:
          "Contás con nuestro plan de mantenimiento mensual: nos avisás por WhatsApp y nosotros hacemos los cambios por vos.",
      },
    ],
  },
  contact: {
    eyebrow: "Tu próxima web empieza acá",
    title: "¿Querés ver cómo quedaría la web de tu negocio?",
    description:
      "Dejanos tus datos o escribinos directo por WhatsApp y te preparamos una muestra gratis.",
    whatsapp: "Escribinos por WhatsApp",
    reassurance: "Sin compromiso · Te respondemos en el día",
  },
  footer:
    "Páginas web y tiendas online para comercios y negocios locales de Argentina.",
  previewLabels: {
    online: "Abierto ahora",
    map: "Cómo llegar",
    payment: "Pagá como quieras",
    delivery: "Envíos a todo el país",
  },
} as const;

const english = {
  nav: {
    how: "How it works",
    examples: "Examples",
    plans: "Plans",
    questions: "FAQ",
    cta: "Get a free demo",
  },
  hero: {
    badge: "For shops, local businesses and entrepreneurs",
    title: "Your business online, ready to sell. No fuss, no jargon.",
    description:
      "We create a website or online store for your business. Before you spend a peso, we’ll put together a free preview using your business name and photos so you can see how it looks.",
    primary: "Get my no-obligation demo",
    secondary: "See our work",
    trust: "Free preview in 24 hours",
    preview: {
      label: "A preview of your business",
      shop: "Palermo Market",
      category: "Neighborhood shop",
      order: "Place an order",
      products: ["Sourdough bread", "Specialty coffee", "Homemade jam"],
    },
  },
  how: {
    eyebrow: "How it works",
    title: "Your website up and running in three easy steps",
    steps: [
      {
        title: "1. Tell us what you sell",
        description:
          "Send us your business name, Instagram page or a few photos on WhatsApp. No technical knowledge needed.",
      },
      {
        title: "2. We build a free demo",
        description:
          "Within 24 hours, we’ll send you a private link to a real preview of your website or online store.",
      },
      {
        title: "3. If you like it, we publish it",
        description:
          "Once you’re happy, we connect it with Mercado Pago and WhatsApp so you can start getting customers.",
      },
    ],
  },
  solutions: {
    eyebrow: "Plans and solutions",
    title: "Everything your business needs to look professional",
    items: [
      {
        title: "Website for your business",
        description:
          "Great for barbershops, clinics, repair shops and services. Add your hours, Google Maps location, prices and a direct WhatsApp button.",
        icon: Globe2,
        tag: "For local services",
      },
      {
        title: "Online store (Tiendanube or custom site)",
        description:
          "Great for fragrance shops, clothing stores and retailers. Sell around the clock with a shopping cart, card or bank-transfer payments, and nationwide shipping.",
        icon: ShoppingBag,
        tag: "Sell every day",
      },
      {
        title: "Maintenance and updates",
        description:
          "New prices or fresh stock? Send us a message and we’ll update your website each month, so you can focus on your business.",
        icon: Wrench,
        tag: "Always up to date",
      },
    ],
  },
  projects: {
    eyebrow: "Real projects / portfolio",
    title: "Local businesses that trust us",
    subtitle: "Real projects live today.",
    items: [
      {
        title: "Barbershop & Arabian Perfumes",
        type: "Online Store",
        description: "Tiendanube store + web catalogue",
        links: [
          {
            label: "View catalogue",
            href: "https://arabianperfumes-arg.vercel.app/",
          },
          {
            label: "View barbershop",
            href: "https://tridente-barber.vercel.app/",
          },
        ],
        visual: "fragrance",
      },
      {
        title: "Fragrance Store",
        type: "Online Store",
        description: "Online shop with payments and shipping",
        links: [
          {
            label: "Visit store",
            href: "https://perfumesarabesarg.mitiendanube.com/",
          },
        ],
        visual: "shop",
      },
      {
        title: "Tridente Barber Shop",
        type: "Website",
        description: "Business website + WhatsApp appointments",
        links: [
          {
            label: "Visit website",
            href: "https://tridente-barber-shop.vercel.app/Tridente-barber.html",
          },
        ],
        visual: "barber",
      },
    ],
  },
  why: {
    eyebrow: "Why choose us",
    title: "Made for business owners who don’t have time to waste",
    points: [
      {
        title: "Try it before you pay",
        description:
          "No buying blind. See your website with your own branding before making a decision.",
      },
      {
        title: "Clear, accessible pricing",
        description:
          "Plans made for real local businesses, with a monthly option so you’re never left on your own with the technical side.",
      },
      {
        title: "We speak your language",
        description:
          "Talk to us directly on WhatsApp, with no middlemen or confusing terms. We can add your products and get everything ready.",
      },
    ],
  },
  faq: {
    eyebrow: "Frequently asked questions",
    title: "Straight answers to your questions",
    items: [
      {
        question: "Is the demo really free, with no obligation?",
        answer:
          "Yes. We put together an initial preview with your business details so you can see the design and how it works on a phone. If you don’t like it, you pay nothing.",
      },
      {
        question: "What do I need to get started?",
        answer:
          "Just your business name, what you do, and a few photos of your products or shop. We’ll take care of the rest.",
      },
      {
        question: "How long until my website is ready?",
        answer:
          "Your demo will be ready in 24 to 48 hours. Once approved, your website or online store will be live within a few days.",
      },
      {
        question: "What if I need to change prices or add products later?",
        answer:
          "Our monthly maintenance plan has you covered. Message us on WhatsApp and we’ll make the updates for you.",
      },
    ],
  },
  contact: {
    eyebrow: "Your new website starts here",
    title: "Want to see what your business could look like online?",
    description:
      "Leave your details or message us directly on WhatsApp and we’ll prepare a free preview.",
    whatsapp: "Message us on WhatsApp",
    reassurance: "No obligation · We’ll get back to you today",
  },
  footer: "Websites and online stores for local businesses in Argentina.",
  previewLabels: {
    online: "Open now",
    map: "Get directions",
    payment: "Pay your way",
    delivery: "Nationwide shipping",
  },
} as const;

const portfolioStyles = {
  fragrance: {
    background: "from-[#1b1830] via-[#432a3b] to-[#b56b4a]",
    accent: "bg-[#f5b277]/20",
    icon: Sparkles,
    label: "ARABIAN",
  },
  shop: {
    background: "from-[#142337] via-[#334b5c] to-[#9c8260]",
    accent: "bg-[#edcc83]/20",
    icon: ShoppingBag,
    label: "FRAGANCIAS",
  },
  barber: {
    background: "from-[#171c22] via-[#33444a] to-[#a66a42]",
    accent: "bg-[#e2a56d]/20",
    icon: Store,
    label: "TRIDENTE",
  },
} as const;

export function LocalBusinessLanding({ lang }: { lang: string }) {
  const copy = lang === "en" ? english : spanish;
  const isEnglish = lang === "en";
  const whatsappUrl = `https://wa.me/5491151382047?text=${encodeURIComponent(
    isEnglish
      ? "Hi, I’d like to request a no-obligation demo for my business."
      : "Hola, quiero pedir una demo sin compromiso para mi negocio.",
  )}`;

  return (
    <div className="min-h-screen overflow-hidden bg-[#07090e] text-white">
      <header className="sticky top-0 z-50 border-b border-white/[0.08] bg-[#07090e]/85 backdrop-blur-xl">
        <nav
          aria-label={isEnglish ? "Main navigation" : "Navegación principal"}
          className="mx-auto flex h-[76px] max-w-7xl items-center justify-between gap-5 px-5 sm:px-8"
        >
          <a aria-label="Financhx, inicio" className="shrink-0" href="#inicio">
            <FinanchxLogo size="sm" />
          </a>
          <div className="hidden items-center gap-8 text-sm text-white/65 lg:flex">
            <a className="transition hover:text-white" href="#como-funciona">
              {copy.nav.how}
            </a>
            <a className="transition hover:text-white" href="#ejemplos">
              {copy.nav.examples}
            </a>
            <a className="transition hover:text-white" href="#planes">
              {copy.nav.plans}
            </a>
            <a className="transition hover:text-white" href="#preguntas">
              {copy.nav.questions}
            </a>
          </div>
          <a
            className="inline-flex shrink-0 items-center gap-2 rounded-full bg-[#2864f0] px-4 py-2.5 text-xs font-semibold shadow-[0_8px_28px_rgba(40,100,240,0.28)] transition hover:bg-[#3b73fa] sm:px-5 sm:text-sm"
            href="#contacto"
          >
            {copy.nav.cta}
            <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
          </a>
        </nav>
        <div className="flex items-center justify-center gap-6 overflow-x-auto px-4 pb-3 text-xs text-white/60 lg:hidden">
          <a className="whitespace-nowrap" href="#como-funciona">{copy.nav.how}</a>
          <a className="whitespace-nowrap" href="#ejemplos">{copy.nav.examples}</a>
          <a className="whitespace-nowrap" href="#planes">{copy.nav.plans}</a>
          <a className="whitespace-nowrap" href="#preguntas">{copy.nav.questions}</a>
        </div>
      </header>

      <main>
        <section
          className="relative isolate overflow-hidden"
          id="inicio"
        >
          <div
            aria-hidden="true"
            className="absolute -left-48 top-8 -z-10 h-[520px] w-[520px] rounded-full bg-[#1f5fff]/20 blur-[150px]"
          />
          <div
            aria-hidden="true"
            className="absolute -right-52 top-32 -z-10 h-[520px] w-[520px] rounded-full bg-[#8b5cf6]/10 blur-[160px]"
          />
          <div className="mx-auto grid min-h-[690px] max-w-7xl items-center gap-14 px-5 py-20 sm:px-8 lg:grid-cols-[1.05fr_0.95fr] lg:gap-8 lg:py-24">
            <div className="relative z-10 max-w-2xl">
              <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-[#5c8cff]/25 bg-[#2463f3]/10 px-4 py-2 text-xs font-medium text-[#b8ccff] sm:text-sm">
                <span className="h-2 w-2 rounded-full bg-[#5b8cff] shadow-[0_0_14px_#5b8cff]" />
                {copy.hero.badge}
              </div>
              <h1 className="max-w-[720px] text-[clamp(2.7rem,6.1vw,5.35rem)] font-semibold leading-[1.04] tracking-[-0.055em]">
                {isEnglish ? (
                  <>
                    Your business online,{" "}
                    <span className="bg-gradient-to-r from-[#9bb8ff] via-[#5f8fff] to-[#b99aff] bg-clip-text text-transparent">
                      ready to sell.
                    </span>{" "}
                    No fuss, no jargon.
                  </>
                ) : (
                  <>
                    Tu negocio en internet,{" "}
                    <span className="bg-gradient-to-r from-[#9bb8ff] via-[#5f8fff] to-[#b99aff] bg-clip-text text-transparent">
                      listo para vender.
                    </span>{" "}
                    Sin vueltas ni tecnicismos.
                  </>
                )}
              </h1>
              <p className="mt-6 max-w-xl text-base leading-7 text-white/65 sm:text-lg sm:leading-8">
                {copy.hero.description}
              </p>
              <div className="mt-9 flex flex-col gap-3 sm:flex-row">
                <a
                  className="inline-flex min-h-14 items-center justify-center gap-2 rounded-full bg-[#2864f0] px-7 text-sm font-semibold shadow-[0_12px_34px_rgba(40,100,240,0.28)] transition hover:-translate-y-0.5 hover:bg-[#3b73fa] sm:text-base"
                  href="#contacto"
                >
                  {copy.hero.primary}
                  <ArrowRight aria-hidden="true" className="h-4 w-4" />
                </a>
                <a
                  className="inline-flex min-h-14 items-center justify-center gap-2 rounded-full border border-white/15 bg-white/[0.03] px-7 text-sm font-medium text-white/85 transition hover:border-white/30 hover:bg-white/[0.07] sm:text-base"
                  href="#ejemplos"
                >
                  {copy.hero.secondary}
                  <ArrowDown aria-hidden="true" className="h-4 w-4" />
                </a>
              </div>
              <p className="mt-5 flex items-center gap-2 text-sm text-white/60">
                <Check aria-hidden="true" className="h-4 w-4 text-[#7fa2ff]" />
                {copy.hero.trust}
              </p>
              <div className="mt-12 flex items-center gap-3 border-t border-white/[0.09] pt-6">
                <div className="flex -space-x-2">
                  {["bg-[#5c8cff]", "bg-[#b57be8]", "bg-[#e6a56d]"].map((color) => (
                    <span
                      aria-hidden="true"
                      className={`flex h-8 w-8 items-center justify-center rounded-full border-2 border-[#07090e] ${color}`}
                      key={color}
                    >
                      <Store className="h-3.5 w-3.5 text-white" />
                    </span>
                  ))}
                </div>
                <span className="text-xs text-white/55 sm:text-sm">
                  {isEnglish
                    ? "Websites built around real local businesses"
                    : "Páginas pensadas para negocios reales"}
                </span>
              </div>
            </div>

            <div className="relative mx-auto w-full max-w-[570px] lg:ml-auto">
              <div
                aria-hidden="true"
                className="absolute -inset-8 rounded-[3rem] bg-gradient-to-br from-[#2864f0]/20 via-transparent to-[#9f72ff]/20 blur-2xl"
              />
              <div className="relative rotate-[1deg] rounded-[30px] border border-white/15 bg-[#11151d] p-2.5 shadow-[0_35px_100px_rgba(0,0,0,0.55)]">
                <div className="overflow-hidden rounded-[22px] bg-[#f7f5f0] text-[#20222a]">
                  <div className="flex h-10 items-center gap-1.5 border-b border-black/[0.06] bg-white px-4">
                    <span className="h-2 w-2 rounded-full bg-[#ff7771]" />
                    <span className="h-2 w-2 rounded-full bg-[#ffcc62]" />
                    <span className="h-2 w-2 rounded-full bg-[#64c985]" />
                    <span className="ml-3 h-5 max-w-40 flex-1 rounded-md bg-[#f3f3f4] text-center text-[9px] leading-5 text-[#8a8b92]">
                      {isEnglish ? "yourbusiness.com.ar" : "tunegocio.com.ar"}
                    </span>
                    <span className="ml-auto text-[9px] font-medium text-[#78805f]">
                      {copy.hero.preview.label}
                    </span>
                  </div>
                  <div className="bg-[radial-gradient(ellipse_at_75%_25%,rgba(233,194,128,0.5),transparent_35%),linear-gradient(115deg,#171b1b,#34392e_58%,#8d765b)] px-6 pb-7 pt-6 text-white sm:px-9 sm:pb-10 sm:pt-8">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2.5">
                        <span className="flex h-8 w-8 items-center justify-center rounded-full border border-white/20 bg-white/10">
                          <Store className="h-4 w-4" />
                        </span>
                        <div>
                          <p className="text-[11px] font-semibold tracking-wide sm:text-xs">
                            {copy.hero.preview.shop}
                          </p>
                          <p className="mt-0.5 text-[9px] text-white/60">
                            {copy.hero.preview.category}
                          </p>
                        </div>
                      </div>
                      <span className="rounded-full bg-white/10 px-2.5 py-1 text-[9px] text-white/80">
                        {copy.previewLabels.online}
                      </span>
                    </div>
                    <div className="mt-10 max-w-[290px] sm:mt-14">
                      <p className="text-[10px] uppercase tracking-[0.2em] text-[#f1d4a2]">
                        {isEnglish ? "Made around the corner" : "Hecho cerca tuyo"}
                      </p>
                      <h2 className="mt-2 text-3xl font-semibold leading-[1.03] tracking-[-0.05em] sm:text-4xl">
                        {isEnglish ? "Good things, close by." : "Lo rico, más cerca."}
                      </h2>
                      <p className="mt-2.5 max-w-[230px] text-[11px] leading-5 text-white/70">
                        {isEnglish
                          ? "Your neighborhood shop, open whenever you are."
                          : "Tu almacén de siempre, abierto cuando lo necesitás."}
                      </p>
                      <span className="mt-4 inline-flex items-center gap-1.5 rounded-full bg-[#f4d18e] px-3.5 py-2 text-[10px] font-semibold text-[#30291e]">
                        {copy.hero.preview.order}
                        <ArrowUpRight className="h-3 w-3" />
                      </span>
                    </div>
                  </div>
                  <div className="px-5 py-4 sm:px-7">
                    <div className="mb-3 flex items-center justify-between">
                      <p className="text-[11px] font-semibold text-[#252731]">
                        {isEnglish ? "Favorites from the shop" : "Lo más elegido"}
                      </p>
                      <span className="text-[9px] text-[#888a91]">
                        {copy.previewLabels.map}
                      </span>
                    </div>
                    <div className="grid grid-cols-3 gap-2.5">
                      {copy.hero.preview.products.map((product, index) => (
                        <div
                          className="overflow-hidden rounded-xl border border-black/[0.06] bg-white"
                          key={product}
                        >
                          <div
                            className={`flex h-16 items-center justify-center sm:h-20 ${
                              index === 0
                                ? "bg-[#d6b28a]"
                                : index === 1
                                  ? "bg-[#b8c2ad]"
                                  : "bg-[#e5c8aa]"
                            }`}
                          >
                            {index === 0 ? (
                              <PackageCheck className="h-6 w-6 text-white/85" />
                            ) : index === 1 ? (
                              <Sparkles className="h-6 w-6 text-white/85" />
                            ) : (
                              <ShoppingBag className="h-6 w-6 text-white/85" />
                            )}
                          </div>
                          <p className="truncate px-2 py-2 text-[8px] font-medium text-[#35363c] sm:text-[9px]">
                            {product}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                  <div className="flex items-center justify-between border-t border-black/[0.06] bg-white px-5 py-3 text-[9px] text-[#777a82] sm:px-7">
                    <span className="flex items-center gap-1.5">
                      <MapPin className="h-3 w-3" />
                      {copy.previewLabels.map}
                    </span>
                    <span className="flex items-center gap-1.5">
                      <CreditCard className="h-3 w-3" />
                      {copy.previewLabels.payment}
                    </span>
                    <span className="hidden items-center gap-1.5 sm:flex">
                      <Truck className="h-3 w-3" />
                      {copy.previewLabels.delivery}
                    </span>
                  </div>
                </div>
              </div>
              <div className="absolute -bottom-5 -left-3 flex items-center gap-2.5 rounded-2xl border border-white/10 bg-[#151922] px-4 py-3 shadow-xl sm:-left-8">
                <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#2864f0]/15 text-[#82a4ff]">
                  <Clock3 className="h-4 w-4" />
                </span>
                <div>
                  <p className="text-xs font-semibold">{copy.hero.trust}</p>
                  <p className="mt-0.5 text-[10px] text-white/50">
                    {isEnglish ? "Your first preview" : "Tu primera muestra"}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="border-y border-white/[0.07] bg-white/[0.02]">
          <div className="mx-auto grid max-w-7xl grid-cols-2 gap-3 px-5 py-6 text-center sm:grid-cols-4 sm:px-8">
            {[
              { icon: Clock3, label: copy.hero.trust },
              { icon: CreditCard, label: copy.previewLabels.payment },
              { icon: MapPin, label: copy.previewLabels.map },
              { icon: MessageCircle, label: "WhatsApp" },
            ].map(({ icon: Icon, label }) => (
              <div
                className="flex items-center justify-center gap-2 text-xs text-white/65 sm:text-sm"
                key={label}
              >
                <Icon aria-hidden="true" className="h-4 w-4 text-[#83a3ff]" />
                {label}
              </div>
            ))}
          </div>
        </section>

        <section
          className="mx-auto max-w-7xl px-5 py-24 sm:px-8 sm:py-32"
          id="como-funciona"
        >
          <div className="mx-auto max-w-3xl text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#87a6ff]">
              {copy.how.eyebrow}
            </p>
            <h2 className="mt-4 text-3xl font-semibold tracking-[-0.04em] sm:text-5xl">
              {copy.how.title}
            </h2>
          </div>
          <div className="mt-14 grid gap-4 md:grid-cols-3">
            {copy.how.steps.map((step, index) => {
              const Icon = [MessageCircle, Sparkles, Check][index];
              return (
                <article
                  className="group relative overflow-hidden rounded-3xl border border-white/[0.09] bg-gradient-to-b from-white/[0.055] to-white/[0.015] p-7 transition hover:-translate-y-1 hover:border-[#7094ff]/35 sm:p-8"
                  key={step.title}
                >
                  <span className="absolute right-6 top-6 text-5xl font-semibold tracking-[-0.06em] text-white/[0.06]">
                    0{index + 1}
                  </span>
                  <span className="flex h-12 w-12 items-center justify-center rounded-2xl border border-[#5e87ff]/20 bg-[#2864f0]/10 text-[#94afff]">
                    <Icon aria-hidden="true" className="h-5 w-5" />
                  </span>
                  <h3 className="mt-7 text-lg font-semibold">{step.title}</h3>
                  <p className="mt-3 text-sm leading-6 text-white/60">
                    {step.description}
                  </p>
                </article>
              );
            })}
          </div>
        </section>

        <section
          className="border-y border-white/[0.07] bg-[#0b0e15] py-24 sm:py-32"
          id="planes"
        >
          <div className="mx-auto max-w-7xl px-5 sm:px-8">
            <div className="max-w-3xl">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#87a6ff]">
                {copy.solutions.eyebrow}
              </p>
              <h2 className="mt-4 text-3xl font-semibold tracking-[-0.04em] sm:text-5xl">
                {copy.solutions.title}
              </h2>
            </div>
            <div className="mt-12 grid gap-4 lg:grid-cols-3">
              {copy.solutions.items.map(({ title, description, icon: Icon, tag }) => (
                <article
                  className="flex min-h-[300px] flex-col rounded-3xl border border-white/[0.09] bg-[#11151d] p-7 transition hover:border-[#6f91f2]/35 sm:p-8"
                  key={title}
                >
                  <div className="flex items-start justify-between">
                    <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#2864f0]/12 text-[#88a7ff]">
                      <Icon aria-hidden="true" className="h-5 w-5" />
                    </span>
                    <span className="rounded-full border border-white/10 px-3 py-1.5 text-[10px] text-white/55">
                      {tag}
                    </span>
                  </div>
                  <h3 className="mt-7 text-xl font-semibold">{title}</h3>
                  <p className="mt-3 flex-1 text-sm leading-6 text-white/60">
                    {description}
                  </p>
                  <a
                    className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-[#9bb4ff] transition hover:text-white"
                    href="#contacto"
                  >
                    {copy.hero.primary}
                    <ArrowRight aria-hidden="true" className="h-4 w-4" />
                  </a>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section
          className="mx-auto max-w-7xl px-5 py-24 sm:px-8 sm:py-32"
          id="ejemplos"
        >
          <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#87a6ff]">
                {copy.projects.eyebrow}
              </p>
              <h2 className="mt-4 text-3xl font-semibold tracking-[-0.04em] sm:text-5xl">
                {copy.projects.title}
              </h2>
            </div>
            <p className="max-w-sm text-sm leading-6 text-white/55">
              {copy.projects.subtitle}
            </p>
          </div>
          <div className="mt-12 grid gap-5 lg:grid-cols-3">
            {copy.projects.items.map((project) => {
              const visual =
                portfolioStyles[
                  project.visual as keyof typeof portfolioStyles
                ];
              const ProjectIcon = visual.icon;
              return (
                <article
                  className="overflow-hidden rounded-3xl border border-white/[0.09] bg-[#10141b] transition hover:-translate-y-1 hover:border-white/20"
                  key={project.title}
                >
                  <div
                    className={`relative flex h-56 items-center justify-center overflow-hidden bg-gradient-to-br ${visual.background} p-6`}
                  >
                    <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_45%,rgba(255,255,255,0.22),transparent_45%)]" />
                    <div className="relative w-full max-w-[290px] rotate-[-2deg] rounded-2xl border border-white/25 bg-[#11151d]/80 p-2 shadow-2xl backdrop-blur-sm">
                      <div className="flex h-5 items-center gap-1 border-b border-white/10 px-1 pb-2">
                        <span className="h-1.5 w-1.5 rounded-full bg-white/60" />
                        <span className="h-1.5 w-1.5 rounded-full bg-white/35" />
                        <span className="h-1.5 w-1.5 rounded-full bg-white/20" />
                        <span className="ml-auto text-[7px] text-white/50">
                          financhx.com
                        </span>
                      </div>
                      <div className="grid grid-cols-[1.1fr_0.9fr] gap-2 p-2">
                        <div className="flex min-h-[104px] flex-col justify-between rounded-xl bg-white/[0.08] p-3">
                          <span className="text-[8px] tracking-[0.18em] text-white/65">
                            {visual.label}
                          </span>
                          <span className="text-sm font-semibold leading-tight text-white">
                            {project.title}
                          </span>
                          <span className="text-[8px] text-white/55">
                            {project.type}
                          </span>
                        </div>
                        <div
                          className={`flex min-h-[104px] items-center justify-center rounded-xl ${visual.accent}`}
                        >
                          <ProjectIcon className="h-10 w-10 text-white/90" />
                        </div>
                      </div>
                      <div className="mx-2 mb-2 flex items-center justify-between rounded-lg bg-white/[0.07] px-2.5 py-2">
                        <span className="text-[8px] text-white/65">
                          {project.description}
                        </span>
                        <ArrowUpRight className="h-3 w-3 text-white/70" />
                      </div>
                    </div>
                  </div>
                  <div className="p-6">
                    <div className="flex items-center justify-between gap-3">
                      <h3 className="text-lg font-semibold">{project.title}</h3>
                      <span className="shrink-0 rounded-full bg-[#2864f0]/12 px-3 py-1.5 text-[10px] font-medium text-[#a6bcff]">
                        {project.type}
                      </span>
                    </div>
                    <p className="mt-2 text-sm text-white/55">
                      {project.description}
                    </p>
                    <div className="mt-5 flex flex-wrap gap-3">
                      {project.links.map((link) => (
                        <a
                          className="inline-flex items-center gap-1.5 text-xs font-medium text-white/75 transition hover:text-[#a7bdff]"
                          href={link.href}
                          key={link.href}
                          rel="noopener noreferrer"
                          target="_blank"
                        >
                          {link.label}
                          <ArrowUpRight aria-hidden="true" className="h-3.5 w-3.5" />
                        </a>
                      ))}
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        <section className="border-y border-white/[0.07] bg-[#0b0e15] py-24 sm:py-32">
          <div className="mx-auto grid max-w-7xl gap-12 px-5 sm:px-8 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#87a6ff]">
                {copy.why.eyebrow}
              </p>
              <h2 className="mt-4 text-3xl font-semibold leading-tight tracking-[-0.04em] sm:text-5xl">
                {copy.why.title}
              </h2>
              <a
                className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-[#9bb4ff] transition hover:text-white"
                href="#contacto"
              >
                {copy.hero.primary}
                <ArrowRight aria-hidden="true" className="h-4 w-4" />
              </a>
            </div>
            <div className="space-y-3">
              {copy.why.points.map((point, index) => (
                <article
                  className="flex gap-5 rounded-2xl border border-white/[0.08] bg-white/[0.025] p-5 sm:p-6"
                  key={point.title}
                >
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#6e91ff]/25 bg-[#2864f0]/10 text-sm font-semibold text-[#9ab4ff]">
                    0{index + 1}
                  </span>
                  <div>
                    <h3 className="font-semibold">{point.title}</h3>
                    <p className="mt-2 text-sm leading-6 text-white/58">
                      {point.description}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section
          className="mx-auto max-w-4xl px-5 py-24 sm:px-8 sm:py-32"
          id="preguntas"
        >
          <div className="text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#87a6ff]">
              {copy.faq.eyebrow}
            </p>
            <h2 className="mt-4 text-3xl font-semibold tracking-[-0.04em] sm:text-5xl">
              {copy.faq.title}
            </h2>
          </div>
          <div className="mt-10 space-y-3">
            {copy.faq.items.map((item, index) => (
              <details
                className="group rounded-2xl border border-white/[0.09] bg-white/[0.025] px-5 open:border-[#6d8ff0]/30 open:bg-[#10141c] sm:px-6"
                key={item.question}
                open={index === 0}
              >
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-5 text-left text-sm font-semibold sm:text-base [&::-webkit-details-marker]:hidden">
                  {item.question}
                  <ChevronDown
                    aria-hidden="true"
                    className="h-4 w-4 shrink-0 text-white/55 transition group-open:rotate-180"
                  />
                </summary>
                <p className="max-w-3xl pb-5 pr-8 text-sm leading-6 text-white/60">
                  {item.answer}
                </p>
              </details>
            ))}
          </div>
        </section>

        <section
          className="relative overflow-hidden border-t border-white/[0.08] bg-[#0b0e15] py-24 sm:py-32"
          id="contacto"
        >
          <div
            aria-hidden="true"
            className="absolute -left-48 top-0 h-[500px] w-[500px] rounded-full bg-[#2864f0]/15 blur-[150px]"
          />
          <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
            <div className="mx-auto mb-12 max-w-3xl text-center">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#87a6ff]">
                {copy.contact.eyebrow}
              </p>
              <h2 className="mt-4 text-3xl font-semibold tracking-[-0.04em] sm:text-5xl">
                {copy.contact.title}
              </h2>
              <p className="mx-auto mt-5 max-w-2xl text-sm leading-6 text-white/60 sm:text-base">
                {copy.contact.description}
              </p>
            </div>
            <div className="mx-auto grid max-w-5xl overflow-hidden rounded-[28px] border border-white/10 bg-[#11151d] shadow-[0_35px_100px_rgba(0,0,0,0.35)] lg:grid-cols-[0.8fr_1.2fr]">
              <div className="flex flex-col justify-between bg-gradient-to-br from-[#1748bd] via-[#215ce2] to-[#3447a5] p-7 sm:p-10">
                <div>
                  <span className="flex h-12 w-12 items-center justify-center rounded-2xl border border-white/20 bg-white/10">
                    <Store aria-hidden="true" className="h-5 w-5" />
                  </span>
                  <h3 className="mt-7 text-2xl font-semibold tracking-tight">
                    {isEnglish ? "Let’s get your business online." : "Dale, llevemos tu negocio a internet."}
                  </h3>
                  <p className="mt-3 text-sm leading-6 text-white/75">
                    {isEnglish
                      ? "Tell us a little about your business and we’ll show you what we can make."
                      : "Contanos un poco de tu negocio y te mostramos lo que podemos armar."}
                  </p>
                </div>
                <div className="mt-10">
                  <a
                    className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-xl border border-white/25 bg-white/10 px-5 text-sm font-semibold transition hover:bg-white/20"
                    href={whatsappUrl}
                    rel="noopener noreferrer"
                    target="_blank"
                  >
                    <MessageCircle aria-hidden="true" className="h-4 w-4" />
                    {copy.contact.whatsapp}
                    <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
                  </a>
                  <p className="mt-4 text-center text-xs text-white/70">
                    {copy.contact.reassurance}
                  </p>
                </div>
              </div>
              <div className="p-6 sm:p-10">
                <QuickDemoForm lang={lang} whatsappUrl={whatsappUrl} />
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-white/[0.08] bg-[#07090e]">
        <div className="mx-auto flex max-w-7xl flex-col gap-7 px-5 py-9 sm:px-8 md:flex-row md:items-center md:justify-between">
          <div>
            <FinanchxLogo size="sm" />
            <p className="mt-3 max-w-md text-xs leading-5 text-white/45">
              {copy.footer}
            </p>
          </div>
          <div className="flex flex-wrap gap-x-5 gap-y-3 text-xs text-white/55">
            <a className="hover:text-white" href="#como-funciona">{copy.nav.how}</a>
            <a className="hover:text-white" href="#ejemplos">{copy.nav.examples}</a>
            <a className="hover:text-white" href="#preguntas">{copy.nav.questions}</a>
            <a className="hover:text-white" href={`/${lang}/aviso-legal`}>
              {isEnglish ? "Legal notice" : "Aviso legal"}
            </a>
            <a className="hover:text-white" href={`/${lang}/privacidad`}>
              {isEnglish ? "Privacy" : "Privacidad"}
            </a>
          </div>
          <p className="text-xs text-white/35">
            © Financhx
          </p>
        </div>
      </footer>
    </div>
  );
}
