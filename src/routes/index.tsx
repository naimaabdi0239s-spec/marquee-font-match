import { createFileRoute } from "@tanstack/react-router";
import { TestimonialMarquee } from "@/components/TestimonialMarquee";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Acre Insights — Testimonials" },
      { name: "description", content: "What customers say about Acre Insights." },
      { property: "og:title", content: "Acre Insights — Testimonials" },
      { property: "og:description", content: "What customers say about Acre Insights." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <main className="flex min-h-screen items-center bg-background">
      <TestimonialMarquee />
    </main>
  );
}
