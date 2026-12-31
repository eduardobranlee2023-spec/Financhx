"use client";

import { useMemo } from "react";
import {
  SortableTable,
  type SortableColumn,
} from "@/components/vendor/interior/sortable-table";

type SampleProject = {
  id: string;
  name: string;
  category: string;
  type: string;
  url: string;
};

const rows: SampleProject[] = [
  {
    id: "WEB-01",
    name: "Barbería & Perfumería Árabe",
    category: "Comercio local",
    type: "Tienda online y web",
    url: "https://arabianperfumes-arg.vercel.app/",
  },
  {
    id: "WEB-02",
    name: "MorShop",
    category: "Comercio",
    type: "Tienda online",
    url: "https://morshop.vercel.app/",
  },
  {
    id: "WEB-03",
    name: "My Librería",
    category: "Librería",
    type: "Sitio web",
    url: "https://my-libreria.vercel.app/",
  },
  {
    id: "WEB-04",
    name: "SR Eventos",
    category: "Eventos",
    type: "Sitio web",
    url: "https://sr-eventos.vercel.app/",
  },
  {
    id: "WEB-05",
    name: "Invitaciones Digitales",
    category: "Eventos",
    type: "Sitio web",
    url: "https://invitacion-xv-tatiana.vercel.app/",
  },
];

export function TransactionTableDemo() {
  const columns = useMemo<SortableColumn<SampleProject>[]>(
    () => [
      {
        id: "name",
        header: "Proyecto",
        width: "minmax(190px, 2fr)",
        value: (row) => row.name,
        cell: (row) => (
          <span className="block truncate text-[12px] text-white">
            {row.name}
          </span>
        ),
      },
      {
        id: "category",
        header: "Rubro",
        value: (row) => row.category,
        cell: (row) => (
          <span className="block truncate text-[12px] text-[#C5C5C5]">
            {row.category}
          </span>
        ),
      },
      {
        id: "type",
        header: "Tipo de proyecto",
        align: "end",
        value: (row) => row.type,
        cell: (row) => (
          <span className="block truncate text-right font-mono text-[12px] text-white">
            {row.type}
          </span>
        ),
      },
      {
        id: "url",
        header: "Sitio",
        value: (row) => row.url,
        cell: (row) => (
          <a
            href={row.url}
            target="_blank"
            rel="noopener noreferrer"
            className="block truncate text-[12px] text-[#C5C5C5]"
          >
            Ver sitio
          </a>
        ),
      },
    ],
    [],
  );

  return (
    <section
      aria-labelledby="sample-projects-title"
      className="mt-12 overflow-hidden rounded-2xl border border-[#292929] bg-[#0A0A0A] p-5 sm:p-7"
    >
      <div className="mb-5">
        <p className="text-[10px] font-mono uppercase tracking-[0.16em] text-[#A0A0A0]">
          Proyectos reales · enlaces directos
        </p>
        <h3
          id="sample-projects-title"
          className="mt-2 text-lg font-semibold text-white sm:text-xl"
        >
          Conocé algunos de nuestros trabajos.
        </h3>
        <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[#C5C5C5]">
          Sitios web y tiendas online para negocios y comercios.
        </p>
      </div>
      <SortableTable
        rows={rows}
        columns={columns}
        getRowId={(row) => row.id}
        getRowLabel={(row) => row.name}
        label="Proyectos de Financhx"
        defaultSort={{ columnId: "name", direction: "asc" }}
        rowHeight={48}
        markable
        className="border-[#303030] bg-[#0D0D0D] dark:bg-[#0D0D0D]"
      />
    </section>
  );
}
