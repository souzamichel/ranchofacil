import { createFileRoute } from "@tanstack/react-router";

import { Landing } from "@/components/landing";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "RanchoFácil | Seu rancho em Foz do Iguaçu sem filas" },
      { name: "description", content: "Monte sua lista, receba cotações nos atacadões de Foz do Iguaçu e receba seu rancho em casa." },
      { property: "og:title", content: "RanchoFácil | Seu rancho sem filas, sem peso" },
      { property: "og:description", content: "Sua compra grande de supermercado com cotação e entrega em Foz do Iguaçu." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Landing,
});
