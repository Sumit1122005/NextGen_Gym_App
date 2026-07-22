import type { Metadata } from "next";
import PageHero from "@/components/shared/page-hero";
import BlogList from "@/components/sections/blog/blog-list";

export const metadata: Metadata = {
  title: "Blog",
  description:
    "Training tips, nutrition science, recovery advice, and mindset strategies from the Elite Fitness Club coaching team.",
};

export default function BlogPage() {
  return (
    <>
      <PageHero
        eyebrow="The Journal"
        title="Training knowledge worth reading"
        description="Practical, no-nonsense articles from our coaching team, search or filter by category to find what you need."
        image="https://images.unsplash.com/photo-1541781774459-bb2af2f05b55?q=80&w=1600&auto=format&fit=crop"
      />
      <section className="section-container py-24">
        <BlogList />
      </section>
    </>
  );
}
