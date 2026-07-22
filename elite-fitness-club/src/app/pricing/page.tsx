import type { Metadata } from "next";
import PageHero from "@/components/shared/page-hero";
import SectionHeading from "@/components/shared/section-heading";
import MembershipPlans from "@/components/sections/membership/membership-plans";
import PricingTable from "@/components/sections/pricing/pricing-table";
import FaqAccordion from "@/components/sections/faq/faq-accordion";
import { faqs } from "@/data/faqs";

export const metadata: Metadata = {
  title: "Pricing",
  description:
    "Transparent pricing for Elite Fitness Club memberships. Compare plans side by side and find the right fit for your training.",
};

const billingFaqs = faqs.filter((f) => f.category === "Billing");

export default function PricingPage() {
  return (
    <>
      <PageHero
        eyebrow="Pricing"
        title="Transparent pricing, no surprises"
        description="Compare every plan side by side. Every price includes access to our full app, community, and coaching support."
        image="https://images.unsplash.com/photo-1571731956672-f2b94d7dd0cb?q=80&w=1600&auto=format&fit=crop"
      />

      <section className="section-container py-24">
        <MembershipPlans />
      </section>

      <section className="section-container pb-24">
        <SectionHeading
          eyebrow="Compare Plans"
          title="Every feature, side by side"
        />
        <div className="mt-14">
          <PricingTable />
        </div>
      </section>

      <section className="section-container pb-24">
        <SectionHeading eyebrow="Billing Questions" title="Common pricing questions" />
        <div className="mx-auto mt-10 max-w-3xl">
          <FaqAccordion faqs={billingFaqs} />
        </div>
      </section>
    </>
  );
}
