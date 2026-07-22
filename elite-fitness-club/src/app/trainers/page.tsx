import type { Metadata } from "next";
import PageHero from "@/components/shared/page-hero";
import TrainersGrid from "@/components/sections/trainers/trainers-grid";

export const metadata: Metadata = {
  title: "Trainers",
  description:
    "Meet the certified coaches at Elite Fitness Club — specialists in strength, HIIT, boxing, yoga, and nutrition.",
};

export default function TrainersPage() {
  return (
    <>
      <PageHero
        eyebrow="Our Coaches"
        title="The team behind every result on this floor"
        description="Certified, experienced, and obsessed with getting the details right. Filter by specialty to find your match."
        image="https://images.unsplash.com/photo-1571902943202-507ec2618e8f?q=80&w=1600&auto=format&fit=crop"
      />
      <section className="section-container py-24">
        <TrainersGrid />
      </section>
    </>
  );
}
