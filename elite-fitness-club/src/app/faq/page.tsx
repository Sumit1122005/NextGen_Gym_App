import type { Metadata } from "next";
import PageHero from "@/components/shared/page-hero";
import FaqFilterable from "@/components/sections/faq/faq-filterable";

export const metadata: Metadata = {
  title: "FAQ",
  description:
    "Frequently asked questions about Elite Fitness Club membership, training, facilities, and billing.",
};

export default function FaqPage() {
  return (
    <>
      <PageHero
        eyebrow="FAQ"
        title="Answers before you even have to ask"
        description="Everything about membership, training, facilities, and billing, in one place."
        image="https://images.unsplash.com/photo-1517964603305-3b1a0e0f5c3a?q=80&w=1600&auto=format&fit=crop"
      />

      <section className="section-container py-24">
        <FaqFilterable />
      </section>
    </>
  );
}
