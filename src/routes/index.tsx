import { createFileRoute, redirect } from "@tanstack/react-router";

// Keep the existing home destination; the product template has its own URL.
export const Route = createFileRoute("/")({
  head: () => ({ meta: [
    { title: "SteelX Décor — Furniture Consultations" },
    { name: "description", content: "Connect with SteelX Décor for bespoke stainless steel PVD furniture and tailored project support." },
    { property: "og:title", content: "SteelX Décor — Furniture Consultations" },
    { property: "og:description", content: "Expert guidance for bespoke SS PVD furniture, finishes and interiors." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary_large_image" },
  ] }),
  beforeLoad: () => {
    throw redirect({ to: "/contact" });
  },
});
