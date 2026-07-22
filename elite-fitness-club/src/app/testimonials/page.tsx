import type { Metadata } from "next";
import PageHero from "@/components/shared/page-hero";
import TestimonialsGrid from "@/components/sections/testimonials/testimonials-grid";
import Transformations from "@/components/sections/home/transformations";

export const metadata: Metadata = {
  title: "Testimonials",
  description:
    "Real stories from Elite Fitness Club members on training, coaching, and the results that kept them coming back.",
};

export default function TestimonialsPage() {
  return (
    <>
      <PageHero
        eyebrow="Testimonials"
        title="Stories from the people who train here"
        description="We could tell you why Elite Fitness Club works. It's more honest coming from members who show up every week."
        image="https://images.unsplash.com/photo-1526506118085-60ce8714f8c5?q=80&w=1600&auto=format&fit=crop"
      />
      <section className="section-container py-24">
        <TestimonialsGrid />
      </section>
      <Transformations />
    </>
  );
}
