import type { Metadata } from "next";
import PageHero from "@/components/shared/page-hero";
import GalleryGrid from "@/components/sections/gallery/gallery-grid";

export const metadata: Metadata = {
  title: "Gallery",
  description:
    "Browse photos from Elite Fitness Club's gym floor, group classes, training sessions, and community events.",
};

export default function GalleryPage() {
  return (
    <>
      <PageHero
        eyebrow="Gallery"
        title="A look inside Elite Fitness Club"
        description="The floor, the classes, the coaching, the community. Click any photo to view it full-screen."
        image="https://images.unsplash.com/photo-1549060279-7e168fce495a?q=80&w=1600&auto=format&fit=crop"
      />
      <section className="section-container py-24">
        <GalleryGrid />
      </section>
    </>
  );
}
