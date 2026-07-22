import Hero from "@/components/sections/home/hero";
import Stats from "@/components/sections/home/stats";
import ProgramsPreview from "@/components/sections/home/programs-preview";
import MembershipPreview from "@/components/sections/home/membership-preview";
import TrainersPreview from "@/components/sections/home/trainers-preview";
import Transformations from "@/components/sections/home/transformations";
import TestimonialsSection from "@/components/sections/home/testimonials-section";
import GalleryPreview from "@/components/sections/home/gallery-preview";
import FaqPreview from "@/components/sections/home/faq-preview";
import BlogPreview from "@/components/sections/home/blog-preview";
import CtaBanner from "@/components/sections/home/cta-banner";

export default function Home() {
  return (
    <>
      <Hero />
      <Stats />
      <ProgramsPreview />
      <MembershipPreview />
      <TrainersPreview />
      <Transformations />
      <TestimonialsSection />
      <GalleryPreview />
      <FaqPreview />
      <BlogPreview />
      <CtaBanner />
    </>
  );
}
