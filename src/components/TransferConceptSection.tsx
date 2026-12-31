import { TransferFundsCard } from "@/components/vendor/spectrum-ui/transfer-funds-card";

const illustrativeSummary = [
  { label: "Medio de pago", value: "Mercado Pago" },
  { label: "Entrega", value: "Envío o retiro" },
  { label: "Tu tienda", value: "Lista para vender", emphasized: true },
];

export function TransferConceptSection() {
  return (
    <section
      aria-labelledby="movement-concept-title"
      className="border-t border-[#292929] bg-[#050505] py-20 sm:py-28"
    >
      <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-[1fr_0.8fr] lg:px-8">
        <div className="max-w-xl">
          <p className="text-xs font-mono uppercase tracking-[0.18em] text-[#C5C5C5]">
            Una tienda fácil de recorrer
          </p>
          <h2
            id="movement-concept-title"
            className="mt-3 text-3xl font-semibold tracking-tight text-white sm:text-4xl"
          >
            Tus productos, precios y formas de entrega en un mismo lugar.
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[#C5C5C5]">
            Una tienda online ayuda a que tus clientes vean lo que ofrecés,
            elijan cómo pagar y sepan cómo recibir su compra.
          </p>
        </div>

        <TransferFundsCard
          title="Tu tienda online"
          description="Una vista de ejemplo para tus clientes"
          amountLabel="Producto destacado"
          currencySymbol=""
          amount="Perfume importado"
          fromLabel="Cómo recibirlo"
          fromAccount="Envío a domicilio"
          toLabel="Cómo pagarlo"
          toAccount="Tarjeta o transferencia"
          summary={illustrativeSummary}
          buttonLabel="Tienda Online · Lista para vender"
          confirmDisabled
          className="bg-white text-neutral-950"
        />
      </div>
    </section>
  );
}
