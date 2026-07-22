import type { Metadata } from "next";
import PageHero from "@/components/shared/page-hero";
import SectionHeading from "@/components/shared/section-heading";
import BmiCalculator from "@/components/sections/bmi/bmi-calculator";

export const metadata: Metadata = {
  title: "BMI Calculator",
  description:
    "Calculate your Body Mass Index instantly with our free BMI calculator and get a personalized recommendation from Elite Fitness Club.",
};

export default function BmiCalculatorPage() {
  return (
    <>
      <PageHero
        eyebrow="Free Tool"
        title="Know your BMI in seconds"
        description="A quick starting point for understanding your body composition. Not a diagnosis, just a useful signal to guide your training and nutrition."
        image="https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?q=80&w=1600&auto=format&fit=crop"
      />

      <section className="section-container py-24">
        <SectionHeading
          eyebrow="BMI Calculator"
          title="Enter your height and weight"
          description="BMI is a screening tool, not a full diagnostic. Use it alongside body composition and performance metrics for the full picture."
        />
        <div className="mt-14 mx-auto max-w-4xl">
          <BmiCalculator />
        </div>
      </section>
    </>
  );
}
