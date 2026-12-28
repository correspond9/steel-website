import { createFileRoute } from "@tanstack/react-router";
import { HomeLive } from "@/components/home-live";

export const Route = createFileRoute("/")({
  head: () => ({ meta: [
    { title: "Steel Decor — Bespoke Metalwork Crafted to Last" },
    { name: "description", content: "Precision metal fabrication for interiors and exteriors, done right. Cutting & bending, welding, custom design, coating and installation by Steel Decor." },
    { property: "og:title", content: "Steel Decor — Bespoke Metalwork Crafted to Last" },
    { property: "og:description", content: "Precision metal fabrication for interiors and exteriors, done right." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary_large_image" },
  ] }),
  component: HomeLive,
});
