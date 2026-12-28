import { createFileRoute } from "@tanstack/react-router";
import { ContactLive } from "@/components/contact-live";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact — Steel Decor | Custom Metalwork Solutions" },
      { name: "description", content: "Reach out to Steel Decor for custom metalwork solutions — email, phone, WhatsApp or send us your project requirements." },
      { property: "og:title", content: "Contact — Steel Decor" },
      { property: "og:description", content: "Reach out for custom metalwork solutions." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ContactLive,
});
